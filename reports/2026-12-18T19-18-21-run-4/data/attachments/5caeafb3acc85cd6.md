# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/builds/baseball-hat
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 6 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=95A02E4F2340479E92B3868668EC6B11&RedC=c.clarity.ms&MXFR=392B7424D2D16AC737F26C17D6D164D3  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797621328994&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fbuilds%2Fbaseball-hat&url_pathname=%2Fparents%2Fbuilds%2Fbaseball-hat&pageId=5beccdc5-c9e0-4a4b-b10f-4dbb62ade83f&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=43de9b3e-6ba0-46ef-b655-c4ccd3328a4b&s_ts=1797621328497&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fbuilds%2Fbaseball-hat&flush=1  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=95A02E4F2340479E92B3868668EC6B11&MUID=04D1EDE9DCDD66880CF7F5DADD25674D  (network:image)
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
      - generic [ref=e55]:
        - generic [ref=e57]:
          - img "Stack of ham slices and a cracker, topped with a yellow candy." [ref=e59]
          - generic [ref=e61]:
            - generic [ref=e63]:
              - heading "BASEBALL HAT" [level=1] [ref=e64]
              - paragraph [ref=e66]: Our "triple play" involves three layers of crackers.
            - generic [ref=e68]:
              - link "Download blueprint (opens in a new window)" [ref=e70] [cursor=pointer]:
                - /url: https://cdn.allotta.io/image/upload/fl_attachment/v1707956128/dxp-images/lunchables/Content_Panel_desktop_and_mobile-5_wu2nla.png
                - generic [ref=e73]: Download blueprint
              - link "ORDER THIS BUILD (opens in a new window)" [ref=e75] [cursor=pointer]:
                - /url: https://attach.mikmak.tv/170751873625330a5695e/5b8d2114-f4a7-cf73-a9d1-70850ba78fb0?
                - generic [ref=e78]: ORDER THIS BUILD
        - img [ref=e79]
        - heading "Let's get building!" [level=2] [ref=e87]
        - generic [ref=e90]:
          - generic [ref=e92]:
            - generic [ref=e93]:
              - generic [ref=e94]: "1"
              - generic [ref=e95]:
                - heading "Get the instructions" [level=2] [ref=e96]
                - paragraph [ref=e98]: Download the instructions and share them with your kids to get their imaginations racing.
            - link "Download blueprint (opens in a new window)" [ref=e102] [cursor=pointer]:
              - /url: https://cdn.allotta.io/image/upload/fl_attachment/v1707956128/dxp-images/lunchables/Content_Panel_desktop_and_mobile-5_wu2nla.png
              - generic [ref=e104]:
                - generic [ref=e105]: Download blueprint
                - img [ref=e106]
          - img "Diagram of a Lunchables Ball Cap made of crackers, cheese and ham." [ref=e112]
        - generic [ref=e114]:
          - img "Lunchables Ham & Cheddar Cracker Stackers featuring ham, cheddar cheese, and crackers." [ref=e116]
          - generic [ref=e118]:
            - generic [ref=e119]:
              - generic [ref=e120]: "2"
              - generic [ref=e121]:
                - heading "ORDER THIS BUILD" [level=2] [ref=e122]
                - paragraph [ref=e124]: Get your kids the Lunchables they need to make their creative visions a reality.
            - link "ORDER THIS BUILD (opens in a new window)" [ref=e128] [cursor=pointer]:
              - /url: https://attach.mikmak.tv/170751873625330a5695e/5b8d2114-f4a7-cf73-a9d1-70850ba78fb0?
              - generic [ref=e131]: ORDER THIS BUILD
        - img [ref=e132]
        - generic [ref=e136]:
          - generic [ref=e137]: "3"
          - generic [ref=e140]:
            - heading "Get building" [level=2] [ref=e141]
            - paragraph [ref=e143]: "No two LUNCH-A-BUILDs are the same. Share your kids' creations on social with the #LunchABuilds. We can’t wait to see!"
        - img "Baseball hat made of lunch meat and crackers." [ref=e146]
    - contentinfo [ref=e147]:
      - generic [ref=e148]:
        - generic [ref=e149]:
          - generic [ref=e150]:
            - heading "Lunchables" [level=2] [ref=e151]
            - list [ref=e152]:
              - listitem [ref=e153]:
                - link "Home" [ref=e155] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e156]: Home
              - listitem [ref=e157]:
                - link "Kids Site" [ref=e159] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e160]: Kids Site
              - listitem [ref=e161]:
                - link "Parents Site" [ref=e163] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e164]: Parents Site
              - listitem [ref=e165]:
                - link "Contact Us (opens in a new window)" [ref=e167] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e168]: Contact Us
                  - img [ref=e169]
              - listitem [ref=e171]:
                - link "FAQ" [ref=e173] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e174]: FAQ
              - listitem [ref=e175]:
                - link "Product Locator (opens in a new window)" [ref=e177] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e178]: Product Locator
                  - img [ref=e179]
              - listitem [ref=e181]:
                - link "Join TasteVIP (opens in a new window)" [ref=e183] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e184]: Join TasteVIP
                  - img [ref=e185]
          - generic [ref=e187]:
            - heading "Our Products" [level=2] [ref=e188]
            - list [ref=e189]:
              - listitem [ref=e190]:
                - link "Products Hub" [ref=e192] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e193]: Products Hub
              - listitem [ref=e194]:
                - link "Dunkables" [ref=e196] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e197]: Dunkables
              - listitem [ref=e198]:
                - link "Grilled Cheesies" [ref=e200] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e201]: Grilled Cheesies
          - generic [ref=e202]:
            - heading "Our Company" [level=2] [ref=e203]
            - list [ref=e204]:
              - listitem [ref=e205]:
                - link "Corporate (opens in a new window)" [ref=e207] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e208]: Corporate
                  - img [ref=e209]
        - generic [ref=e212]:
          - heading "Follow Us" [level=2] [ref=e214]
          - list [ref=e215]:
            - listitem [ref=e216]:
              - link "TikTok (opens in a new window)" [ref=e217] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e218]
            - listitem [ref=e220]:
              - link "Instagram (opens in a new window)" [ref=e221] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e222]
            - listitem [ref=e226]:
              - link "Youtube (opens in a new window)" [ref=e227] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e228]
      - separator [ref=e231]
      - generic [ref=e232]:
        - paragraph [ref=e233]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e234]:
          - link "Terms and Conditions (opens in a new window)" [ref=e236] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e237]: Terms and Conditions
            - img [ref=e238]
          - link "Privacy Notice (opens in a new window)" [ref=e242] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e243]: Privacy Notice
            - img [ref=e244]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e248] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e249]: Do Not Sell or Share my Personal Information
            - img [ref=e250]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e254] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e255]: Limit the Use of My Sensitive Personal Information
            - img [ref=e256]
  - alert [ref=e258]
  - generic [ref=e259] [cursor=pointer]:
    - button "Cookies Settings" [ref=e261]
    - text: Cookies Settings
