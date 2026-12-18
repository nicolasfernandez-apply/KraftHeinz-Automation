# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620518777&lang=en&opscode=9663&area=clientdom&pageid=80bb3bc9-57b0-4aae-908a-50c7b4cfedc1&iid=cdec1fb8af1f43b780f319e5d98b0632&reqpid=0044700105696%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1218&flush=1&s_ts=1797620517169&s_id=353a05e4-6601-47a9-83a9-cc5629f27039&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620518055&lang=en&opscode=9663&area=main&pageid=80bb3bc9-57b0-4aae-908a-50c7b4cfedc1&iid=cdec1fb8af1f43b780f319e5d98b0632&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=496&flush=1&s_ts=1797620517169&s_id=353a05e4-6601-47a9-83a9-cc5629f27039&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620519280&lang=en&opscode=9663&area=clientdom&pageid=80bb3bc9-57b0-4aae-908a-50c7b4cfedc1&iid=cdec1fb8af1f43b780f319e5d98b0632&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=1721&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620517169&s_id=353a05e4-6601-47a9-83a9-cc5629f27039&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=88CC01D3740F46BFAD5829D4F9B68D62&RedC=c.clarity.ms&MXFR=29B02AB0D9D36D1A1FCB3283DDD363EE  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=88CC01D3740F46BFAD5829D4F9B68D62&MUID=20A1CB8459A263010DB0D3B7586662BF  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797620517310&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers&url_pathname=%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers&pageId=80bb3bc9-57b0-4aae-908a-50c7b4cfedc1&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=353a05e4-6601-47a9-83a9-cc5629f27039&s_ts=1797620517169&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers&flush=1  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620518057&lang=en&opscode=9663&area=main&pageid=80bb3bc9-57b0-4aae-908a-50c7b4cfedc1&iid=cdec1fb8af1f43b780f319e5d98b0632&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=316&cpus=4&intersectionObs=1&perf_appInit=135&memory=16&perf_conf=15&perf_ifr=174&perf_loader=176&perf_switch=5&perf_mount=42&perf_template=44&log=1&ts=498&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620517169&s_id=353a05e4-6601-47a9-83a9-cc5629f27039&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620518777&lang=en&opscode=9663&area=clientdom&pageid=80bb3bc9-57b0-4aae-908a-50c7b4cfedc1&iid=cdec1fb8af1f43b780f319e5d98b0632&reqpid=0044700105696%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1218&flush=1&s_ts=1797620517169&s_id=353a05e4-6601-47a9-83a9-cc5629f27039&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620519280&lang=en&opscode=9663&area=clientdom&pageid=80bb3bc9-57b0-4aae-908a-50c7b4cfedc1&iid=cdec1fb8af1f43b780f319e5d98b0632&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=1721&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620517169&s_id=353a05e4-6601-47a9-83a9-cc5629f27039&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620518055&lang=en&opscode=9663&area=main&pageid=80bb3bc9-57b0-4aae-908a-50c7b4cfedc1&iid=cdec1fb8af1f43b780f319e5d98b0632&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=496&flush=1&s_ts=1797620517169&s_id=353a05e4-6601-47a9-83a9-cc5629f27039&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers  (network:image)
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
      - generic [ref=e55]:
        - navigation "Breadcrumb" [ref=e57]:
          - list [ref=e58]:
            - listitem [ref=e59]:
              - link "All Products" [ref=e60] [cursor=pointer]:
                - /url: /parents/products
                - paragraph [ref=e61]: All Products
            - listitem [ref=e62]:
              - generic [ref=e63]: /
              - link "Snackables Strawberry Fruit Cubes with Yogurt Coating, Colby and Monterey Jack Cheese and Mini Crackers" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700105696-snackables-strawberry-fruit-cubes-with-yogurt-coating-colby-and-monterey-jack-cheese-and-mini-crackers
                - paragraph [ref=e65]: Snackables Strawberry Fruit Cubes with Yogurt Coating, Colby and Monterey Jack Cheese and Mini Crackers
        - generic [ref=e66]:
          - img "Snackables Strawberry Fruit Cubes with Yogurt Coating, Colby and Monterey Jack Cheese and Mini Crackers" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Snackables Strawberry Fruit Cubes with Yogurt Coating, Colby and Monterey Jack Cheese and Mini Crackers" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "No rating value" [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                - button "No reviews. This action will scroll down to rate this product" [ref=e89]:
                  - generic [ref=e91]: (0)
            - generic [ref=e93]:
              - generic [ref=e94]: "Sizes available:"
              - paragraph [ref=e95]: 3.64 oz
            - generic [ref=e97]:
              - generic [ref=e98]: Buy Online
              - button "See All Stores" [ref=e100] [cursor=pointer]:
                - generic [ref=e101]:
                  - generic [ref=e102]: See All Stores
                  - img [ref=e103]
            - separator [ref=e107]
            - generic [ref=e108]:
              - heading "Product Information" [level=3] [ref=e109]
              - generic [ref=e111]:
                - heading "Description" [level=4] [ref=e112]:
                  - button "Description" [ref=e113] [cursor=pointer]:
                    - generic [ref=e114]: Description
                    - img [ref=e116]
                - separator [ref=e119]
                - heading "Nutritional Facts" [level=4] [ref=e120]:
                  - button "Nutritional Facts" [ref=e121] [cursor=pointer]:
                    - generic [ref=e122]: Nutritional Facts
                    - img [ref=e124]
                - separator [ref=e127]
                - heading "Ingredients" [level=4] [ref=e128]:
                  - button "Ingredients" [ref=e129] [cursor=pointer]:
                    - generic [ref=e130]: Ingredients
                    - img [ref=e132]
                - separator [ref=e135]
                - heading "Allergen Info" [level=4] [ref=e136]:
                  - button "Allergen Info" [ref=e137] [cursor=pointer]:
                    - generic [ref=e138]: Allergen Info
                    - img [ref=e140]
                - separator [ref=e143]
                - heading "How to Use" [level=4] [ref=e144]:
                  - button "How to Use" [ref=e145] [cursor=pointer]:
                    - generic [ref=e146]: How to Use
                    - img [ref=e148]
            - button "Buy Online" [ref=e153] [cursor=pointer]:
              - generic [ref=e154]:
                - generic [ref=e155]: Buy Online
                - img [ref=e157]
        - generic [ref=e162]:
          - alert [ref=e163]
          - generic [ref=e164]:
            - heading "Customer Reviews" [level=2] [ref=e166]
            - generic [ref=e171]: No reviews have been submitted yet.
            - generic:
              - status [ref=e172]
              - status [ref=e173]
        - paragraph [ref=e174]:
          - time [ref=e175]: Updated December 14, 2026
    - contentinfo [ref=e176]:
      - generic [ref=e177]:
        - generic [ref=e178]:
          - generic [ref=e179]:
            - heading "Lunchables" [level=2] [ref=e180]
            - list [ref=e181]:
              - listitem [ref=e182]:
                - link "Home" [ref=e184] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e185]: Home
              - listitem [ref=e186]:
                - link "Kids Site" [ref=e188] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e189]: Kids Site
              - listitem [ref=e190]:
                - link "Parents Site" [ref=e192] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e193]: Parents Site
              - listitem [ref=e194]:
                - link "Contact Us (opens in a new window)" [ref=e196] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e197]: Contact Us
                  - img [ref=e198]
              - listitem [ref=e200]:
                - link "FAQ" [ref=e202] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e203]: FAQ
              - listitem [ref=e204]:
                - link "Product Locator (opens in a new window)" [ref=e206] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e207]: Product Locator
                  - img [ref=e208]
              - listitem [ref=e210]:
                - link "Join TasteVIP (opens in a new window)" [ref=e212] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e213]: Join TasteVIP
                  - img [ref=e214]
          - generic [ref=e216]:
            - heading "Our Products" [level=2] [ref=e217]
            - list [ref=e218]:
              - listitem [ref=e219]:
                - link "Products Hub" [ref=e221] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e222]: Products Hub
              - listitem [ref=e223]:
                - link "Dunkables" [ref=e225] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e226]: Dunkables
              - listitem [ref=e227]:
                - link "Grilled Cheesies" [ref=e229] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e230]: Grilled Cheesies
          - generic [ref=e231]:
            - heading "Our Company" [level=2] [ref=e232]
            - list [ref=e233]:
              - listitem [ref=e234]:
                - link "Corporate (opens in a new window)" [ref=e236] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e237]: Corporate
                  - img [ref=e238]
        - generic [ref=e241]:
          - heading "Follow Us" [level=2] [ref=e243]
          - list [ref=e244]:
            - listitem [ref=e245]:
              - link "TikTok (opens in a new window)" [ref=e246] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e247]
            - listitem [ref=e249]:
              - link "Instagram (opens in a new window)" [ref=e250] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e251]
            - listitem [ref=e255]:
              - link "Youtube (opens in a new window)" [ref=e256] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e257]
      - separator [ref=e260]
      - generic [ref=e261]:
        - paragraph [ref=e262]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e263]:
          - link "Terms and Conditions (opens in a new window)" [ref=e265] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e266]: Terms and Conditions
            - img [ref=e267]
          - link "Privacy Notice (opens in a new window)" [ref=e271] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e272]: Privacy Notice
            - img [ref=e273]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e277] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e278]: Do Not Sell or Share my Personal Information
            - img [ref=e279]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e283] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e284]: Limit the Use of My Sensitive Personal Information
            - img [ref=e285]
  - alert [ref=e287]
  - generic:
    - generic "COOKIES" [active] [ref=e288]:
      - dialog "COOKIES" [ref=e289]:
        - generic [ref=e290]:
          - generic [ref=e291]:
            - generic:
              - heading "COOKIES" [level=2] [ref=e292]
              - generic [ref=e293]:
                - text: We use cookies to provide you with the best online experience and show you personalized content. By proceeding, you consent to use of these cookies, including cookies that record your interactions with our site. For more information, please review our
                - link "More information about your privacy, opens in a new tab" [ref=e294] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/privacy-policy
                  - text: Privacy Policy.
          - generic [ref=e296]:
            - button "OK" [ref=e298] [cursor=pointer]
            - button "Cookies Settings, Opens the preference center dialog" [ref=e299] [cursor=pointer]: Cookies Settings
          - button "Close" [ref=e301] [cursor=pointer]
    - generic [ref=e302] [cursor=pointer]:
      - button "Cookies Settings" [ref=e304]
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
      |               ^ Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  164 |           `[ASSET ORIGIN] ${result.failedAssets.length} asset(s) not served from [${config.baseUrls.join(', ')}]:\n` +
  165 |             result.failedAssets.map((a) => `  - ${a.url}  (${a.sources.join(', ')})`).join('\n'),
  166 |         );
  167 |       }
  168 |     });
  169 |   }
  170 | });
  171 | 
```