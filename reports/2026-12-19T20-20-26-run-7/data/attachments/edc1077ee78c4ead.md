# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/NintendoSwitch2
- Location: tests/audits/asset-origin-audit.spec.ts:123:9

# Error details

```
Error: [ASSET ORIGIN] 33 asset(s) served from forbidden host(s) [*.cloudinary.com, *.allotta.io]:
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707769520/dxp-images/brands/Lunchables/Lunchables-Navbar/Lunchables_logo_1_tntdzk.png  (img[src], img[currentSrc], meta[og:image], meta[twitter:image], json-ld:image, json-ld:logo, json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_3840/v1/Level_Up_Win_7_sep6jz_fgmjsn?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_640/v1/Level_Up_Win_7_sep6jz_fgmjsn?_a=BAVMn6ID0  (img[currentSrc], img[srcset], network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_384/v1/Level_Up_Win_7_sep6jz_fgmjsn?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_750/v1/Level_Up_Win_7_sep6jz_fgmjsn?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_828/v1/Level_Up_Win_7_sep6jz_fgmjsn?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1080/v1/Level_Up_Win_7_sep6jz_fgmjsn?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1200/v1/Level_Up_Win_7_sep6jz_fgmjsn?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/Level_Up_Win_7_sep6jz_fgmjsn?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_2048/v1/Level_Up_Win_7_sep6jz_fgmjsn?_a=BAVMn6ID0  (img[srcset])
  - https://cdn.allotta.io/video/upload/f_auto/q_auto/v1772043645/dmzaalyyaqvkuybxtboq.mp4  (video[src], video[currentSrc], json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, json#__NEXT_DATA__:original_transformed_url, network:media)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707851466/dxp-images/brands/Lunchables/Lunchables-Navbar/06_lemftl.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707850563/dxp-images/brands/Lunchables/Lunchables-Navbar/11_wjc94g.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707850621/dxp-images/brands/Lunchables/Lunchables-Navbar/12_tycglj.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707850566/dxp-images/brands/Lunchables/Lunchables-Navbar/19_rwhx67.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711222468/Universal_Nav_jehlwh.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707850763/dxp-images/brands/Lunchables/Lunchables-Navbar/18_ydbsel.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707850766/dxp-images/brands/Lunchables/Lunchables-Navbar/17_zorus4.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707850769/dxp-images/brands/Lunchables/Lunchables-Navbar/08_gyij79.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707850787/dxp-images/brands/Lunchables/Lunchables-Navbar/07_qv2agi.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711221759/Universal_Nav_copy_mdsmj8.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711222467/34_zqd3yk.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1698167329/dxp-images/brands/Brands%20Homepage/Universal%20NavBar/06_1_pex46r.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711222467/33_lsda9u.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707851272/dxp-images/brands/Lunchables/Lunchables-Navbar/02_vdteg6.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711561315/28_cyrf3b.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711560854/universal_nav_i4ccq9.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711222658/29_xqpfpj.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711221759/universal_nav_trxxxi.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711221761/universal_nav_copy_2_e1fmws.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1714511943/universal_nav_dtrrzh.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707852199/dxp-images/brands/Lunchables/Lunchables-Navbar/13_ncyi1g.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1770734726/Level_Up_Win_7_sep6jz_fgmjsn.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, json#__NEXT_DATA__:original_transformed_url)
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - button "Skip to main content" [ref=e4] [cursor=pointer]
    - banner [ref=e5]:
      - navigation "Main Navigation" [ref=e6]:
        - generic [ref=e7]:
          - generic [ref=e8]:
            - button "Open menu" [ref=e11] [cursor=pointer]:
              - img [ref=e12]
            - link "Site Logo" [ref=e24] [cursor=pointer]:
              - /url: /
              - img "Site Logo" [ref=e25]
          - list [ref=e27]:
            - listitem [ref=e28]:
              - link "Home" [ref=e29] [cursor=pointer]:
                - /url: /parents
                - generic [ref=e31]: Home
            - listitem [ref=e32]:
              - link "Products" [ref=e33] [cursor=pointer]:
                - /url: /parents/products
                - generic [ref=e35]: Products
          - generic [ref=e36]:
            - search [ref=e42]:
              - combobox "Search products." [ref=e43]
              - button "Search" [ref=e44] [cursor=pointer]:
                - img [ref=e46]
            - button "Log in" [ref=e50] [cursor=pointer]:
              - img [ref=e51]
              - paragraph [ref=e53]: Log in
    - main [ref=e54]:
      - generic [ref=e57]:
        - generic [ref=e61]:
          - img "Level Up + Win logo" [ref=e63]
          - generic [ref=e64]:
            - heading "The sweepstakes has ended!" [level=1] [ref=e65]
            - paragraph [ref=e67]:
              - text: Follow
              - link "@Lunchables (opens in a new window)" [ref=e68] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables
                - text: "@Lunchables"
                - img [ref=e69]
                - generic [ref=e71]: (opens in a new window)
              - text: or check out
              - link "Lunchables.com (opens in a new window)" [ref=e72] [cursor=pointer]:
                - /url: https://www.lunchables.com/
                - text: Lunchables.com
                - img [ref=e73]
                - generic [ref=e75]: (opens in a new window)
              - text: for more excitement and products near you.
        - button "Pause" [ref=e81] [cursor=pointer]:
          - img "Pause" [ref=e82]
    - contentinfo [ref=e84]:
      - generic [ref=e85]:
        - generic [ref=e86]:
          - generic [ref=e87]:
            - heading "Lunchables" [level=2] [ref=e88]
            - list [ref=e89]:
              - listitem [ref=e90]:
                - link "Home" [ref=e92] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e93]: Home
              - listitem [ref=e94]:
                - link "Kids Site" [ref=e96] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e97]: Kids Site
              - listitem [ref=e98]:
                - link "Parents Site" [ref=e100] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e101]: Parents Site
              - listitem [ref=e102]:
                - link "Contact Us (opens in a new window)" [ref=e104] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e105]: Contact Us
                  - img [ref=e106]
              - listitem [ref=e108]:
                - link "FAQ" [ref=e110] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e111]: FAQ
              - listitem [ref=e112]:
                - link "Product Locator (opens in a new window)" [ref=e114] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e115]: Product Locator
                  - img [ref=e116]
              - listitem [ref=e118]:
                - link "Join TasteVIP (opens in a new window)" [ref=e120] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e121]: Join TasteVIP
                  - img [ref=e122]
          - generic [ref=e124]:
            - heading "Our Products" [level=2] [ref=e125]
            - list [ref=e126]:
              - listitem [ref=e127]:
                - link "Products Hub" [ref=e129] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e130]: Products Hub
              - listitem [ref=e131]:
                - link "Dunkables" [ref=e133] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e134]: Dunkables
              - listitem [ref=e135]:
                - link "Grilled Cheesies" [ref=e137] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e138]: Grilled Cheesies
          - generic [ref=e139]:
            - heading "Our Company" [level=2] [ref=e140]
            - list [ref=e141]:
              - listitem [ref=e142]:
                - link "Corporate (opens in a new window)" [ref=e144] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e145]: Corporate
                  - img [ref=e146]
        - generic [ref=e149]:
          - heading "Follow Us" [level=2] [ref=e151]
          - list [ref=e152]:
            - listitem [ref=e153]:
              - link "TikTok (opens in a new window)" [ref=e154] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e155]
            - listitem [ref=e157]:
              - link "Instagram (opens in a new window)" [ref=e158] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e159]
            - listitem [ref=e163]:
              - link "Youtube (opens in a new window)" [ref=e164] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e165]
      - separator [ref=e168]
      - generic [ref=e169]:
        - paragraph [ref=e170]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e171]:
          - link "Terms and Conditions (opens in a new window)" [ref=e173] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e174]: Terms and Conditions
            - img [ref=e175]
          - link "Privacy Notice (opens in a new window)" [ref=e179] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e180]: Privacy Notice
            - img [ref=e181]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e185] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e186]: Do Not Sell or Share my Personal Information
            - img [ref=e187]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e191] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e192]: Limit the Use of My Sensitive Personal Information
            - img [ref=e193]
  - alert [ref=e195]
  - generic:
    - generic "COOKIES" [active] [ref=e196]:
      - dialog "COOKIES" [ref=e197]:
        - generic [ref=e198]:
          - generic [ref=e199]:
            - generic:
              - heading "COOKIES" [level=2] [ref=e200]
              - generic [ref=e201]:
                - text: We use cookies to provide you with the best online experience and show you personalized content. By proceeding, you consent to use of these cookies, including cookies that record your interactions with our site. For more information, please review our
                - link "More information about your privacy, opens in a new tab" [ref=e202] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/privacy-policy
                  - text: Privacy Policy.
          - generic [ref=e204]:
            - button "OK" [ref=e206] [cursor=pointer]
            - button "Cookies Settings, Opens the preference center dialog" [ref=e207] [cursor=pointer]: Cookies Settings
          - button "Close" [ref=e209] [cursor=pointer]
    - generic [ref=e210] [cursor=pointer]:
      - button "Cookies Settings" [ref=e212]
      - text: Cookies Settings
```

