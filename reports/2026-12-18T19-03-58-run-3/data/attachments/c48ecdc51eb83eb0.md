# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620593303&lang=en&opscode=9663&area=main&pageid=12ab6829-bbb6-4ac5-b2a5-428abd18b7f9&iid=89cb91ea3d7f4cf7ad367d6c3731e1a0&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1015&flush=1&s_ts=1797620592193&s_id=8d345f9a-2133-4319-b6cb-692df6f18080&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620593744&lang=en&opscode=9663&area=clientdom&pageid=12ab6829-bbb6-4ac5-b2a5-428abd18b7f9&iid=89cb91ea3d7f4cf7ad367d6c3731e1a0&reqpid=0044700102947%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1456&flush=1&s_ts=1797620592193&s_id=8d345f9a-2133-4319-b6cb-692df6f18080&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620594659&lang=en&opscode=9663&area=clientdom&pageid=12ab6829-bbb6-4ac5-b2a5-428abd18b7f9&iid=89cb91ea3d7f4cf7ad367d6c3731e1a0&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2371&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620592193&s_id=8d345f9a-2133-4319-b6cb-692df6f18080&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=2BDC1F889141485187C2E5B8C32BF341&RedC=c.clarity.ms&MXFR=21406F2FEFE168102D35771CEBE16635  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=2BDC1F889141485187C2E5B8C32BF341&MUID=374FAC0F505262B60234B43C5181637D  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620593305&lang=en&opscode=9663&area=main&pageid=12ab6829-bbb6-4ac5-b2a5-428abd18b7f9&iid=89cb91ea3d7f4cf7ad367d6c3731e1a0&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=691&cpus=4&intersectionObs=1&perf_appInit=362&memory=16&perf_conf=19&perf_ifr=304&perf_loader=309&perf_switch=20&perf_mount=42&perf_template=116&log=1&ts=1016&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620592193&s_id=8d345f9a-2133-4319-b6cb-692df6f18080&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620593303&lang=en&opscode=9663&area=main&pageid=12ab6829-bbb6-4ac5-b2a5-428abd18b7f9&iid=89cb91ea3d7f4cf7ad367d6c3731e1a0&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1015&flush=1&s_ts=1797620592193&s_id=8d345f9a-2133-4319-b6cb-692df6f18080&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620593744&lang=en&opscode=9663&area=clientdom&pageid=12ab6829-bbb6-4ac5-b2a5-428abd18b7f9&iid=89cb91ea3d7f4cf7ad367d6c3731e1a0&reqpid=0044700102947%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1456&flush=1&s_ts=1797620592193&s_id=8d345f9a-2133-4319-b6cb-692df6f18080&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620594659&lang=en&opscode=9663&area=clientdom&pageid=12ab6829-bbb6-4ac5-b2a5-428abd18b7f9&iid=89cb91ea3d7f4cf7ad367d6c3731e1a0&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2371&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620592193&s_id=8d345f9a-2133-4319-b6cb-692df6f18080&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797620592428&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack&url_pathname=%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack&pageId=12ab6829-bbb6-4ac5-b2a5-428abd18b7f9&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=8d345f9a-2133-4319-b6cb-692df6f18080&s_ts=1797620592193&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack&flush=1  (network:image)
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
              - link "Ham & Cheddar with Capri Sun 100% Juice Fruit Punch & Gummy Worms Fun Pack" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700102947-ham-cheddar-with-capri-sun-100-juice-fruit-punch-gummy-worms-fun-pack
                - paragraph [ref=e65]: Ham & Cheddar with Capri Sun 100% Juice Fruit Punch & Gummy Worms Fun Pack
        - generic [ref=e66]:
          - img "Ham & Cheddar with Capri Sun 100% Juice Fruit Punch & Gummy Worms Fun Pack" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Ham & Cheddar with Capri Sun 100% Juice Fruit Punch & Gummy Worms Fun Pack" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 5.0 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "5.0"
                - button "Read 8 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (8)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 8.8 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - generic [ref=e100]:
                - link "Food 4 Less (opens in a new window)" [ref=e101] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDU5MjIwMiIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDI5NDciLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJmN2M2NGQ5Yi1hNmQ3LTQ0NDAtOGU0NS04NmE1YzYyMWE1YzMiLCJzaWQiOiIyMDgxX1dFQiIsInByYyI6IjMuMDAiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDEwMjk0NyIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6My42NiwiYXZnZGlzdCI6MCwibmJyZXMiOjMsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjA4MV9XRUIsMTI4OF9XRUIsMjA5Ml9XRUIiLCJjbGt1cmxhZmYiOjAsImNsa3VybGFmZl9wcmdpZCI6bnVsbCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yMDgxX1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAxMDI5NDdcdTAwMjZwcmM9My4wMFx1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MFx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPUNBXHUwMDI2dWxvY19jaXR5PUNhbHBlbGxhXHUwMDI2dWxvY196aXBjb2RlPTk1NDE4XHUwMDI2dWxvY19sYXQ9MzkuMjNcdTAwMjZ1bG9jX2xuZz0tMTIzLjIwXHUwMDI2dXJsPWFIUjBjSE02THk5M2QzY3VabTl2WkRSc1pYTnpMbU52YlM5d0wyeDFibU5vWVdKc1pYTXRhR0Z0TFdOb1pXUmtZWEl0ZDJsMGFDMWpZWEJ5YVMxemRXNHRNVEF3TFdwMWFXTmxMV1p5ZFdsMExYQjFibU5vTFdkMWJXMTVMWGR2Y20xekxXWjFiaTF3WVdOckxYQmhZMnRoWjJVdk1EQXdORFEzTURBeE1ESTVORDkxZEcxZmMyOTFjbU5sUFd0eVlXWjBLMmhsYVc1NkpuVjBiVjl0WldScGRXMDliV2xyYldGclgzSmxabVZ5Y21Gc0puVjBiVjlqWVcxd1lXbG5iajFNZFc1amFHRmliR1Z6S3kwclFWQkpKblYwYlY5amIyNTBaVzUwUFd4MWJtTm9ZV0pzWlhNJTNkXHUwMDI2dj0xNzk3NjIwNTkyMjAyXHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VabTl2WkRSc1pYTnpMbU52YlM5d0wyeDFibU5vWVdKc1pYTXRhR0Z0TFdOb1pXUmtZWEl0ZDJsMGFDMWpZWEJ5YVMxemRXNHRNVEF3TFdwMWFXTmxMV1p5ZFdsMExYQjFibU5vTFdkMWJXMTVMWGR2Y20xekxXWjFiaTF3WVdOckxYQmhZMnRoWjJVdk1EQXdORFEzTURBeE1ESTVOQSUzZCUzZCIsImxlYWRpZCI6ImQxNzQ5N2VkZGZlZTQ3MTY5MGJlNDg0OWFkM2QwYjIwIiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMjk0Ny1oYW0tY2hlZGRhci13aXRoLWNhcHJpLXN1bi0xMDAtanVpY2UtZnJ1aXQtcHVuY2gtZ3VtbXktd29ybXMtZnVuLXBhY2siLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDI5NDctaGFtLWNoZWRkYXItd2l0aC1jYXByaS1zdW4tMTAwLWp1aWNlLWZydWl0LXB1bmNoLWd1bW15LXdvcm1zLWZ1bi1wYWNrIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTgzNzBjZDJkNDQzZjA3NGI4Zjc3Iiwic19pZCI6IjZiMjU4MzcwY2QyZDQ0M2YwNzRiOGY3NyJ9
                  - generic [ref=e103]:
                    - generic [ref=e104]: Food 4 Less
                    - img [ref=e105]
                - link "Instacart (opens in a new window)" [ref=e107] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDU5MjIwMiIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDI5NDciLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIzZTFkMjBjZi0yMGM0LTQ5MmEtYjg0Yi03ODgxYjVjZTBiZGMiLCJzaWQiOiIxMjg4X1dFQiIsInByYyI6IjQuOTkiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDEwMjk0NyIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6My42NiwiYXZnZGlzdCI6MCwibmJyZXMiOjMsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjA4MV9XRUIsMTI4OF9XRUIsMjA5Ml9XRUIiLCJjbGt1cmxhZmYiOjEsImNsa3VybGFmZl9wcmdpZCI6MTAwOTU4LCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTEyODhfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDEwMjk0N1x1MDAyNnByYz00Ljk5XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0xXHUwMDI2Y2xrdXJsYWZmX3ByZ2lkPTEwMDk1OFx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPUNBXHUwMDI2dWxvY19jaXR5PUNhbHBlbGxhXHUwMDI2dWxvY196aXBjb2RlPTk1NDE4XHUwMDI2dWxvY19sYXQ9MzkuMjNcdTAwMjZ1bG9jX2xuZz0tMTIzLjIwXHUwMDI2dXJsPWFIUjBjSE02THk5cGJuTjBZV05oY25RdWIyeHZhWGxpTG01bGRDODNiVEV3V1djJTJmYzNWaVNXUXhQVFk0WlRVMU9UY3hOakJoTlRJeVl6YzBZMkV3WXpZM01DWnpkV0pKWkRJOWUxTlhUaTFNUlVGRVNVUjlKbk4xWWtsa016MHdNRFEwTnpBd01UQXlPVFEzSm5OMVlrbGtORDE3VTFkT0xVTk1TVVI5Sm5VOWFIUjBjSE1sTTJFbE1tWWxNbVozZDNjdWFXNXpkR0ZqWVhKMExtTnZiU1V5Wm5OMGIzSmxKVEptY0hKdlpIVmpkSE1sTW1ZeU56Z3lOemt4TXclM2QlM2RcdTAwMjZ2PTE3OTc2MjA1OTIyMDJcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdWFXNXpkR0ZqWVhKMExtTnZiUzl6ZEc5eVpTOXdjbTlrZFdOMGN5OHlOemd5TnpreE13JTNkJTNkIiwibGVhZGlkIjoiZDMxZDMzY2YyMTJmNDA5NDhmMjA0YWI5ODZmOGI3YzciLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMTAyOTQ3LWhhbS1jaGVkZGFyLXdpdGgtY2Fwcmktc3VuLTEwMC1qdWljZS1mcnVpdC1wdW5jaC1ndW1teS13b3Jtcy1mdW4tcGFjayIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMjk0Ny1oYW0tY2hlZGRhci13aXRoLWNhcHJpLXN1bi0xMDAtanVpY2UtZnJ1aXQtcHVuY2gtZ3VtbXktd29ybXMtZnVuLXBhY2siLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI1ODM3MGNkMmQ0NDNmMDc0YjhmNzciLCJzX2lkIjoiNmIyNTgzNzBjZDJkNDQzZjA3NGI4Zjc3In0=
                  - generic [ref=e109]:
                    - generic [ref=e110]: Instacart
                    - img [ref=e111]
                - link "Ralphs (opens in a new window)" [ref=e113] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDU5MjIwMiIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDI5NDciLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIwYTU0ODYxOS1hNGRmLTQ4NzYtYmM3YS03MzE0YjAyZmQzNjAiLCJzaWQiOiIyMDkyX1dFQiIsInByYyI6IjMuMDAiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDEwMjk0NyIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6My42NiwiYXZnZGlzdCI6MCwibmJyZXMiOjMsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjA4MV9XRUIsMTI4OF9XRUIsMjA5Ml9XRUIiLCJjbGt1cmxhZmYiOjAsImNsa3VybGFmZl9wcmdpZCI6bnVsbCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yMDkyX1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAxMDI5NDdcdTAwMjZwcmM9My4wMFx1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MFx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPUNBXHUwMDI2dWxvY19jaXR5PUNhbHBlbGxhXHUwMDI2dWxvY196aXBjb2RlPTk1NDE4XHUwMDI2dWxvY19sYXQ9MzkuMjNcdTAwMjZ1bG9jX2xuZz0tMTIzLjIwXHUwMDI2dXJsPWFIUjBjSE02THk5M2QzY3VjbUZzY0doekxtTnZiUzl3TDJ4MWJtTm9ZV0pzWlhNdGFHRnRMV05vWldSa1lYSXRkMmwwYUMxallYQnlhUzF6ZFc0dE1UQXdMV3AxYVdObExXWnlkV2wwTFhCMWJtTm9MV2QxYlcxNUxYZHZjbTF6TFdaMWJpMXdZV05yTFhCaFkydGhaMlV2TURBd05EUTNNREF4TURJNU5EOTFkRzFmYzI5MWNtTmxQV3R5WVdaMEsyaGxhVzU2Sm5WMGJWOXRaV1JwZFcwOWJXbHJiV0ZyWDNKbFptVnljbUZzSm5WMGJWOWpZVzF3WVdsbmJqMU1kVzVqYUdGaWJHVnpLeTByUVZCSkpuVjBiVjlqYjI1MFpXNTBQV3gxYm1Ob1lXSnNaWE0lM2RcdTAwMjZ2PTE3OTc2MjA1OTIyMDJcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdWNtRnNjR2h6TG1OdmJTOXdMMngxYm1Ob1lXSnNaWE10YUdGdExXTm9aV1JrWVhJdGQybDBhQzFqWVhCeWFTMXpkVzR0TVRBd0xXcDFhV05sTFdaeWRXbDBMWEIxYm1Ob0xXZDFiVzE1TFhkdmNtMXpMV1oxYmkxd1lXTnJMWEJoWTJ0aFoyVXZNREF3TkRRM01EQXhNREk1TkElM2QlM2QiLCJsZWFkaWQiOiJiZDBhYWM3M2ZmNDU0ZTIzOTM0OGQxY2ZlNDQxMjg2MCIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDI5NDctaGFtLWNoZWRkYXItd2l0aC1jYXByaS1zdW4tMTAwLWp1aWNlLWZydWl0LXB1bmNoLWd1bW15LXdvcm1zLWZ1bi1wYWNrIiwic191cmwiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMTAyOTQ3LWhhbS1jaGVkZGFyLXdpdGgtY2Fwcmktc3VuLTEwMC1qdWljZS1mcnVpdC1wdW5jaC1ndW1teS13b3Jtcy1mdW4tcGFjayIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU4MzcwY2QyZDQ0M2YwNzRiOGY3NyIsInNfaWQiOiI2YjI1ODM3MGNkMmQ0NDNmMDc0YjhmNzcifQ==
                  - generic [ref=e115]:
                    - generic [ref=e116]: Ralphs
                    - img [ref=e117]
              - button "See All Stores" [ref=e120] [cursor=pointer]:
                - generic [ref=e121]:
                  - generic [ref=e122]: See All Stores
                  - img [ref=e123]
            - separator [ref=e127]
            - generic [ref=e128]:
              - heading "Product Information" [level=3] [ref=e129]
              - generic [ref=e131]:
                - heading "Product Benefits" [level=4] [ref=e132]:
                  - button "Product Benefits" [ref=e133] [cursor=pointer]:
                    - generic [ref=e134]: Product Benefits
                    - img [ref=e136]
                - separator [ref=e139]
                - heading "Description" [level=4] [ref=e140]:
                  - button "Description" [ref=e141] [cursor=pointer]:
                    - generic [ref=e142]: Description
                    - img [ref=e144]
                - separator [ref=e147]
                - heading "Nutritional Facts" [level=4] [ref=e148]:
                  - button "Nutritional Facts" [ref=e149] [cursor=pointer]:
                    - generic [ref=e150]: Nutritional Facts
                    - img [ref=e152]
                - separator [ref=e155]
                - heading "Ingredients" [level=4] [ref=e156]:
                  - button "Ingredients" [ref=e157] [cursor=pointer]:
                    - generic [ref=e158]: Ingredients
                    - img [ref=e160]
                - separator [ref=e163]
                - heading "Allergen Info" [level=4] [ref=e164]:
                  - button "Allergen Info" [ref=e165] [cursor=pointer]:
                    - generic [ref=e166]: Allergen Info
                    - img [ref=e168]
                - separator [ref=e171]
                - heading "How to Use" [level=4] [ref=e172]:
                  - button "How to Use" [ref=e173] [cursor=pointer]:
                    - generic [ref=e174]: How to Use
                    - img [ref=e176]
            - generic:
              - generic:
                - button "Buy Online":
                  - generic:
                    - generic: Buy Online
                    - generic:
                      - img
        - generic [ref=e181]:
          - alert [ref=e182]
          - generic [ref=e183]:
            - heading "Customer Reviews" [level=2] [ref=e185]
            - generic [ref=e186]:
              - button "Bazaarvoice Authentic Reviews" [ref=e189] [cursor=pointer]:
                - img "The trustmark icon that reveals a popup describing BV authenticity" [ref=e190]
              - generic [ref=e191]:
                - generic [ref=e193]:
                  - heading "Rating Snapshot" [level=3] [ref=e194]
                  - generic [ref=e195]:
                    - generic [ref=e196]: Select a row below to filter reviews.
                    - group "Rating Snapshot" [ref=e197]:
                      - button "8 reviews with 5 stars." [ref=e198] [cursor=pointer]:
                        - paragraph [ref=e199]:
                          - text: 5 stars
                          - generic [ref=e200]: stars
                        - generic [ref=e203]:
                          - text: "8"
                          - generic [ref=e204]: 8 reviews with 5 stars.
                      - button "0 reviews with 4 stars." [ref=e205] [cursor=pointer]:
                        - paragraph [ref=e206]:
                          - text: 4 stars
                          - generic [ref=e207]: stars
                        - generic [ref=e209]:
                          - text: "0"
                          - generic [ref=e210]: 0 reviews with 4 stars.
                      - button "0 reviews with 3 stars." [ref=e211] [cursor=pointer]:
                        - paragraph [ref=e212]:
                          - text: 3 stars
                          - generic [ref=e213]: stars
                        - generic [ref=e215]:
                          - text: "0"
                          - generic [ref=e216]: 0 reviews with 3 stars.
                      - button "0 reviews with 2 stars." [ref=e217] [cursor=pointer]:
                        - paragraph [ref=e218]:
                          - text: 2 stars
                          - generic [ref=e219]: stars
                        - generic [ref=e221]:
                          - text: "0"
                          - generic [ref=e222]: 0 reviews with 2 stars.
                      - button "0 reviews with 1 star." [ref=e223] [cursor=pointer]:
                        - paragraph [ref=e224]:
                          - text: 1 star
                          - generic [ref=e225]: stars
                        - generic [ref=e227]:
                          - text: "0"
                          - generic [ref=e228]: 0 reviews with 1 star.
                - region "Overall Rating" [ref=e230]:
                  - heading "Overall Rating" [level=3] [ref=e231]
                  - generic [ref=e233]:
                    - generic [ref=e234]: "5.0"
                    - button "5.0 out of 5 stars. Read 8 reviews for Lunchables Ham & Cheddar with Capri Sun 100% Juice Fruit Punch & Gummy Worms Fun Pack, 2.8 oz & 6 fl oz Package. This action will navigate to reviews." [ref=e235] [cursor=pointer]:
                      - generic [ref=e236]:
                        - generic [ref=e237]:
                          - img [ref=e238]
                          - img [ref=e240]
                          - img [ref=e242]
                          - img [ref=e244]
                          - img [ref=e246]
                        - text: 8 Reviews
            - generic [ref=e249]:
              - heading "Filter Reviews" [level=3] [ref=e250]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e253] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e255]
            - generic [ref=e260]:
              - status [ref=e261]
              - status [ref=e262]: 1 to 5 of 8 Reviews .
              - generic [ref=e263]:
                - generic [ref=e264]: 1 – 5 of 8 Reviews
                - generic [ref=e269]:
                  - generic [ref=e271]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e272] [cursor=pointer]:
                    - generic [ref=e274]: Most Recent
                  - img [ref=e276]
            - region "Reviews" [ref=e281]:
              - region "Effortless Lunch. 1 out of 5 Reviews, Ratings 5 out of 5." [ref=e282]:
                - generic [ref=e287]:
                  - generic [ref=e288]:
                    - img "5 out of 5 stars." [ref=e289]:
                      - generic [ref=e290]:
                        - img [ref=e291]
                        - img [ref=e293]
                        - img [ref=e295]
                        - img [ref=e297]
                        - img [ref=e299]
                      - generic [ref=e301]: 5 out of 5 stars.
                    - generic [ref=e302]:
                      - heading "Effortless Lunch" [level=3] [ref=e303]
                      - generic [ref=e305]:
                        - generic [ref=e307]:
                          - button "See DevinK profile." [disabled]: DevinK
                        - generic [ref=e309]: 2 months ago
                  - generic [ref=e312]: Perfect portion for a quick lunch! These lunchables are a lifesaver when my kiddos need something to grab from the fridge on the way to school. The drink and sweet treat are the perfect additions to make this the complete package!
              - region "A quick convenient lunch!. 2 out of 5 Reviews, Ratings 5 out of 5." [ref=e313]:
                - generic [ref=e318]:
                  - generic [ref=e319]:
                    - img "5 out of 5 stars." [ref=e320]:
                      - generic [ref=e321]:
                        - img [ref=e322]
                        - img [ref=e324]
                        - img [ref=e326]
                        - img [ref=e328]
                        - img [ref=e330]
                      - generic [ref=e332]: 5 out of 5 stars.
                    - generic [ref=e333]:
                      - heading "A quick convenient lunch!" [level=3] [ref=e334]
                      - generic [ref=e336]:
                        - generic [ref=e338]:
                          - button "See HopeF profile." [disabled]: HopeF
                        - generic [ref=e340]: 2 months ago
                  - generic [ref=e343]: My kids love this Lunchables! Its super comvient for busy days school lunches or when your just need somethimg quick and on the go. Everything is already portioned and easy flr the kids to lut together themselves. The ham and cheese taste good and the capri sun is a nice touch. I also think its a good value for a quick ready to go lunch.
              - region "Convenient and Tasty!. 3 out of 5 Reviews, Ratings 5 out of 5." [ref=e344]:
                - generic [ref=e349]:
                  - generic [ref=e350]:
                    - img "5 out of 5 stars." [ref=e351]:
                      - generic [ref=e352]:
                        - img [ref=e353]
                        - img [ref=e355]
                        - img [ref=e357]
                        - img [ref=e359]
                        - img [ref=e361]
                      - generic [ref=e363]: 5 out of 5 stars.
                    - generic [ref=e364]:
                      - heading "Convenient and Tasty!" [level=3] [ref=e365]
                      - generic [ref=e367]:
                        - generic [ref=e369]:
                          - button "See camdenB profile." [disabled]: camdenB
                        - generic [ref=e371]: 3 months ago
                  - generic [ref=e374]: Delicious taste & super convenient! Love how easy it is to take on the go! Wish there was a little bit more value for the money but I defintely love the product. Good ingredients & easy to supplement as a lunch or big snack.
              - region "Quick and Easy. 4 out of 5 Reviews, Ratings 5 out of 5." [ref=e375]:
                - generic [ref=e380]:
                  - generic [ref=e381]:
                    - img "5 out of 5 stars." [ref=e382]:
                      - generic [ref=e383]:
                        - img [ref=e384]
                        - img [ref=e386]
                        - img [ref=e388]
                        - img [ref=e390]
                        - img [ref=e392]
                      - generic [ref=e394]: 5 out of 5 stars.
                    - generic [ref=e395]:
                      - heading "Quick and Easy" [level=3] [ref=e396]
                      - generic [ref=e398]:
                        - generic [ref=e400]:
                          - button "See Desiree'G profile." [disabled]: Desiree'G
                        - generic [ref=e402]: 5 months ago
                  - generic [ref=e405]: I get these for the convenience when we have busy schedules. It’s a lifesaver! Grab and Go, nothing to bring home when they clean up. Protein, drink, dessert. Throw an Apple or banana in and I’m happy with the nutrition intake for a sport when we are running late.
              - region "Tastes great. 5 out of 5 Reviews, Ratings 5 out of 5." [ref=e406]:
                - generic [ref=e411]:
                  - generic [ref=e412]:
                    - img "5 out of 5 stars." [ref=e413]:
                      - generic [ref=e414]:
                        - img [ref=e415]
                        - img [ref=e417]
                        - img [ref=e419]
                        - img [ref=e421]
                        - img [ref=e423]
                      - generic [ref=e425]: 5 out of 5 stars.
                    - generic [ref=e426]:
                      - heading "Tastes great" [level=3] [ref=e427]
                      - generic [ref=e429]:
                        - generic [ref=e431]:
                          - button "See BeverlyB profile." [disabled]: BeverlyB
                        - generic [ref=e433]: 8 months ago
                  - generic [ref=e436]: Our kids and grandkids love these easy for even the little ones to assemble. Always fresh good ingredients and the juice is a great bonus they like it. The ham tastes good not too salty .
            - generic [ref=e437]:
              - status [ref=e438]
              - status [ref=e439]
              - generic [ref=e440]:
                - generic [ref=e441]: 1 – 5 of 8 Reviews
                - button "Previous Reviews" [disabled] [ref=e442]:
                  - generic [ref=e443]: Previous Reviews
                  - img [ref=e445]
                - button "Next Reviews" [ref=e451] [cursor=pointer]:
                  - generic [ref=e452]: Next Reviews
                  - img [ref=e454]
        - paragraph [ref=e460]:
          - time [ref=e461]: Updated September 08, 2026
    - contentinfo [ref=e462]:
      - generic [ref=e463]:
        - generic [ref=e464]:
          - generic [ref=e465]:
            - heading "Lunchables" [level=2] [ref=e466]
            - list [ref=e467]:
              - listitem [ref=e468]:
                - link "Home" [ref=e470] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e471]: Home
              - listitem [ref=e472]:
                - link "Kids Site" [ref=e474] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e475]: Kids Site
              - listitem [ref=e476]:
                - link "Parents Site" [ref=e478] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e479]: Parents Site
              - listitem [ref=e480]:
                - link "Contact Us (opens in a new window)" [ref=e482] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e483]: Contact Us
                  - img [ref=e484]
              - listitem [ref=e486]:
                - link "FAQ" [ref=e488] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e489]: FAQ
              - listitem [ref=e490]:
                - link "Product Locator (opens in a new window)" [ref=e492] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e493]: Product Locator
                  - img [ref=e494]
              - listitem [ref=e496]:
                - link "Join TasteVIP (opens in a new window)" [ref=e498] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e499]: Join TasteVIP
                  - img [ref=e500]
          - generic [ref=e502]:
            - heading "Our Products" [level=2] [ref=e503]
            - list [ref=e504]:
              - listitem [ref=e505]:
                - link "Products Hub" [ref=e507] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e508]: Products Hub
              - listitem [ref=e509]:
                - link "Dunkables" [ref=e511] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e512]: Dunkables
              - listitem [ref=e513]:
                - link "Grilled Cheesies" [ref=e515] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e516]: Grilled Cheesies
          - generic [ref=e517]:
            - heading "Our Company" [level=2] [ref=e518]
            - list [ref=e519]:
              - listitem [ref=e520]:
                - link "Corporate (opens in a new window)" [ref=e522] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e523]: Corporate
                  - img [ref=e524]
        - generic [ref=e527]:
          - heading "Follow Us" [level=2] [ref=e529]
          - list [ref=e530]:
            - listitem [ref=e531]:
              - link "TikTok (opens in a new window)" [ref=e532] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e533]
            - listitem [ref=e535]:
              - link "Instagram (opens in a new window)" [ref=e536] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e537]
            - listitem [ref=e541]:
              - link "Youtube (opens in a new window)" [ref=e542] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e543]
      - separator [ref=e546]
      - generic [ref=e547]:
        - paragraph [ref=e548]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e549]:
          - link "Terms and Conditions (opens in a new window)" [ref=e551] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e552]: Terms and Conditions
            - img [ref=e553]
          - link "Privacy Notice (opens in a new window)" [ref=e557] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e558]: Privacy Notice
            - img [ref=e559]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e563] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e564]: Do Not Sell or Share my Personal Information
            - img [ref=e565]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e569] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e570]: Limit the Use of My Sensitive Personal Information
            - img [ref=e571]
  - alert [ref=e573]
  - generic [ref=e574] [cursor=pointer]:
    - button "Cookies Settings" [ref=e576]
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