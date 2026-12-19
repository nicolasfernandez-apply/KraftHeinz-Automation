import { Page } from '@playwright/test';
import { collectPageAssets } from '../dam/dam-url-validator';

/** Where an asset reference was discovered. */
export type OriginChannel = 'dom' | 'meta' | 'json' | 'network';

export interface FoundAsset {
  kind: 'image' | 'video';
  url: string;
  channel: OriginChannel;
  /** Finer-grained origin, e.g. "img[src]", "meta[og:image]", "json-ld:image", "network:image". */
  source: string;
}

// ── Forbidden host matching ──────────────────────────────────────────────────

export interface ForbiddenHost {
  raw: string;
  host: string;
  /** Path prefix the asset must be under to count as forbidden ('' = the whole host). */
  pathPrefix: string;
}

/**
 * Accepts "cdn.example.com", "https://cdn.example.com", "https://cdn.example.com/dam/"
 * or a wildcard "*.example.com" (any subdomain, NOT the bare domain — list both to block both).
 */
export function parseForbiddenHosts(list: string[]): ForbiddenHost[] {
  return list.map((raw) => {
    const trimmed = raw.trim();
    let u: URL;
    try {
      u = new URL((/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`).replace('//*.', '//wildcard.'));
    } catch {
      throw new Error(`Invalid forbidden host in config: "${raw}"`);
    }
    const pathPrefix = u.pathname === '/' ? '' : u.pathname.replace(/\/+$/, '');
    const host = u.hostname.toLowerCase().replace(/^wildcard\./, trimmed.includes('*.') ? '*.' : 'wildcard.');
    return { raw: trimmed, host, pathPrefix };
  });
}

/** Returns the forbidden host entry the asset URL matches, or undefined when it is allowed. */
export function matchForbidden(assetUrl: string, forbidden: ForbiddenHost[]): ForbiddenHost | undefined {
  let u: URL;
  try {
    u = new URL(assetUrl);
  } catch {
    return undefined;
  }
  const host = u.hostname.toLowerCase();
  return forbidden.find(
    (b) => (b.host.startsWith('*.') ? host.endsWith(b.host.slice(1)) : b.host === host) && (!b.pathPrefix || u.pathname === b.pathPrefix || u.pathname.startsWith(b.pathPrefix + '/')),
  );
}

// ── Collection ───────────────────────────────────────────────────────────────

/** Starts recording image/media requests the browser makes. Call before navigating. */
export function startNetworkCapture(page: Page): { stop: () => FoundAsset[] } {
  const found: FoundAsset[] = [];
  const onResponse = (res: import('@playwright/test').Response) => {
    const req = res.request();
    const type = req.resourceType();
    if (type !== 'image' && type !== 'media') return;
    const url = req.url();
    if (!/^https?:/i.test(url)) return;
    found.push({ kind: type === 'media' ? 'video' : 'image', url, channel: 'network', source: `network:${type}` });
  };
  page.on('response', onResponse);
  return {
    stop: () => {
      page.off('response', onResponse);
      return found;
    },
  };
}

/** og:/twitter: meta tags, icon links and inline JSON (JSON-LD, __NEXT_DATA__, other application/json). */
async function collectMetaAndJson(page: Page): Promise<FoundAsset[]> {
  return page.evaluate(() => {
    const out: { kind: 'image' | 'video'; url: string; channel: 'meta' | 'json'; source: string }[] = [];
    const seen = new Set<string>();

    const abs = (raw: string): string | null => {
      const v = (raw ?? '').trim();
      if (!v || /^(data|blob|javascript):/i.test(v)) return null;
      try {
        return new URL(v, document.baseURI).href;
      } catch {
        return null;
      }
    };
    const add = (kind: 'image' | 'video', raw: string, channel: 'meta' | 'json', source: string) => {
      const url = abs(raw);
      if (!url || !/^https?:/i.test(url)) return;
      const key = `${url}\u0000${source}`;
      if (seen.has(key)) return;
      seen.add(key);
      out.push({ kind, url, channel, source });
    };

    // Meta tags
    for (const m of Array.from(document.querySelectorAll('meta'))) {
      const name = (m.getAttribute('property') || m.getAttribute('name') || m.getAttribute('itemprop') || '').toLowerCase();
      const content = m.getAttribute('content');
      if (!name || !content) continue;
      if (/^(og:image(:(url|secure_url))?|twitter:image(:src)?|image|thumbnailurl|msapplication-tileimage)$/.test(name)) {
        add('image', content, 'meta', `meta[${name}]`);
      } else if (/^(og:video(:(url|secure_url))?|og:audio|twitter:player:stream|contenturl)$/.test(name)) {
        add('video', content, 'meta', `meta[${name}]`);
      }
    }
    for (const l of Array.from(document.querySelectorAll('link[rel]'))) {
      const rel = (l.getAttribute('rel') || '').toLowerCase();
      const href = l.getAttribute('href');
      if (href && /(^|\s)(icon|shortcut icon|apple-touch-icon(-precomposed)?|mask-icon|image_src)(\s|$)/.test(rel)) {
        add('image', href, 'meta', `link[rel=${rel}]`);
      }
    }

    // Inline JSON
    const MEDIA_EXT = /\.(jpe?g|png|gif|webp|avif|svg|ico|bmp|mp4|webm|mov|m4v|m3u8|ogv)(\?|#|$)/i;
    const VIDEO_EXT = /\.(mp4|webm|mov|m4v|m3u8|ogv)(\?|#|$)/i;
    const MEDIA_KEY = /image|img|photo|picture|thumbnail|poster|logo|video|contenturl|embedurl|media|banner|icon|src/i;

    const walk = (node: unknown, key: string, label: string) => {
      if (typeof node === 'string') {
        const looksUrl = /^(https?:)?\/\//i.test(node) || (node.startsWith('/') && MEDIA_EXT.test(node));
        if (!looksUrl || /\s/.test(node)) return;
        if (MEDIA_EXT.test(node) || MEDIA_KEY.test(key)) {
          const isVideo = VIDEO_EXT.test(node) || /video|embedurl|contenturl/i.test(key);
          add(isVideo ? 'video' : 'image', node, 'json', `${label}:${key || 'value'}`);
        }
      } else if (Array.isArray(node)) {
        for (const item of node) walk(item, key, label);
      } else if (node && typeof node === 'object') {
        for (const [k, v] of Object.entries(node as Record<string, unknown>)) walk(v, k, label);
      }
    };

    for (const s of Array.from(document.querySelectorAll('script'))) {
      const type = (s.getAttribute('type') || '').toLowerCase();
      const isLd = type === 'application/ld+json';
      const isJson = isLd || type === 'application/json' || s.id === '__NEXT_DATA__';
      if (!isJson) continue;
      try {
        walk(JSON.parse(s.textContent || ''), '', isLd ? 'json-ld' : s.id ? `json#${s.id}` : 'json');
      } catch {
        /* malformed JSON — nothing to read */
      }
    }

    return out;
  });
}

/** Collects every asset reference the page exposes in the DOM, meta tags and inline JSON. */
export async function collectStaticAssets(page: Page): Promise<FoundAsset[]> {
  const [dom, extra] = await Promise.all([collectPageAssets(page), collectMetaAndJson(page)]);
  return [
    ...dom.map((a): FoundAsset => ({ kind: a.kind, url: a.url, channel: 'dom', source: a.source })),
    ...extra,
  ];
}

// ── Grading ──────────────────────────────────────────────────────────────────

export interface GradedAsset {
  url: string;
  kind: 'image' | 'video';
  /** Every channel/source the URL was seen in. */
  sources: string[];
}

export interface PageAuditResult {
  url: string;
  status: 'passed' | 'failed' | 'error';
  assetsChecked: number;
  failedAssets: GradedAsset[];
  /** Every distinct asset that is NOT from a forbidden host. */
  passedAssets: GradedAsset[];
  error?: string;
}

/** Folds duplicate references to one URL together and returns the assets that match a forbidden host. */
export function gradeAssets(
  found: FoundAsset[],
  forbidden: ForbiddenHost[],
): { checked: number; failed: GradedAsset[]; passed: GradedAsset[] } {
  const byUrl = new Map<string, GradedAsset>();
  for (const a of found) {
    const entry = byUrl.get(a.url) ?? { url: a.url, kind: a.kind, sources: [] };
    if (!entry.sources.includes(a.source)) entry.sources.push(a.source);
    byUrl.set(a.url, entry);
  }
  const all = [...byUrl.values()];
  const failed = all.filter((a) => matchForbidden(a.url, forbidden));
  const passed = all.filter((a) => !matchForbidden(a.url, forbidden));
  return { checked: all.length, failed, passed };
}
