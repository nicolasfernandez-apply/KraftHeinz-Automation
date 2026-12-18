# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/faq
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 6 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797621293255&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Ffaq&url_pathname=%2Fparents%2Ffaq&pageId=88284a5f-18ed-48b8-9971-72668f0a7629&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=0c29f5bb-86df-423d-8e2d-8216ec73bcba&s_ts=1797621292454&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Ffaq&flush=1  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=329CF1E0D6F44780A1B830DFFB625F93&RedC=c.clarity.ms&MXFR=03C8D6DD6E4362F602EECEEE6A436CFD  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=329CF1E0D6F44780A1B830DFFB625F93&MUID=00C98F9B5B256E51214E97A85A086F05  (network:image)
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
      - heading "Get Answers to Frequently Asked Questions" [level=1] [ref=e55]
      - generic [ref=e60]:
        - generic [ref=e61]: Lunchables FAQ
        - generic [ref=e62]: Get answers to frequently asked questions.
        - generic [ref=e63]:
          - paragraph [ref=e64]: Nothing is more important to us than the quality, safety and taste of our food.
          - paragraph
          - paragraph [ref=e65]: As always, we continuously innovate our products, so you have delicious options and feel good about what you’re serving to your family—just as we do.
      - generic [ref=e69]:
        - heading "What is Lunchables doing to improve nutrition and ingredient quality?" [level=3] [ref=e70]:
          - button "What is Lunchables doing to improve nutrition and ingredient quality?" [ref=e71] [cursor=pointer]:
            - generic [ref=e72]: What is Lunchables doing to improve nutrition and ingredient quality?
            - img [ref=e74]
        - separator [ref=e77]
        - heading "Is Lunchables removing artificial ingredients from its products?" [level=3] [ref=e78]:
          - button "Is Lunchables removing artificial ingredients from its products?" [ref=e79] [cursor=pointer]:
            - generic [ref=e80]: Is Lunchables removing artificial ingredients from its products?
            - img [ref=e82]
        - separator [ref=e85]
        - heading "What are the benefits of Lunchables?" [level=3] [ref=e86]:
          - button "What are the benefits of Lunchables?" [ref=e87] [cursor=pointer]:
            - generic [ref=e88]: What are the benefits of Lunchables?
            - img [ref=e90]
        - separator [ref=e93]
        - heading "Are Lunchables safe?" [level=3] [ref=e94]:
          - button "Are Lunchables safe?" [ref=e95] [cursor=pointer]:
            - generic [ref=e96]: Are Lunchables safe?
            - img [ref=e98]
        - separator [ref=e101]
        - heading "Which safety and quality standards do Lunchables follow?" [level=3] [ref=e102]:
          - button "Which safety and quality standards do Lunchables follow?" [ref=e103] [cursor=pointer]:
            - generic [ref=e104]: Which safety and quality standards do Lunchables follow?
            - img [ref=e106]
        - separator [ref=e109]
        - heading "Do Lunchables contain lead?" [level=3] [ref=e110]:
          - button "Do Lunchables contain lead?" [ref=e111] [cursor=pointer]:
            - generic [ref=e112]: Do Lunchables contain lead?
            - img [ref=e114]
        - separator [ref=e117]
        - heading "How much sodium is in Lunchables?" [level=3] [ref=e118]:
          - button "How much sodium is in Lunchables?" [ref=e119] [cursor=pointer]:
            - generic [ref=e120]: How much sodium is in Lunchables?
            - img [ref=e122]
        - separator [ref=e125]
        - heading "What ingredients are in Lunchables?" [level=3] [ref=e126]:
          - button "What ingredients are in Lunchables?" [ref=e127] [cursor=pointer]:
            - generic [ref=e128]: What ingredients are in Lunchables?
            - img [ref=e130]
        - separator [ref=e133]
        - heading "Have Lunchables been recalled?" [level=3] [ref=e134]:
          - button "Have Lunchables been recalled?" [ref=e135] [cursor=pointer]:
            - generic [ref=e136]: Have Lunchables been recalled?
            - img [ref=e138]
        - separator [ref=e141]
        - heading "Should I serve my kid Lunchables?" [level=3] [ref=e142]:
          - button "Should I serve my kid Lunchables?" [ref=e143] [cursor=pointer]:
            - generic [ref=e144]: Should I serve my kid Lunchables?
            - img [ref=e146]
    - contentinfo [ref=e149]:
      - generic [ref=e150]:
        - generic [ref=e151]:
          - generic [ref=e152]:
            - heading "Lunchables" [level=2] [ref=e153]
            - list [ref=e154]:
              - listitem [ref=e155]:
                - link "Home" [ref=e157] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e158]: Home
              - listitem [ref=e159]:
                - link "Kids Site" [ref=e161] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e162]: Kids Site
              - listitem [ref=e163]:
                - link "Parents Site" [ref=e165] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e166]: Parents Site
              - listitem [ref=e167]:
                - link "Contact Us (opens in a new window)" [ref=e169] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e170]: Contact Us
                  - img [ref=e171]
              - listitem [ref=e173]:
                - link "FAQ" [ref=e175] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e176]: FAQ
              - listitem [ref=e177]:
                - link "Product Locator (opens in a new window)" [ref=e179] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e180]: Product Locator
                  - img [ref=e181]
              - listitem [ref=e183]:
                - link "Join TasteVIP (opens in a new window)" [ref=e185] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e186]: Join TasteVIP
                  - img [ref=e187]
          - generic [ref=e189]:
            - heading "Our Products" [level=2] [ref=e190]
            - list [ref=e191]:
              - listitem [ref=e192]:
                - link "Products Hub" [ref=e194] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e195]: Products Hub
              - listitem [ref=e196]:
                - link "Dunkables" [ref=e198] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e199]: Dunkables
              - listitem [ref=e200]:
                - link "Grilled Cheesies" [ref=e202] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e203]: Grilled Cheesies
          - generic [ref=e204]:
            - heading "Our Company" [level=2] [ref=e205]
            - list [ref=e206]:
              - listitem [ref=e207]:
                - link "Corporate (opens in a new window)" [ref=e209] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e210]: Corporate
                  - img [ref=e211]
        - generic [ref=e214]:
          - heading "Follow Us" [level=2] [ref=e216]
          - list [ref=e217]:
            - listitem [ref=e218]:
              - link "TikTok (opens in a new window)" [ref=e219] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e220]
            - listitem [ref=e222]:
              - link "Instagram (opens in a new window)" [ref=e223] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e224]
            - listitem [ref=e228]:
              - link "Youtube (opens in a new window)" [ref=e229] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e230]
      - separator [ref=e233]
      - generic [ref=e234]:
        - paragraph [ref=e235]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e236]:
          - link "Terms and Conditions (opens in a new window)" [ref=e238] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e239]: Terms and Conditions
            - img [ref=e240]
          - link "Privacy Notice (opens in a new window)" [ref=e244] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e245]: Privacy Notice
            - img [ref=e246]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e250] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e251]: Do Not Sell or Share my Personal Information
            - img [ref=e252]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e256] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e257]: Limit the Use of My Sensitive Personal Information
            - img [ref=e258]
  - alert [ref=e260]
  - generic [ref=e261] [cursor=pointer]:
    - button "Cookies Settings" [ref=e263]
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