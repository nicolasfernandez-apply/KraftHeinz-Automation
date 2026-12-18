# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/wienermobile
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 6 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797621305621&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fwienermobile&url_pathname=%2Fwienermobile&pageId=14b343d4-0cb0-40e8-965d-8db265b869ff&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=0f5c2e65-0ed9-4a59-a42f-d05827cb9795&s_ts=1797621303855&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fwienermobile&flush=1  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=0BFD7A5E51804CB0AA1E03C84ABB9DF4&RedC=c.clarity.ms&MXFR=3ABF808FFB9F67302AD098BCFF9F6925  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=0BFD7A5E51804CB0AA1E03C84ABB9DF4&MUID=3A8C586EEF9D6CA12E79405DEEB06D09  (network:image)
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
            - link "Lunchables" [ref=e24] [cursor=pointer]:
              - /url: /
              - img "Lunchables" [ref=e25]
          - list [ref=e42]:
            - listitem [ref=e43]:
              - link "Products" [ref=e44] [cursor=pointer]:
                - /url: /products
                - generic [ref=e46]: Products
            - listitem [ref=e47]:
              - link "WIENERMOBILE®" [ref=e48] [cursor=pointer]:
                - /url: /wienermobile
                - generic [ref=e49]:
                  - generic [ref=e50]: WIENERMOBILE®
                  - text: ⬤
            - listitem [ref=e51]:
              - link "Our Story" [ref=e52] [cursor=pointer]:
                - /url: /our-story
                - generic [ref=e54]: Our Story
          - generic [ref=e55]:
            - search [ref=e61]:
              - combobox "Search products." [ref=e62]
              - button "Search" [ref=e63] [cursor=pointer]:
                - img [ref=e65]
            - button "Log in" [ref=e69] [cursor=pointer]:
              - img [ref=e70]
              - paragraph [ref=e72]: Log in
    - main [ref=e73]:
      - generic [ref=e74]:
        - generic [ref=e76]:
          - generic [ref=e78]:
            - heading "THE WIENERMOBILE" [level=1] [ref=e79]
            - paragraph [ref=e81]: Driven by America's hunger, our iconic wiener-on-wheels is back.
          - link "Get Involved" [ref=e85] [cursor=pointer]:
            - /url: /hotdoggers
            - generic [ref=e88]: Get Involved
        - img "A collage shows the Oscar Mayer Wienermobile in photos and a playful cartoon version." [ref=e90]
      - list [ref=e95]:
        - listitem [ref=e96]:
          - link "The Oscar Mayer Wienermobile is parked on a concrete bridge overlooking a breathtaking coastal view with rocky cliffs and blu Where's that Wiener? Visit the Wienermobile and meet our Hotdoggers using our Wienermobile tracker. Track It (opens in a new window)" [ref=e97] [cursor=pointer]:
            - /url: https://wienermobile.oscarmayer.com/
            - generic [ref=e98]:
              - img "The Oscar Mayer Wienermobile is parked on a concrete bridge overlooking a breathtaking coastal view with rocky cliffs and blu" [ref=e101]
              - generic [ref=e102]:
                - generic [ref=e103]: Where's that Wiener?
                - paragraph [ref=e104]: Visit the Wienermobile and meet our Hotdoggers using our Wienermobile tracker.
                - generic [ref=e106]:
                  - generic [ref=e107]: Track It
                  - img [ref=e108]
            - generic [ref=e110]: (opens in a new window)
        - listitem [ref=e111]:
          - link "The Oscar Mayer Wienermobile is on display with a person on top of it, making the peace sign with both hands. Where's that Party? You bring the crowd, we’ll bring the Wiener Whistles. Invite Us (opens in a new window)" [ref=e112] [cursor=pointer]:
            - /url: https://wienermobile.oscarmayer.com/request
            - generic [ref=e113]:
              - img "The Oscar Mayer Wienermobile is on display with a person on top of it, making the peace sign with both hands." [ref=e116]
              - generic [ref=e117]:
                - generic [ref=e118]: Where's that Party?
                - paragraph [ref=e119]: You bring the crowd, we’ll bring the Wiener Whistles.
                - generic [ref=e121]:
                  - generic [ref=e122]: Invite Us
                  - img [ref=e123]
            - generic [ref=e125]: (opens in a new window)
      - img "The Oscar Mayer Wienermobile is surrounded by Hotdoggers posing for the photo." [ref=e128]
      - generic [ref=e130]:
        - img "The Oscar Mayer Wienermobile is pictured with a team of Hotdoggers in uniform, each holding a letter which spells the word 'H" [ref=e132]
        - generic [ref=e134]:
          - generic [ref=e136]:
            - heading "LEARN ABOUT OUR HOTDOGGERS" [level=2] [ref=e137]
            - paragraph [ref=e139]: Our iconic brand ambassadors drive a fleet of 6 Wienermobile vehicles across the Hot Dog Highways of America.
          - link "Join The Team" [ref=e143] [cursor=pointer]:
            - /url: https://jobs.kraftheinz.com/careers/job/1970324837573906
            - generic [ref=e146]: Join The Team
      - img "A miniature Wienermobile cruises along a red road against a yellow backdrop, marking the brand's 1883 establishment." [ref=e149]
      - generic [ref=e154]:
        - img "Oscar Mayer hot dog with mustard on a bun, alongside breakfast and deli sandwiches, on a yellow and red background." [ref=e159]
        - generic [ref=e162]:
          - generic [ref=e164]:
            - heading "Meat Your Match!" [level=2] [ref=e165]
            - paragraph [ref=e167]: Are you bacon’s biggest fan, a hot dog hero, or deli royalty? Take the quiz to find out.
          - button "Start Quiz" [ref=e171] [cursor=pointer]:
            - generic [ref=e173]: Start Quiz
      - 'img "A collage of five different photos featuring the Oscar Mayer Wienermobile in a variety of settings: a parking lot, a downtown" [ref=e176]'
    - contentinfo [ref=e177]:
      - generic [ref=e178]:
        - generic [ref=e179]:
          - generic [ref=e180]:
            - heading "Oscar Mayer" [level=2] [ref=e181]
            - list [ref=e182]:
              - listitem [ref=e183]:
                - link "Home" [ref=e185] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e186]: Home
              - listitem [ref=e187]:
                - link "Our Story" [ref=e189] [cursor=pointer]:
                  - /url: /our-story
                  - generic [ref=e190]: Our Story
              - listitem [ref=e191]:
                - link "Our Products" [ref=e193] [cursor=pointer]:
                  - /url: /products
                  - generic [ref=e194]: Our Products
              - listitem [ref=e195]:
                - link "Wienermobile" [ref=e197] [cursor=pointer]:
                  - /url: /wienermobile
                  - generic [ref=e198]: Wienermobile
              - listitem [ref=e199]:
                - link "Hotdoggers" [ref=e201] [cursor=pointer]:
                  - /url: /hotdoggers
                  - generic [ref=e202]: Hotdoggers
              - listitem [ref=e203]:
                - link "Product Locator (opens in a new window)" [ref=e205] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e206]: Product Locator
                  - img [ref=e207]
              - listitem [ref=e209]:
                - link "Join TasteVIP (opens in a new window)" [ref=e211] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e212]: Join TasteVIP
                  - img [ref=e213]
          - generic [ref=e215]:
            - heading "Get in Touch" [level=2] [ref=e216]
            - list [ref=e217]:
              - listitem [ref=e218]:
                - link "Contact Us (opens in a new window)" [ref=e220] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/en-us/?brand=oscarmayer
                  - generic [ref=e221]: Contact Us
                  - img [ref=e222]
          - generic [ref=e224]:
            - heading "Our Company" [level=2] [ref=e225]
            - list [ref=e226]:
              - listitem [ref=e227]:
                - link "Corporate (opens in a new window)" [ref=e229] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e230]: Corporate
                  - img [ref=e231]
        - generic [ref=e234]:
          - heading "Follow Us" [level=2] [ref=e236]
          - list [ref=e237]:
            - listitem [ref=e238]:
              - link "TikTok (opens in a new window)" [ref=e239] [cursor=pointer]:
                - /url: https://www.tiktok.com/@oscarmayer?lang=en
                - img "TikTok" [ref=e240]
            - listitem [ref=e242]:
              - link "Instagram (opens in a new window)" [ref=e243] [cursor=pointer]:
                - /url: https://www.instagram.com/oscarmayer/?hl=en
                - img "Instagram" [ref=e244]
            - listitem [ref=e248]:
              - link "Facebook (opens in a new window)" [ref=e249] [cursor=pointer]:
                - /url: https://www.facebook.com/OscarMayer/
                - img "Facebook" [ref=e250]
            - listitem [ref=e253]:
              - link "Youtube (opens in a new window)" [ref=e254] [cursor=pointer]:
                - /url: https://www.youtube.com/user/oscarmayer
                - img "Youtube" [ref=e255]
      - separator [ref=e258]
      - generic [ref=e259]:
        - paragraph [ref=e260]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e261]:
          - link "Terms and Conditions (opens in a new window)" [ref=e263] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e264]: Terms and Conditions
            - img [ref=e265]
          - link "Privacy Notice (opens in a new window)" [ref=e269] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e270]: Privacy Notice
            - img [ref=e271]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e275] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e276]: Do Not Sell or Share my Personal Information
            - img [ref=e277]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e281] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e282]: Limit the Use of My Sensitive Personal Information
            - img [ref=e283]
  - alert [ref=e285]
  - generic [ref=e286] [cursor=pointer]:
    - button "Cookies Settings" [ref=e288]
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