```

# Test source

```ts
  63  |     throw new Error('asset-origin.config.json must define "urls" (non-empty array), "sitemap" (string), or both.');
  64  |   }
  65  |   if (!Array.isArray(cfg.baseUrls) || cfg.baseUrls.length === 0) {
  66  |     throw new Error('asset-origin.config.json must define a non-empty "baseUrls" array.');
  67  |   }
  68  |   return cfg;
  69  | }
  70  | 
  71  | const PAGE_TIMEOUT_MS = 30_000;
  72  | 
  73  | /** Scrolls in steps so lazy-loaded assets attach and request before collecting. */
  74  | async function triggerLazyLoading(page: Page): Promise<void> {
  75  |   await page.evaluate(async () => {
  76  |     const step = window.innerHeight;
  77  |     for (let y = 0; y < document.body.scrollHeight; y += step) {
  78  |       window.scrollTo(0, y);
  79  |       await new Promise((r) => setTimeout(r, 250));
  80  |     }
  81  |     window.scrollTo(0, 0);
  82  |   });
  83  |   await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  84  | }
  85  | 
  86  | /**
  87  |  * Playwright needs the test list synchronously, so a sitemap is resolved once in
  88  |  * the main process (scripts/resolve-sitemap.mjs) and shared with the workers via
  89  |  * an env var — workers re-load this file and must not re-fetch it.
  90  |  */
  91  | function resolveUrls(cfg: AssetOriginConfig): string[] {
  92  |   let urls: string[] = [...(cfg.urls ?? [])];
  93  |   if (cfg.sitemap?.trim()) {
  94  |     let fromSitemap: string[];
  95  |     if (process.env.ASSET_ORIGIN_SITEMAP_URLS) {
  96  |       fromSitemap = JSON.parse(process.env.ASSET_ORIGIN_SITEMAP_URLS);
  97  |     } else {
  98  |       console.log(`[sitemap] Resolving ${cfg.sitemap}…`);
  99  |       const out = execFileSync('node', [path.resolve(process.cwd(), 'scripts', 'resolve-sitemap.mjs'), cfg.sitemap.trim()], {
  100 |         encoding: 'utf8',
  101 |         maxBuffer: 256 * 1024 * 1024,
  102 |         stdio: ['ignore', 'pipe', 'inherit'],
  103 |       });
  104 |       fromSitemap = JSON.parse(out);
  105 |       if (fromSitemap.length === 0) throw new Error(`No page URLs found in sitemap ${cfg.sitemap}`);
  106 |       process.env.ASSET_ORIGIN_SITEMAP_URLS = JSON.stringify(fromSitemap);
  107 |     }
  108 |     // Explicit urls first, then the sitemap's pages.
  109 |     urls = [...urls, ...fromSitemap];
  110 |   }
  111 |   urls = [...new Set(urls.map((u) => u.trim()).filter(Boolean))];
  112 |   if (cfg.maxUrls && cfg.maxUrls > 0) urls = urls.slice(0, cfg.maxUrls);
  113 |   return urls;
  114 | }
  115 | 
  116 | const config = loadConfig();
  117 | const bases = parseBaseUrls(config.baseUrls);
  118 | const ignore = (config.ignore ?? []).map((s) => s.trim().toLowerCase()).filter(Boolean);
  119 | const urls = resolveUrls(config);
  120 | 
  121 | test.describe('Asset origin', () => {
  122 |   test.describe.configure({ timeout: 120_000 });
  123 | 
  124 |   for (const url of urls) {
  125 |     test(url, async ({ page }, testInfo) => {
  126 |       testInfo.annotations.push(
  127 |         { type: 'asset-origin-url', description: url },
  128 |         { type: 'asset-origin-base-urls', description: JSON.stringify(config.baseUrls) },
  129 |       );
  130 | 
  131 |       const capture = startNetworkCapture(page);
  132 |       let result: PageAuditResult;
  133 |       try {
  134 |         await page.goto(url, { waitUntil: 'domcontentloaded', timeout: PAGE_TIMEOUT_MS });
  135 |         await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  136 |         await triggerLazyLoading(page);
  137 | 
  138 |         const found = [...(await collectStaticAssets(page)), ...capture.stop()];
  139 |         const { checked, failed } = gradeAssets(found, bases, ignore);
  140 |         result = { url, status: failed.length ? 'failed' : 'passed', assetsChecked: checked, failedAssets: failed };
  141 |       } catch (err) {
  142 |         capture.stop();
  143 |         result = { url, status: 'error', assetsChecked: 0, failedAssets: [], error: (err as Error).message.split('\n')[0] };
  144 |       }
  145 | 
  146 |       await testInfo.attach('asset-origin-result', { body: JSON.stringify(result), contentType: 'application/json' });
  147 |       if (result.failedAssets.length > 0) {
  148 |         await testInfo.attach('failed-assets', {
  149 |           body: result.failedAssets.map((a) => `${a.url}\n    ${a.kind} — ${a.sources.join(', ')}`).join('\n'),
  150 |           contentType: 'text/plain',
  151 |         });
  152 |       }
  153 | 
  154 |       // The prefixes and the "outcome" annotation let you tell the two failure kinds apart:
  155 |       //   Playwright report search: annot:outcome=asset-failure | annot:outcome=page-error
  156 |       //   Allure: categories in scripts/generate-allure-with-history.mjs match the prefixes.
  157 |       if (result.status === 'error') {
  158 |         testInfo.annotations.push({ type: 'outcome', description: 'page-error' });
  159 |         throw new Error(`[PAGE ERROR] Could not check page: ${result.error}`);
  160 |       }
  161 |       if (result.status === 'failed') {
  162 |         testInfo.annotations.push({ type: 'outcome', description: 'asset-failure' });
> 163 |         throw new Error(
      |               ^ Error: [ASSET ORIGIN] 6 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  164 |           `[ASSET ORIGIN] ${result.failedAssets.length} asset(s) not served from [${config.baseUrls.join(', ')}]:\n` +
  165 |             result.failedAssets.map((a) => `  - ${a.url}  (${a.sources.join(', ')})`).join('\n'),
  166 |         );
  167 |       }
  168 |     });
  169 |   }
  170 | });
  171 | 
```