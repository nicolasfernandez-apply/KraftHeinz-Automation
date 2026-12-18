# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620455016&lang=en&opscode=9663&area=main&pageid=86a8e762-3c76-4b24-85b3-0b7d43b8a66f&iid=0c211e71766c4c938dffcffd8f63a377&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=601&flush=1&s_ts=1797620454062&s_id=455eb65c-fda3-40cc-b6e4-9ab1ca1e0f39&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620455635&lang=en&opscode=9663&area=clientdom&pageid=86a8e762-3c76-4b24-85b3-0b7d43b8a66f&iid=0c211e71766c4c938dffcffd8f63a377&reqpid=0044700006801%3A1%2F0044700103197%3A2%2F0044700076200%3A3%2F0044700074329%3A4%2F0044700024119%3A5%2F0044700105825%3A6%2F0044700101100%3A7%2F0044700361146%3A8%2F0044700105450%3A9%2F0044700103210%3A10%2F0044700024584%3A11%2F0044700101568%3A12&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2%2C3%2C4%2C5%2C6%2C7%2C8%2C9%2C10%2C11%2C12&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1220&flush=1&s_ts=1797620454062&s_id=455eb65c-fda3-40cc-b6e4-9ab1ca1e0f39&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620456594&lang=en&opscode=9663&area=clientdom&pageid=86a8e762-3c76-4b24-85b3-0b7d43b8a66f&iid=0c211e71766c4c938dffcffd8f63a377&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2179&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620454062&s_id=455eb65c-fda3-40cc-b6e4-9ab1ca1e0f39&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=5C8D0DB82BC545298398949C14BC375B&RedC=c.clarity.ms&MXFR=017F031D2ADE69D82FB11B2E2EDE679A  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797620454415&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts&url_pathname=%2Fparents%2Fproducts&pageId=86a8e762-3c76-4b24-85b3-0b7d43b8a66f&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=455eb65c-fda3-40cc-b6e4-9ab1ca1e0f39&s_ts=1797620454062&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts&flush=1  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=5C8D0DB82BC545298398949C14BC375B&MUID=23BD68BD50C9655F0BF4708E518564B3  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620455635&lang=en&opscode=9663&area=clientdom&pageid=86a8e762-3c76-4b24-85b3-0b7d43b8a66f&iid=0c211e71766c4c938dffcffd8f63a377&reqpid=0044700006801%3A1%2F0044700103197%3A2%2F0044700076200%3A3%2F0044700074329%3A4%2F0044700024119%3A5%2F0044700105825%3A6%2F0044700101100%3A7%2F0044700361146%3A8%2F0044700105450%3A9%2F0044700103210%3A10%2F0044700024584%3A11%2F0044700101568%3A12&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2%2C3%2C4%2C5%2C6%2C7%2C8%2C9%2C10%2C11%2C12&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1220&flush=1&s_ts=1797620454062&s_id=455eb65c-fda3-40cc-b6e4-9ab1ca1e0f39&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620455016&lang=en&opscode=9663&area=main&pageid=86a8e762-3c76-4b24-85b3-0b7d43b8a66f&iid=0c211e71766c4c938dffcffd8f63a377&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=601&flush=1&s_ts=1797620454062&s_id=455eb65c-fda3-40cc-b6e4-9ab1ca1e0f39&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620456594&lang=en&opscode=9663&area=clientdom&pageid=86a8e762-3c76-4b24-85b3-0b7d43b8a66f&iid=0c211e71766c4c938dffcffd8f63a377&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2179&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620454062&s_id=455eb65c-fda3-40cc-b6e4-9ab1ca1e0f39&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620455018&lang=en&opscode=9663&area=main&pageid=86a8e762-3c76-4b24-85b3-0b7d43b8a66f&iid=0c211e71766c4c938dffcffd8f63a377&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=428&cpus=4&intersectionObs=1&perf_appInit=247&memory=16&perf_conf=20&perf_ifr=169&perf_loader=176&perf_switch=5&perf_mount=79&perf_template=68&log=1&ts=603&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620454062&s_id=455eb65c-fda3-40cc-b6e4-9ab1ca1e0f39&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts  (network:image)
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
                - generic [ref=e34]:
                  - generic [ref=e35]: Products
                  - text: ⬤
          - generic [ref=e36]:
            - search [ref=e42]:
              - combobox "Search products." [ref=e43]
              - button "Search" [ref=e44] [cursor=pointer]:
                - img [ref=e46]
            - button "Log in" [ref=e50] [cursor=pointer]:
              - img [ref=e51]
              - paragraph [ref=e53]: Log in
    - main [ref=e54]:
      - heading "See All Kids Lunch & Snack Products" [level=1] [ref=e55]
      - generic [ref=e57]:
        - 'img "Four Lunchables: Turkey & American, Ham & Cheddar, Pepperoni Pizza, and Nachos, offering fun, protein-packed meals." [ref=e59]'
        - generic [ref=e61]:
          - generic [ref=e63]:
            - heading "Four Lunchables, Endless Fun" [level=2] [ref=e64]
            - paragraph [ref=e66]: Stock up on these four favorite picks.
          - link "Shop All (opens in a new window)" [ref=e70] [cursor=pointer]:
            - /url: https://shop.mikmak.ai/social/6894b751fe41620f9a89df02?utm_source=website&utm_medium=organic_website&utm_campaign=marketing_summer
            - generic [ref=e72]:
              - generic [ref=e73]: Shop All
              - img [ref=e74]
      - generic [ref=e76]:
        - generic [ref=e79]:
          - navigation [ref=e81]:
            - button "Chicken" [ref=e83] [cursor=pointer]:
              - generic [ref=e85]: Chicken
            - button "Dunkables" [ref=e87] [cursor=pointer]:
              - generic [ref=e89]: Dunkables
            - button "Nachos" [ref=e91] [cursor=pointer]:
              - generic [ref=e93]: Nachos
            - button "Pizza" [ref=e95] [cursor=pointer]:
              - generic [ref=e97]: Pizza
          - button "All Filters" [ref=e99] [cursor=pointer]:
            - img [ref=e100]
        - generic [ref=e101]:
          - generic [ref=e102]:
            - paragraph [ref=e104]: Showing 12 of 46 products
            - list "Products List" [ref=e105]:
              - 'link "Chicken Dunks with Capri Sun Roarin'' Waters Fruit Punch and Nerds Fun Pack. EAT IT YOUR WAY: Designed for interactive dipping, Lunchables Chicken Dunks allows kids to dip and dunk how they please for a fun and personalized eating experience. Available in 1 size" [ref=e106] [cursor=pointer]':
                - /url: /parents/products/00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack
                - button "See All Stores" [ref=e111]:
                  - button [disabled] [ref=e112]:
                    - img [ref=e113]
                - generic [ref=e116]:
                  - paragraph [ref=e117]: LUNCHABLES
                  - paragraph [ref=e118]: Chicken Dunks with Capri Sun Roarin' Waters Fruit Punch and Nerds Fun Pack
                  - paragraph [ref=e119]: "EAT IT YOUR WAY: Designed for interactive dipping, Lunchables Chicken Dunks allows kids to dip and dunk how they please for a fun and personalized eating experience"
                  - paragraph [ref=e120]:
                    - generic [ref=e121]: Available in 1 size
              - 'link "Chicken Dunks with Chocolate Creme Cookies. EAT IT YOUR WAY: Designed for interactive dipping, Lunchables Chicken Dunks allows kids to dip and dunk how they please for a fun and personalized eating experience. Available in 1 size" [ref=e122] [cursor=pointer]':
                - /url: /parents/products/00044700103197-chicken-dunks-with-chocolate-creme-cookies
                - button "See All Stores" [ref=e127]:
                  - button [disabled] [ref=e128]:
                    - img [ref=e129]
                - generic [ref=e132]:
                  - paragraph [ref=e133]: LUNCHABLES
                  - paragraph [ref=e134]: Chicken Dunks with Chocolate Creme Cookies
                  - paragraph [ref=e135]: "EAT IT YOUR WAY: Designed for interactive dipping, Lunchables Chicken Dunks allows kids to dip and dunk how they please for a fun and personalized eating experience"
                  - paragraph [ref=e136]:
                    - generic [ref=e137]: Available in 1 size
              - link "Cookie Dunks Snack Pack with Mini Chocolate Chip Cookies, Marshmallow Creme & Sprinkles. Built to be eaten, Lunchables come conveniently packaged for an easy school lunch or on-the-go snacking . Available in 1 size" [ref=e138] [cursor=pointer]:
                - /url: /parents/products/00044700076200-cookie-dunks-snack-pack-with-mini-chocolate-chip-cookies-marshmallow-creme-sprinkles
                - button "See All Stores" [ref=e143]:
                  - button [disabled] [ref=e144]:
                    - img [ref=e145]
                - generic [ref=e148]:
                  - paragraph [ref=e149]: LUNCHABLES
                  - paragraph [ref=e150]: Cookie Dunks Snack Pack with Mini Chocolate Chip Cookies, Marshmallow Creme & Sprinkles
                  - paragraph [ref=e151]: Built to be eaten, Lunchables come conveniently packaged for an easy school lunch or on-the-go snacking
                  - paragraph [ref=e152]:
                    - generic [ref=e153]: Available in 1 size
              - link "Dirt Cake with Gummy Worms, Chocolate Creme Frosting and Chocolate Cookie Crumbs Snack Kit. Built to be eaten, Lunchables come conveniently packaged for an easy school lunch or on-the-go snacking . Available in 1 size" [ref=e154] [cursor=pointer]:
                - /url: /parents/products/00044700074329-dirt-cake-with-gummy-worms-chocolate-creme-frosting-and-chocolate-cookie-crumbs-snack-kit
                - button "See All Stores" [ref=e159]:
                  - button [disabled] [ref=e160]:
                    - img [ref=e161]
                - generic [ref=e164]:
                  - paragraph [ref=e165]: LUNCHABLES
                  - paragraph [ref=e166]: Dirt Cake with Gummy Worms, Chocolate Creme Frosting and Chocolate Cookie Crumbs Snack Kit
                  - paragraph [ref=e167]: Built to be eaten, Lunchables come conveniently packaged for an easy school lunch or on-the-go snacking
                  - paragraph [ref=e168]:
                    - generic [ref=e169]: Available in 1 size
              - 'link "Extra Cheesy Pizza. PROTEIN SNACKS: Each meal kit contains 14g of protein in every tray to help fuel active kids through school days or after-school fun. Available in 1 size" [ref=e170] [cursor=pointer]':
                - /url: /parents/products/00044700024119-extra-cheesy-pizza
                - button "See All Stores" [ref=e175]:
                  - button [disabled] [ref=e176]:
                    - img [ref=e177]
                - generic [ref=e180]:
                  - paragraph [ref=e181]: LUNCHABLES
                  - paragraph [ref=e182]: Extra Cheesy Pizza
                  - paragraph [ref=e183]: "PROTEIN SNACKS: Each meal kit contains 14g of protein in every tray to help fuel active kids through school days or after-school fun"
                  - paragraph [ref=e184]:
                    - generic [ref=e185]: Available in 1 size
              - 'link "Extra Cheesy Pizza and Pepperoni Pizza Variety Pack. PROTEIN SNACKS: Our kids pizza snacks deliver 12 grams of protein in every tray to help fuel active kids through school days and after-school fun. Available in 1 size" [ref=e186] [cursor=pointer]':
                - /url: /parents/products/00044700105825-extra-cheesy-pizza-and-pepperoni-pizza-variety-pack
                - button "See All Stores" [ref=e191]:
                  - button [disabled] [ref=e192]:
                    - img [ref=e193]
                - generic [ref=e196]:
                  - paragraph [ref=e197]: LUNCHABLES
                  - paragraph [ref=e198]: Extra Cheesy Pizza and Pepperoni Pizza Variety Pack
                  - paragraph [ref=e199]: "PROTEIN SNACKS: Our kids pizza snacks deliver 12 grams of protein in every tray to help fuel active kids through school days and after-school fun"
                  - paragraph [ref=e200]:
                    - generic [ref=e201]: Available in 1 size
              - 'link "Extra Cheesy Pizza and Pepperoni Pizza Variety Pack. PROTEIN SNACKS: Pizza snacks deliver 14 grams of protein in every tray of extra cheesy pizza and 13g of protein in every tray of pepperoni pizza to help fuel active kids through school days. Available in 1 size" [ref=e202] [cursor=pointer]':
                - /url: /parents/products/00044700101100-extra-cheesy-pizza-and-pepperoni-pizza-variety-pack
                - button "See All Stores" [ref=e207]:
                  - button [disabled] [ref=e208]:
                    - img [ref=e209]
                - generic [ref=e212]:
                  - paragraph [ref=e213]: LUNCHABLES
                  - paragraph [ref=e214]: Extra Cheesy Pizza and Pepperoni Pizza Variety Pack
                  - paragraph [ref=e215]: "PROTEIN SNACKS: Pizza snacks deliver 14 grams of protein in every tray of extra cheesy pizza and 13g of protein in every tray of pepperoni pizza to help fuel active kids through school days"
                  - paragraph [ref=e216]:
                    - generic [ref=e217]: Available in 1 size
              - 'link "Extra Cheesy Pizza with Capri Sun Pacific Cooler & Airheads White Mystery Fun Pack. MAKE IT YOUR WAY: Kids can build their own mini extra cheesy pizzas, making lunchtime a fun experience. Available in 1 size" [ref=e218] [cursor=pointer]':
                - /url: /parents/products/00044700361146-extra-cheesy-pizza-with-capri-sun-pacific-cooler-airheads-white-mystery-fun-pack
                - button "See All Stores" [ref=e223]:
                  - button [disabled] [ref=e224]:
                    - img [ref=e225]
                - generic [ref=e228]:
                  - paragraph [ref=e229]: LUNCHABLES
                  - paragraph [ref=e230]: Extra Cheesy Pizza with Capri Sun Pacific Cooler & Airheads White Mystery Fun Pack
                  - paragraph [ref=e231]: "MAKE IT YOUR WAY: Kids can build their own mini extra cheesy pizzas, making lunchtime a fun experience"
                  - paragraph [ref=e232]:
                    - generic [ref=e233]: Available in 1 size
              - 'link "Ham & American with Capri Sun Fruit Punch & Hershey''s Milk Chocolate Snack Size Bar Fun Pack. STACK YOUR WAY: Designed for interactive eating, our stackable lunch snacks lets kids mix and match for a fun, personalized experience. Available in 1 size" [ref=e234] [cursor=pointer]':
                - /url: /parents/products/00044700105450-ham-american-with-capri-sun-fruit-punch-hershey-s-milk-chocolate-snack-size-bar-fun-pack
                - button "See All Stores" [ref=e239]:
                  - button [disabled] [ref=e240]:
                    - img [ref=e241]
                - generic [ref=e244]:
                  - paragraph [ref=e245]: LUNCHABLES
                  - paragraph [ref=e246]: Ham & American with Capri Sun Fruit Punch & Hershey's Milk Chocolate Snack Size Bar Fun Pack
                  - paragraph [ref=e247]: "STACK YOUR WAY: Designed for interactive eating, our stackable lunch snacks lets kids mix and match for a fun, personalized experience"
                  - paragraph [ref=e248]:
                    - generic [ref=e249]: Available in 1 size
              - 'link "Ham & American with Chocolate Creme Cookies. SWEET TREAT: Our meal kit includes our tasty signature chocolate sandwich cookies with smooth and velvety creme filling. Available in 1 size" [ref=e250] [cursor=pointer]':
                - /url: /parents/products/00044700103210-ham-american-with-chocolate-creme-cookies
                - button "See All Stores" [ref=e255]:
                  - button [disabled] [ref=e256]:
                    - img [ref=e257]
                - generic [ref=e260]:
                  - paragraph [ref=e261]: LUNCHABLES
                  - paragraph [ref=e262]: Ham & American with Chocolate Creme Cookies
                  - paragraph [ref=e263]: "SWEET TREAT: Our meal kit includes our tasty signature chocolate sandwich cookies with smooth and velvety creme filling"
                  - paragraph [ref=e264]:
                    - generic [ref=e265]: Available in 1 size
              - 'link "Ham & Cheddar Protein Pack. STACK IT YOUR WAY: Designed for interactive eating, our stackable lunch snacks let kids mix and match for a fun, personalized experience. Available in 1 size" [ref=e266] [cursor=pointer]':
                - /url: /parents/products/00044700024584-ham-cheddar-protein-pack
                - button "See All Stores" [ref=e271]:
                  - button [disabled] [ref=e272]:
                    - img [ref=e273]
                - generic [ref=e276]:
                  - paragraph [ref=e277]: LUNCHABLES
                  - paragraph [ref=e278]: Ham & Cheddar Protein Pack
                  - paragraph [ref=e279]: "STACK IT YOUR WAY: Designed for interactive eating, our stackable lunch snacks let kids mix and match for a fun, personalized experience"
                  - paragraph [ref=e280]:
                    - generic [ref=e281]: Available in 1 size
              - 'link "Ham & Cheddar Value Pack. STACK IT YOUR WAY: Designed for interactive eating, our stackable lunch snacks let kids mix and match for a fun, personalized experience. Available in 1 size" [ref=e282] [cursor=pointer]':
                - /url: /parents/products/00044700101568-ham-cheddar-value-pack
                - button "See All Stores" [ref=e287]:
                  - button [disabled] [ref=e288]:
                    - img [ref=e289]
                - generic [ref=e292]:
                  - paragraph [ref=e293]: LUNCHABLES
                  - paragraph [ref=e294]: Ham & Cheddar Value Pack
                  - paragraph [ref=e295]: "STACK IT YOUR WAY: Designed for interactive eating, our stackable lunch snacks let kids mix and match for a fun, personalized experience"
                  - paragraph [ref=e296]:
                    - generic [ref=e297]: Available in 1 size
          - status [ref=e298]
          - button "Load More" [ref=e300] [cursor=pointer]:
            - generic [ref=e302]: Load More
    - contentinfo [ref=e303]:
      - generic [ref=e304]:
        - generic [ref=e305]:
          - generic [ref=e306]:
            - heading "Lunchables" [level=2] [ref=e307]
            - list [ref=e308]:
              - listitem [ref=e309]:
                - link "Home" [ref=e311] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e312]: Home
              - listitem [ref=e313]:
                - link "Kids Site" [ref=e315] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e316]: Kids Site
              - listitem [ref=e317]:
                - link "Parents Site" [ref=e319] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e320]: Parents Site
              - listitem [ref=e321]:
                - link "Contact Us (opens in a new window)" [ref=e323] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e324]: Contact Us
                  - img [ref=e325]
              - listitem [ref=e327]:
                - link "FAQ" [ref=e329] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e330]: FAQ
              - listitem [ref=e331]:
                - link "Product Locator (opens in a new window)" [ref=e333] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e334]: Product Locator
                  - img [ref=e335]
              - listitem [ref=e337]:
                - link "Join TasteVIP (opens in a new window)" [ref=e339] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e340]: Join TasteVIP
                  - img [ref=e341]
          - generic [ref=e343]:
            - heading "Our Products" [level=2] [ref=e344]
            - list [ref=e345]:
              - listitem [ref=e346]:
                - link "Products Hub" [ref=e348] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e349]: Products Hub
              - listitem [ref=e350]:
                - link "Dunkables" [ref=e352] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e353]: Dunkables
              - listitem [ref=e354]:
                - link "Grilled Cheesies" [ref=e356] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e357]: Grilled Cheesies
          - generic [ref=e358]:
            - heading "Our Company" [level=2] [ref=e359]
            - list [ref=e360]:
              - listitem [ref=e361]:
                - link "Corporate (opens in a new window)" [ref=e363] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e364]: Corporate
                  - img [ref=e365]
        - generic [ref=e368]:
          - heading "Follow Us" [level=2] [ref=e370]
          - list [ref=e371]:
            - listitem [ref=e372]:
              - link "TikTok (opens in a new window)" [ref=e373] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e374]
            - listitem [ref=e376]:
              - link "Instagram (opens in a new window)" [ref=e377] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e378]
            - listitem [ref=e382]:
              - link "Youtube (opens in a new window)" [ref=e383] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e384]
      - separator [ref=e387]
      - generic [ref=e388]:
        - paragraph [ref=e389]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e390]:
          - link "Terms and Conditions (opens in a new window)" [ref=e392] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e393]: Terms and Conditions
            - img [ref=e394]
          - link "Privacy Notice (opens in a new window)" [ref=e398] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e399]: Privacy Notice
            - img [ref=e400]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e404] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e405]: Do Not Sell or Share my Personal Information
            - img [ref=e406]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e410] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e411]: Limit the Use of My Sensitive Personal Information
            - img [ref=e412]
  - alert [ref=e414]
  - generic [ref=e415] [cursor=pointer]:
    - button "Cookies Settings" [ref=e417]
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