# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621309065&lang=en&opscode=9663&area=clientdom&pageid=128ca19e-e915-42d8-bb4c-bdd454755899&iid=05135be6bff844f3a4a2d07aebcf26ae&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=1475&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797621306784&s_id=e016912d-6747-4371-abf7-4e1d5046ecc8&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621308766&lang=en&opscode=9663&area=clientdom&pageid=128ca19e-e915-42d8-bb4c-bdd454755899&iid=05135be6bff844f3a4a2d07aebcf26ae&reqpid=0044700103203%3A1%2C3%2F0044700104262%3A2%2F0044700360002%3A4%2F0044700024102%3A5%2F0044700360354%3A6%2F0044700361139%3A7%2F0044700104705%3A8&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2%2C3%2C4%2C5%2C6%2C7%2C8&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1176&flush=1&s_ts=1797621306784&s_id=e016912d-6747-4371-abf7-4e1d5046ecc8&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621308035&lang=en&opscode=9663&area=main&pageid=128ca19e-e915-42d8-bb4c-bdd454755899&iid=05135be6bff844f3a4a2d07aebcf26ae&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=445&flush=1&s_ts=1797621306784&s_id=e016912d-6747-4371-abf7-4e1d5046ecc8&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797621306942&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents&url_pathname=%2Fparents&pageId=128ca19e-e915-42d8-bb4c-bdd454755899&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=e016912d-6747-4371-abf7-4e1d5046ecc8&s_ts=1797621306784&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents&flush=1  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621308036&lang=en&opscode=9663&area=main&pageid=128ca19e-e915-42d8-bb4c-bdd454755899&iid=05135be6bff844f3a4a2d07aebcf26ae&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=302&cpus=4&intersectionObs=1&perf_appInit=157&memory=16&perf_conf=10&perf_ifr=112&perf_loader=115&perf_switch=30&perf_mount=59&perf_template=46&log=1&ts=446&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797621306784&s_id=e016912d-6747-4371-abf7-4e1d5046ecc8&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621309065&lang=en&opscode=9663&area=clientdom&pageid=128ca19e-e915-42d8-bb4c-bdd454755899&iid=05135be6bff844f3a4a2d07aebcf26ae&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=1475&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797621306784&s_id=e016912d-6747-4371-abf7-4e1d5046ecc8&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621308035&lang=en&opscode=9663&area=main&pageid=128ca19e-e915-42d8-bb4c-bdd454755899&iid=05135be6bff844f3a4a2d07aebcf26ae&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=445&flush=1&s_ts=1797621306784&s_id=e016912d-6747-4371-abf7-4e1d5046ecc8&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621308766&lang=en&opscode=9663&area=clientdom&pageid=128ca19e-e915-42d8-bb4c-bdd454755899&iid=05135be6bff844f3a4a2d07aebcf26ae&reqpid=0044700103203%3A1%2C3%2F0044700104262%3A2%2F0044700360002%3A4%2F0044700024102%3A5%2F0044700360354%3A6%2F0044700361139%3A7%2F0044700104705%3A8&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2%2C3%2C4%2C5%2C6%2C7%2C8&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1176&flush=1&s_ts=1797621306784&s_id=e016912d-6747-4371-abf7-4e1d5046ecc8&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=57DADD6EC24A48C7A26047F50AF5E0E9&RedC=c.clarity.ms&MXFR=0C3678D5BF4B6C0733FA60E6BB4B6273  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=57DADD6EC24A48C7A26047F50AF5E0E9&MUID=01C9C4DB98AF64BE16F6DCE899156591  (network:image)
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
                - generic [ref=e30]:
                  - generic [ref=e31]: Home
                  - text: ⬤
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
        - generic [ref=e60]:
          - generic [ref=e62]:
            - heading "That’s the Lunchables Effect" [level=1] [ref=e63]
            - paragraph [ref=e65]:
              - emphasis [ref=e66]: Doing fractions is fine when you're trading Lunchables.
          - generic [ref=e68]:
            - button "Play Video" [ref=e70] [cursor=pointer]:
              - generic [ref=e71]:
                - img [ref=e72]
                - generic [ref=e75]: Play Video
            - link "See Products" [ref=e77] [cursor=pointer]:
              - /url: /parents#2ovrQvDkmbWJ0ZZUtlkQ9f
              - generic [ref=e80]: See Products
        - button "Pause" [ref=e86] [cursor=pointer]:
          - img "Pause" [ref=e87]
      - region "What's Trending" [ref=e89]:
        - generic [ref=e90]:
          - heading "What's Trending" [level=2] [ref=e93]
          - generic [ref=e95]:
            - group "1 / 4" [ref=e96]:
              - link "Turkey & American" [ref=e97] [cursor=pointer]:
                - /url: /parents/products/00044700103203-turkey-american-with-chocolate-creme-cookies
                - figure "Turkey & American Turkey & American with Chocolate Creme Cookies See All Stores" [ref=e100]:
                  - img "Lunchables Turkey & American with Chocolate Crème Cookies" [ref=e102]
                  - generic [ref=e103]:
                    - paragraph [ref=e106]: Turkey & American
                    - button "Turkey & American with Chocolate Creme Cookies See All Stores" [ref=e107]:
                      - img [ref=e108]
            - group "2 / 4" [ref=e111]:
              - link "Spicy Nacho" [ref=e112] [cursor=pointer]:
                - /url: /parents/products/00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa
                - figure "Spicy Nacho Spicy Nachos with Chili Lime Flavored Tortilla Chips, Cheese Dip & Salsa See All Stores" [ref=e115]:
                  - img "Lunchables Spicy Nachos with Cheese and Salsa" [ref=e117]
                  - generic [ref=e118]:
                    - paragraph [ref=e121]: Spicy Nacho
                    - button "Spicy Nachos with Chili Lime Flavored Tortilla Chips, Cheese Dip & Salsa See All Stores" [ref=e122]:
                      - img [ref=e123]
            - group "3 / 4" [ref=e126]:
              - link "PB&J Grape" [ref=e127] [cursor=pointer]:
                - /url: /parents/products/00044700104163-pb-j-peanut-butter-sandwich-grape-dip-snack-kit
                - figure "PB&J Grape" [ref=e130]:
                  - img "Lunchables PB&J Grape Peanut Butter Sandwich & Grape Dip" [ref=e132]
                  - generic [ref=e133]:
                    - paragraph [ref=e136]: PB&J Grape
                    - img [ref=e138]
            - group "4 / 4" [ref=e141]:
              - link "PB&J Strawberry" [ref=e142] [cursor=pointer]:
                - /url: /parents/products/00044700104170-pb-j-peanut-butter-sandwich-strawberry-flavored-dip
                - figure "PB&J Strawberry" [ref=e145]:
                  - img "Lunchables PB&J Strawberry Peanut Butter Sandwich & Dip" [ref=e147]
                  - generic [ref=e148]:
                    - paragraph [ref=e151]: PB&J Strawberry
                    - img [ref=e153]
      - generic [ref=e157]:
        - img "Lunchables Cracker Stacks with Turkey, Cheese, and Chocolate Cookie" [ref=e159]
        - generic [ref=e161]:
          - generic [ref=e164]:
            - heading "Get More with TasteVIP" [level=2] [ref=e165]
            - paragraph [ref=e167]: TasteVIP gives you access to the latest Lunchables and Kraft Heinz news. Stay in the loop on product drops, contests, and prizing.
          - generic [ref=e170]:
            - generic [ref=e171]:
              - generic [ref=e172]:
                - generic [ref=e173]:
                  - generic [ref=e174]: First Name
                  - textbox "First Name" [ref=e176]
                - generic [ref=e177]:
                  - generic [ref=e178]: Last Name
                  - textbox "Last Name" [ref=e180]
              - generic [ref=e182]:
                - generic [ref=e183]: Email
                - textbox "Email" [ref=e185]
            - generic [ref=e186]:
              - checkbox "Yes, I would like to receive updates, product news, contest alerts, and offers from Kraft Heinz by email. For more information on how Kraft Heinz handles your personal information, please visit our Privacy Notice. (opens in a new window)"
              - paragraph [ref=e191]:
                - text: Yes, I would like to receive updates, product news, contest alerts, and offers from Kraft Heinz by email. For more information on how Kraft Heinz handles your personal information, please visit our
                - link "Privacy Notice. (opens in a new window)" [ref=e192] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/privacy-policy
                  - generic [ref=e193]: Privacy Notice.
                  - img [ref=e194]
                  - generic [ref=e196]: (opens in a new window)
            - button "SIGN UP" [ref=e198] [cursor=pointer]:
              - generic [ref=e200]: SIGN UP
          - paragraph [ref=e202]:
            - text: This site is protected by reCAPTCHA Enterprise and the
            - link "Google Privacy Policy" [ref=e203] [cursor=pointer]:
              - /url: https://policies.google.com/privacy
            - text: and
            - link "Terms of Service" [ref=e204] [cursor=pointer]:
              - /url: https://policies.google.com/terms
            - text: apply.
      - img [ref=e207]
      - region "The Lunchables Promise 100% Freshness Guaranteed" [ref=e208]:
        - generic [ref=e209]:
          - generic [ref=e210]:
            - heading "The Lunchables Promise 100% Freshness Guaranteed" [level=2] [ref=e212]
            - group "Carousel navigation" [ref=e213]:
              - button "Previous slide" [disabled]:
                - img "Previous slide"
              - button "Next slide" [ref=e214] [cursor=pointer]:
                - img "Next slide" [ref=e215]
          - generic [ref=e219]:
            - group "1 / 6" [ref=e220]:
              - link "Turkey & American with Choc Cookie Basics" [ref=e221] [cursor=pointer]:
                - /url: /parents/products/00044700103203-turkey-american-with-chocolate-creme-cookies
                - generic [ref=e223]:
                  - figure [ref=e224]:
                    - img "Lunchables Turkey & American with Chocolate Crème Cookies" [ref=e226]
                    - button "See All Stores" [ref=e227]:
                      - img [ref=e229]
                  - paragraph [ref=e235]: Turkey & American with Choc Cookie Basics
            - group "2 / 6" [ref=e236]:
              - link "Ham & Cheddar with Vanilla Cookie Basics" [ref=e237] [cursor=pointer]:
                - /url: /parents/products/00044700360002-ham-cheddar-with-vanilla-creme-cookies
                - generic [ref=e239]:
                  - figure [ref=e240]:
                    - img "Lunchables Ham & Cheddar with Vanilla Crème Cookies" [ref=e242]
                    - button "See All Stores" [ref=e243]:
                      - img [ref=e245]
                  - paragraph [ref=e251]: Ham & Cheddar with Vanilla Cookie Basics
            - group "3 / 6" [ref=e252]:
              - link "Pepperoni Pizza Basics" [ref=e253] [cursor=pointer]:
                - /url: /parents/products/00044700024102-pepperoni-pizza
                - generic [ref=e255]:
                  - figure [ref=e256]:
                    - img "Lunchables Pepperoni Pizza Kit" [ref=e258]
                    - button "See All Stores" [ref=e259]:
                      - img [ref=e261]
                  - paragraph [ref=e267]: Pepperoni Pizza Basics
            - group "4 / 6" [ref=e268]:
              - link "Nacho Basics" [ref=e269] [cursor=pointer]:
                - /url: /parents/products/00044700360354-nachos-with-cheese-dip-and-salsa
                - generic [ref=e271]:
                  - figure [ref=e272]:
                    - img "Lunchables Nachos with Cheese Dip and Salsa" [ref=e274]
                    - button "See All Stores" [ref=e275]:
                      - img [ref=e277]
                  - paragraph [ref=e283]: Nacho Basics
            - group "5 / 6" [ref=e284]:
              - link "Pepperoni Fun Pack" [ref=e285] [cursor=pointer]:
                - /url: /parents/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack
                - generic [ref=e287]:
                  - figure [ref=e288]:
                    - img "Lunchables Fun Pack Pepperoni Pizza with Capri Sun and Crunch Bar" [ref=e290]
                    - button "See All Stores" [ref=e291]:
                      - img [ref=e293]
                  - paragraph [ref=e299]: Pepperoni Fun Pack
            - group "6 / 6" [ref=e300]:
              - link "Uploaded Turkey and Cheddar Sub Sandwich" [ref=e301] [cursor=pointer]:
                - /url: /parents/products/00044700104705-uploaded-turkey-and-cheddar-sub-sandwich-snack-kit
                - generic [ref=e303]:
                  - figure [ref=e304]:
                    - img "Lunchables Uploaded Turkey and Cheddar Sub Sandwich Kit" [ref=e306]
                    - button "See All Stores" [ref=e307]:
                      - img [ref=e309]
                  - paragraph [ref=e315]: Uploaded Turkey and Cheddar Sub Sandwich
          - link "SHOP ALL" [ref=e317] [cursor=pointer]:
            - /url: /parents/products
            - generic [ref=e320]: SHOP ALL
    - contentinfo [ref=e321]:
      - generic [ref=e322]:
        - generic [ref=e323]:
          - generic [ref=e324]:
            - heading "Lunchables" [level=2] [ref=e325]
            - list [ref=e326]:
              - listitem [ref=e327]:
                - link "Home" [ref=e329] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e330]: Home
              - listitem [ref=e331]:
                - link "Kids Site" [ref=e333] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e334]: Kids Site
              - listitem [ref=e335]:
                - link "Parents Site" [ref=e337] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e338]: Parents Site
              - listitem [ref=e339]:
                - link "Contact Us (opens in a new window)" [ref=e341] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e342]: Contact Us
                  - img [ref=e343]
              - listitem [ref=e345]:
                - link "FAQ" [ref=e347] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e348]: FAQ
              - listitem [ref=e349]:
                - link "Product Locator (opens in a new window)" [ref=e351] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e352]: Product Locator
                  - img [ref=e353]
              - listitem [ref=e355]:
                - link "Join TasteVIP (opens in a new window)" [ref=e357] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e358]: Join TasteVIP
                  - img [ref=e359]
          - generic [ref=e361]:
            - heading "Our Products" [level=2] [ref=e362]
            - list [ref=e363]:
              - listitem [ref=e364]:
                - link "Products Hub" [ref=e366] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e367]: Products Hub
              - listitem [ref=e368]:
                - link "Dunkables" [ref=e370] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e371]: Dunkables
              - listitem [ref=e372]:
                - link "Grilled Cheesies" [ref=e374] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e375]: Grilled Cheesies
          - generic [ref=e376]:
            - heading "Our Company" [level=2] [ref=e377]
            - list [ref=e378]:
              - listitem [ref=e379]:
                - link "Corporate (opens in a new window)" [ref=e381] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e382]: Corporate
                  - img [ref=e383]
        - generic [ref=e386]:
          - heading "Follow Us" [level=2] [ref=e388]
          - list [ref=e389]:
            - listitem [ref=e390]:
              - link "TikTok (opens in a new window)" [ref=e391] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e392]
            - listitem [ref=e394]:
              - link "Instagram (opens in a new window)" [ref=e395] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e396]
            - listitem [ref=e400]:
              - link "Youtube (opens in a new window)" [ref=e401] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e402]
      - separator [ref=e405]
      - generic [ref=e406]:
        - paragraph [ref=e407]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e408]:
          - link "Terms and Conditions (opens in a new window)" [ref=e410] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e411]: Terms and Conditions
            - img [ref=e412]
          - link "Privacy Notice (opens in a new window)" [ref=e416] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e417]: Privacy Notice
            - img [ref=e418]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e422] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e423]: Do Not Sell or Share my Personal Information
            - img [ref=e424]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e428] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e429]: Limit the Use of My Sensitive Personal Information
            - img [ref=e430]
  - alert [ref=e432]
  - generic [ref=e433] [cursor=pointer]:
    - button "Cookies Settings" [ref=e435]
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