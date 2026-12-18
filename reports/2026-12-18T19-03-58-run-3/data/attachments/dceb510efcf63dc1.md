# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620526551&lang=en&opscode=9663&area=clientdom&pageid=9f011d67-097f-433d-b696-ff26fbeabb2e&iid=c7ede9fb56a9416980867ae4db9ca94e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=435&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620525672&s_id=656a7c85-5b57-4284-a20a-df7ddf454f84&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620526550&lang=en&opscode=9663&area=main&pageid=9f011d67-097f-433d-b696-ff26fbeabb2e&iid=c7ede9fb56a9416980867ae4db9ca94e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=434&flush=1&s_ts=1797620525672&s_id=656a7c85-5b57-4284-a20a-df7ddf454f84&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620527351&lang=en&opscode=9663&area=clientdom&pageid=9f011d67-097f-433d-b696-ff26fbeabb2e&iid=c7ede9fb56a9416980867ae4db9ca94e&reqpid=0044700105603%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1235&flush=1&s_ts=1797620525672&s_id=656a7c85-5b57-4284-a20a-df7ddf454f84&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=D2373FC8AC804A798434337266008DCB&RedC=c.clarity.ms&MXFR=391D7C835EF0638A1CB164B05AF06D34  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=D2373FC8AC804A798434337266008DCB&MUID=2D73207C31D56C4314DE384F30996D33  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797620525953&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack&url_pathname=%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack&pageId=9f011d67-097f-433d-b696-ff26fbeabb2e&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=656a7c85-5b57-4284-a20a-df7ddf454f84&s_ts=1797620525672&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack&flush=1  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620526551&lang=en&opscode=9663&area=main&pageid=9f011d67-097f-433d-b696-ff26fbeabb2e&iid=c7ede9fb56a9416980867ae4db9ca94e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=282&cpus=4&intersectionObs=1&perf_appInit=128&memory=16&perf_conf=17&perf_ifr=149&perf_loader=151&perf_switch=2&perf_mount=34&perf_template=43&log=1&ts=435&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620525672&s_id=656a7c85-5b57-4284-a20a-df7ddf454f84&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620526551&lang=en&opscode=9663&area=clientdom&pageid=9f011d67-097f-433d-b696-ff26fbeabb2e&iid=c7ede9fb56a9416980867ae4db9ca94e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=435&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620525672&s_id=656a7c85-5b57-4284-a20a-df7ddf454f84&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620527351&lang=en&opscode=9663&area=clientdom&pageid=9f011d67-097f-433d-b696-ff26fbeabb2e&iid=c7ede9fb56a9416980867ae4db9ca94e&reqpid=0044700105603%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1235&flush=1&s_ts=1797620525672&s_id=656a7c85-5b57-4284-a20a-df7ddf454f84&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620526550&lang=en&opscode=9663&area=main&pageid=9f011d67-097f-433d-b696-ff26fbeabb2e&iid=c7ede9fb56a9416980867ae4db9ca94e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=434&flush=1&s_ts=1797620525672&s_id=656a7c85-5b57-4284-a20a-df7ddf454f84&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack  (network:image)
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
        - navigation "Breadcrumb" [ref=e57]:
          - list [ref=e58]:
            - listitem [ref=e59]:
              - link "All Products" [ref=e60] [cursor=pointer]:
                - /url: /parents/products
                - paragraph [ref=e61]: All Products
            - listitem [ref=e62]:
              - generic [ref=e63]: /
              - link "Snackables Strawberry Yoggies & Mixed Berry Yoggies Variety Pack" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700105603-snackables-strawberry-yoggies-mixed-berry-yoggies-variety-pack
                - paragraph [ref=e65]: Snackables Strawberry Yoggies & Mixed Berry Yoggies Variety Pack
        - generic [ref=e66]:
          - img "Snackables Strawberry Yoggies & Mixed Berry Yoggies Variety Pack" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Snackables Strawberry Yoggies & Mixed Berry Yoggies Variety Pack" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.7 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.7"
                - button "Read 3 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (3)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 21.84 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - button "See All Stores" [ref=e101] [cursor=pointer]:
                - generic [ref=e102]:
                  - generic [ref=e103]: See All Stores
                  - img [ref=e104]
            - separator [ref=e108]
            - generic [ref=e109]:
              - heading "Product Information" [level=3] [ref=e110]
              - generic [ref=e112]:
                - heading "Product Benefits" [level=4] [ref=e113]:
                  - button "Product Benefits" [ref=e114] [cursor=pointer]:
                    - generic [ref=e115]: Product Benefits
                    - img [ref=e117]
                - separator [ref=e120]
                - heading "Description" [level=4] [ref=e121]:
                  - button "Description" [ref=e122] [cursor=pointer]:
                    - generic [ref=e123]: Description
                    - img [ref=e125]
                - separator [ref=e128]
                - heading "Nutritional Facts" [level=4] [ref=e129]:
                  - button "Nutritional Facts" [ref=e130] [cursor=pointer]:
                    - generic [ref=e131]: Nutritional Facts
                    - img [ref=e133]
                - separator [ref=e136]
                - heading "Ingredients" [level=4] [ref=e137]:
                  - button "Ingredients" [ref=e138] [cursor=pointer]:
                    - generic [ref=e139]: Ingredients
                    - img [ref=e141]
                - separator [ref=e144]
                - heading "Allergen Info" [level=4] [ref=e145]:
                  - button "Allergen Info" [ref=e146] [cursor=pointer]:
                    - generic [ref=e147]: Allergen Info
                    - img [ref=e149]
                - separator [ref=e152]
                - heading "How to Use" [level=4] [ref=e153]:
                  - button "How to Use" [ref=e154] [cursor=pointer]:
                    - generic [ref=e155]: How to Use
                    - img [ref=e157]
            - generic:
              - generic:
                - button "Buy Online":
                  - generic:
                    - generic: Buy Online
                    - generic:
                      - img
        - generic [ref=e162]:
          - alert [ref=e163]
          - generic [ref=e164]:
            - heading "Customer Reviews" [level=2] [ref=e166]
            - generic [ref=e167]:
              - button "Bazaarvoice Authentic Reviews" [ref=e170] [cursor=pointer]:
                - img "The trustmark icon that reveals a popup describing BV authenticity" [ref=e171]
              - generic [ref=e172]:
                - generic [ref=e174]:
                  - heading "Rating Snapshot" [level=3] [ref=e175]
                  - generic [ref=e176]:
                    - generic [ref=e177]: Select a row below to filter reviews.
                    - group "Rating Snapshot" [ref=e178]:
                      - button "2 reviews with 5 stars." [ref=e179] [cursor=pointer]:
                        - paragraph [ref=e180]:
                          - text: 5 stars
                          - generic [ref=e181]: stars
                        - generic [ref=e184]:
                          - text: "2"
                          - generic [ref=e185]: 2 reviews with 5 stars.
                      - button "1 review with 4 stars." [ref=e186] [cursor=pointer]:
                        - paragraph [ref=e187]:
                          - text: 4 stars
                          - generic [ref=e188]: stars
                        - generic [ref=e191]:
                          - text: "1"
                          - generic [ref=e192]: 1 review with 4 stars.
                      - button "0 reviews with 3 stars." [ref=e193] [cursor=pointer]:
                        - paragraph [ref=e194]:
                          - text: 3 stars
                          - generic [ref=e195]: stars
                        - generic [ref=e197]:
                          - text: "0"
                          - generic [ref=e198]: 0 reviews with 3 stars.
                      - button "0 reviews with 2 stars." [ref=e199] [cursor=pointer]:
                        - paragraph [ref=e200]:
                          - text: 2 stars
                          - generic [ref=e201]: stars
                        - generic [ref=e203]:
                          - text: "0"
                          - generic [ref=e204]: 0 reviews with 2 stars.
                      - button "0 reviews with 1 star." [ref=e205] [cursor=pointer]:
                        - paragraph [ref=e206]:
                          - text: 1 star
                          - generic [ref=e207]: stars
                        - generic [ref=e209]:
                          - text: "0"
                          - generic [ref=e210]: 0 reviews with 1 star.
                - region "Overall Rating" [ref=e212]:
                  - heading "Overall Rating" [level=3] [ref=e213]
                  - generic [ref=e215]:
                    - generic [ref=e216]: "4.7"
                    - button "4.7 out of 5 stars. Read 3 reviews for Lunchables Snackables with Strawberry Yoggies, White Cheddar Cheese, Mini Crackers and Mixed Berry Yoggies, Colby and Monterey Jack Cheese, Mini Crackers, 6 Twin Packs, for On-the-Go Snacks, 21.84 oz. This action will navigate to reviews." [ref=e217] [cursor=pointer]:
                      - generic [ref=e218]:
                        - generic [ref=e219]:
                          - img [ref=e220]
                          - img [ref=e222]
                          - img [ref=e224]
                          - img [ref=e226]
                          - img [ref=e228]
                        - text: 3 Reviews
            - generic [ref=e231]:
              - heading "Filter Reviews" [level=3] [ref=e232]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e235] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e237]
            - generic [ref=e242]:
              - status [ref=e243]
              - status [ref=e244]: 1 to 3 of 3 Reviews .
              - generic [ref=e245]:
                - generic [ref=e246]: 1 – 3 of 3 Reviews
                - generic [ref=e251]:
                  - generic [ref=e253]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e254] [cursor=pointer]:
                    - generic [ref=e256]: Most Recent
                  - img [ref=e258]
            - region "Reviews" [ref=e263]:
              - region "Good snack. 1 out of 3 Reviews, Ratings 4 out of 5." [ref=e264]:
                - generic [ref=e269]:
                  - generic [ref=e270]:
                    - img "4 out of 5 stars." [ref=e271]:
                      - generic [ref=e272]:
                        - img [ref=e273]
                        - img [ref=e275]
                        - img [ref=e277]
                        - img [ref=e279]
                        - img [ref=e281]
                      - generic [ref=e283]: 4 out of 5 stars.
                    - generic [ref=e284]:
                      - heading "Good snack" [level=3] [ref=e285]
                      - generic [ref=e287]:
                        - generic [ref=e289]:
                          - button "See AdrianS profile." [disabled]: AdrianS
                        - generic [ref=e291]: 28 days ago
                  - generic [ref=e294]: These are a great after school snack for our kids. They offer a little bit of cheese, a few crackers and a handful of yoggies, which are my favorite snack. Price is very reasonable
              - region "Good deal. 2 out of 3 Reviews, Ratings 5 out of 5." [ref=e295]:
                - generic [ref=e300]:
                  - generic [ref=e301]:
                    - img "5 out of 5 stars." [ref=e302]:
                      - generic [ref=e303]:
                        - img [ref=e304]
                        - img [ref=e306]
                        - img [ref=e308]
                        - img [ref=e310]
                        - img [ref=e312]
                      - generic [ref=e314]: 5 out of 5 stars.
                    - generic [ref=e315]:
                      - heading "Good deal" [level=3] [ref=e316]
                      - generic [ref=e318]:
                        - generic [ref=e320]:
                          - button "See RoksanaM profile." [disabled]: RoksanaM
                        - generic [ref=e322]: a month ago
                  - generic [ref=e325]: I love buying these lunchables for my kids…..and to be honest for myself as well :) you get 6 lunchables, so it’s a good deal. The yoggies are my favorite part of the lunchable. This is an easy grab and go snack or for school lunches.
              - region "For Adults as well 😬. 3 out of 3 Reviews, Ratings 5 out of 5." [ref=e326]:
                - generic [ref=e331]:
                  - generic [ref=e332]:
                    - img "5 out of 5 stars." [ref=e333]:
                      - generic [ref=e334]:
                        - img [ref=e335]
                        - img [ref=e337]
                        - img [ref=e339]
                        - img [ref=e341]
                        - img [ref=e343]
                      - generic [ref=e345]: 5 out of 5 stars.
                    - generic [ref=e346]:
                      - heading "For Adults as well 😬" [level=3] [ref=e347]
                      - generic [ref=e349]:
                        - generic [ref=e351]:
                          - button "See PhilippK profile." [disabled]: PhilippK
                        - generic [ref=e353]: a month ago
                  - generic [ref=e356]: Lunchables Snackables are a great option for a quick and convenient snack. I love the variety of flavors, especially the combination of cheese, crunchy mini crackers, and fruity Yoggie bites. The individual packs are perfect for school lunches, road trips, or a quick snack on the go. I also appreciate having both strawberry and mixed berry options for some variety. The portions are just right for a light snack, and the packaging makes everything easy to grab and enjoy. Definitely a convenient snack option for both kids and adults!
        - paragraph [ref=e357]:
          - time [ref=e358]: Updated November 14, 2026
    - contentinfo [ref=e359]:
      - generic [ref=e360]:
        - generic [ref=e361]:
          - generic [ref=e362]:
            - heading "Lunchables" [level=2] [ref=e363]
            - list [ref=e364]:
              - listitem [ref=e365]:
                - link "Home" [ref=e367] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e368]: Home
              - listitem [ref=e369]:
                - link "Kids Site" [ref=e371] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e372]: Kids Site
              - listitem [ref=e373]:
                - link "Parents Site" [ref=e375] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e376]: Parents Site
              - listitem [ref=e377]:
                - link "Contact Us (opens in a new window)" [ref=e379] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e380]: Contact Us
                  - img [ref=e381]
              - listitem [ref=e383]:
                - link "FAQ" [ref=e385] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e386]: FAQ
              - listitem [ref=e387]:
                - link "Product Locator (opens in a new window)" [ref=e389] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e390]: Product Locator
                  - img [ref=e391]
              - listitem [ref=e393]:
                - link "Join TasteVIP (opens in a new window)" [ref=e395] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e396]: Join TasteVIP
                  - img [ref=e397]
          - generic [ref=e399]:
            - heading "Our Products" [level=2] [ref=e400]
            - list [ref=e401]:
              - listitem [ref=e402]:
                - link "Products Hub" [ref=e404] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e405]: Products Hub
              - listitem [ref=e406]:
                - link "Dunkables" [ref=e408] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e409]: Dunkables
              - listitem [ref=e410]:
                - link "Grilled Cheesies" [ref=e412] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e413]: Grilled Cheesies
          - generic [ref=e414]:
            - heading "Our Company" [level=2] [ref=e415]
            - list [ref=e416]:
              - listitem [ref=e417]:
                - link "Corporate (opens in a new window)" [ref=e419] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e420]: Corporate
                  - img [ref=e421]
        - generic [ref=e424]:
          - heading "Follow Us" [level=2] [ref=e426]
          - list [ref=e427]:
            - listitem [ref=e428]:
              - link "TikTok (opens in a new window)" [ref=e429] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e430]
            - listitem [ref=e432]:
              - link "Instagram (opens in a new window)" [ref=e433] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e434]
            - listitem [ref=e438]:
              - link "Youtube (opens in a new window)" [ref=e439] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e440]
      - separator [ref=e443]
      - generic [ref=e444]:
        - paragraph [ref=e445]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e446]:
          - link "Terms and Conditions (opens in a new window)" [ref=e448] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e449]: Terms and Conditions
            - img [ref=e450]
          - link "Privacy Notice (opens in a new window)" [ref=e454] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e455]: Privacy Notice
            - img [ref=e456]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e460] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e461]: Do Not Sell or Share my Personal Information
            - img [ref=e462]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e466] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e467]: Limit the Use of My Sensitive Personal Information
            - img [ref=e468]
  - alert [ref=e470]
  - generic [ref=e471] [cursor=pointer]:
    - button "Cookies Settings" [ref=e473]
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