# Test source

```ts
  61  |   if (!hasUrls && !hasSitemap) {
  62  |     throw new Error('asset-origin.config.json must define "urls" (non-empty array), "sitemap" (string), or both.');
  63  |   }
  64  |   if (!Array.isArray(cfg.forbiddenHosts) || cfg.forbiddenHosts.length === 0) {
  65  |     throw new Error('asset-origin.config.json must define a non-empty "forbiddenHosts" array.');
  66  |   }
  67  |   return cfg;
  68  | }
  69  | 
  70  | const PAGE_TIMEOUT_MS = 30_000;
  71  | 
  72  | /** Scrolls in steps so lazy-loaded assets attach and request before collecting. */
  73  | async function triggerLazyLoading(page: Page): Promise<void> {
  74  |   await page.evaluate(async () => {
  75  |     const step = window.innerHeight;
  76  |     for (let y = 0; y < document.body.scrollHeight; y += step) {
  77  |       window.scrollTo(0, y);
  78  |       await new Promise((r) => setTimeout(r, 250));
  79  |     }
  80  |     window.scrollTo(0, 0);
  81  |   });
  82  |   await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  83  | }
  84  | 
  85  | /**
  86  |  * Playwright needs the test list synchronously, so a sitemap is resolved once in
  87  |  * the main process (scripts/resolve-sitemap.mjs) and shared with the workers via
  88  |  * an env var — workers re-load this file and must not re-fetch it.
  89  |  */
  90  | function resolveUrls(cfg: AssetOriginConfig): string[] {
  91  |   let urls: string[] = [...(cfg.urls ?? [])];
  92  |   if (cfg.sitemap?.trim()) {
  93  |     let fromSitemap: string[];
  94  |     if (process.env.ASSET_ORIGIN_SITEMAP_URLS) {
  95  |       fromSitemap = JSON.parse(process.env.ASSET_ORIGIN_SITEMAP_URLS);
  96  |     } else {
  97  |       console.log(`[sitemap] Resolving ${cfg.sitemap}…`);
  98  |       const out = execFileSync('node', [path.resolve(process.cwd(), 'scripts', 'resolve-sitemap.mjs'), cfg.sitemap.trim()], {
  99  |         encoding: 'utf8',
  100 |         maxBuffer: 256 * 1024 * 1024,
  101 |         stdio: ['ignore', 'pipe', 'inherit'],
  102 |       });
  103 |       fromSitemap = JSON.parse(out);
  104 |       if (fromSitemap.length === 0) throw new Error(`No page URLs found in sitemap ${cfg.sitemap}`);
  105 |       process.env.ASSET_ORIGIN_SITEMAP_URLS = JSON.stringify(fromSitemap);
  106 |     }
  107 |     // Explicit urls first, then the sitemap's pages.
  108 |     urls = [...urls, ...fromSitemap];
  109 |   }
  110 |   urls = [...new Set(urls.map((u) => u.trim()).filter(Boolean))];
  111 |   if (cfg.maxUrls && cfg.maxUrls > 0) urls = urls.slice(0, cfg.maxUrls);
  112 |   return urls;
  113 | }
  114 | 
  115 | const config = loadConfig();
  116 | const forbidden = parseForbiddenHosts(config.forbiddenHosts);
  117 | const urls = resolveUrls(config);
  118 | 
  119 | test.describe('Asset origin', () => {
  120 |   test.describe.configure({ timeout: 120_000 });
  121 | 
  122 |   for (const url of urls) {
  123 |     test(url, async ({ page }, testInfo) => {
  124 |       testInfo.annotations.push(
  125 |         { type: 'asset-origin-url', description: url },
  126 |         { type: 'asset-origin-forbidden-hosts', description: JSON.stringify(config.forbiddenHosts) },
  127 |       );
  128 | 
  129 |       const capture = startNetworkCapture(page);
  130 |       let result: PageAuditResult;
  131 |       try {
  132 |         await page.goto(url, { waitUntil: 'domcontentloaded', timeout: PAGE_TIMEOUT_MS });
  133 |         await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  134 |         await triggerLazyLoading(page);
  135 | 
  136 |         const found = [...(await collectStaticAssets(page)), ...capture.stop()];
  137 |         const { checked, failed, passed } = gradeAssets(found, forbidden);
  138 |         result = { url, status: failed.length ? 'failed' : 'passed', assetsChecked: checked, failedAssets: failed, passedAssets: passed };
  139 |       } catch (err) {
  140 |         capture.stop();
  141 |         result = { url, status: 'error', assetsChecked: 0, failedAssets: [], passedAssets: [], error: (err as Error).message.split('\n')[0] };
  142 |       }
  143 | 
  144 |       await testInfo.attach('asset-origin-result', { body: JSON.stringify(result), contentType: 'application/json' });
  145 |       if (result.failedAssets.length > 0) {
  146 |         await testInfo.attach('failed-assets', {
  147 |           body: result.failedAssets.map((a) => `${a.url}\n    ${a.kind} — ${a.sources.join(', ')}`).join('\n'),
  148 |           contentType: 'text/plain',
  149 |         });
  150 |       }
  151 | 
  152 |       // The prefixes and the "outcome" annotation let you tell the two failure kinds apart:
  153 |       //   Playwright report search: annot:outcome=asset-failure | annot:outcome=page-error
  154 |       //   Allure: categories in scripts/generate-allure-with-history.mjs match the prefixes.
  155 |       if (result.status === 'error') {
  156 |         testInfo.annotations.push({ type: 'outcome', description: 'page-error' });
  157 |         throw new Error(`[PAGE ERROR] Could not check page: ${result.error}`);
  158 |       }
  159 |       if (result.status === 'failed') {
  160 |         testInfo.annotations.push({ type: 'outcome', description: 'asset-failure' });
> 161 |         throw new Error(
      |               ^ Error: [ASSET ORIGIN] 33 asset(s) served from forbidden host(s) [*.cloudinary.com, *.allotta.io]:
  162 |           `[ASSET ORIGIN] ${result.failedAssets.length} asset(s) served from forbidden host(s) [${config.forbiddenHosts.join(', ')}]:\n` +
  163 |             result.failedAssets.map((a) => `  - ${a.url}  (${a.sources.join(', ')})`).join('\n'),
  164 |         );
  165 |       }
  166 |     });
  167 |   }
  168 | });
  169 | 
```