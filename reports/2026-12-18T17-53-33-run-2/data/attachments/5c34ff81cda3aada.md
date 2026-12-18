# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700103050-ham-cheddar-with-vanilla-creme-cookies
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616339654&lang=en&opscode=9663&area=main&pageid=01d86e4e-9c3e-4009-b128-9ce5573c7498&iid=bf8f545b0dd040ee90625346bc27401e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=299&flush=1&s_ts=1797616338988&s_id=7cc8fd9a-d403-4ac5-b50a-e25df119d88f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616341179&lang=en&opscode=9663&area=clientdom&pageid=01d86e4e-9c3e-4009-b128-9ce5573c7498&iid=bf8f545b0dd040ee90625346bc27401e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=1824&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616338988&s_id=7cc8fd9a-d403-4ac5-b50a-e25df119d88f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616341334&lang=en&opscode=9663&area=clientdom&pageid=01d86e4e-9c3e-4009-b128-9ce5573c7498&iid=bf8f545b0dd040ee90625346bc27401e&reqpid=0044700103050%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1979&flush=1&s_ts=1797616338988&s_id=7cc8fd9a-d403-4ac5-b50a-e25df119d88f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=CBA2B162C4FD41E5B8C941161501EE0F&RedC=c.clarity.ms&MXFR=05BC5B606D7E60C11C354353697E6E46  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=CBA2B162C4FD41E5B8C941161501EE0F&MUID=022A3E2F4E7C624B3D4B261C4F9063A2  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616341334&lang=en&opscode=9663&area=clientdom&pageid=01d86e4e-9c3e-4009-b128-9ce5573c7498&iid=bf8f545b0dd040ee90625346bc27401e&reqpid=0044700103050%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1979&flush=1&s_ts=1797616338988&s_id=7cc8fd9a-d403-4ac5-b50a-e25df119d88f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616341179&lang=en&opscode=9663&area=clientdom&pageid=01d86e4e-9c3e-4009-b128-9ce5573c7498&iid=bf8f545b0dd040ee90625346bc27401e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=1824&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616338988&s_id=7cc8fd9a-d403-4ac5-b50a-e25df119d88f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616339656&lang=en&opscode=9663&area=main&pageid=01d86e4e-9c3e-4009-b128-9ce5573c7498&iid=bf8f545b0dd040ee90625346bc27401e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=223&cpus=4&intersectionObs=1&perf_appInit=146&memory=16&perf_conf=5&perf_ifr=66&perf_loader=68&perf_switch=9&perf_mount=41&perf_template=58&log=1&ts=301&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616338988&s_id=7cc8fd9a-d403-4ac5-b50a-e25df119d88f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616339654&lang=en&opscode=9663&area=main&pageid=01d86e4e-9c3e-4009-b128-9ce5573c7498&iid=bf8f545b0dd040ee90625346bc27401e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=299&flush=1&s_ts=1797616338988&s_id=7cc8fd9a-d403-4ac5-b50a-e25df119d88f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797616339147&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies&url_pathname=%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies&pageId=01d86e4e-9c3e-4009-b128-9ce5573c7498&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=7cc8fd9a-d403-4ac5-b50a-e25df119d88f&s_ts=1797616338988&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103050-ham-cheddar-with-vanilla-creme-cookies&flush=1  (network:image)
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
              - link "Ham & Cheddar with Vanilla Creme Cookies" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700103050-ham-cheddar-with-vanilla-creme-cookies
                - paragraph [ref=e65]: Ham & Cheddar with Vanilla Creme Cookies
        - generic [ref=e66]:
          - img "Ham & Cheddar with Vanilla Creme Cookies" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Ham & Cheddar with Vanilla Creme Cookies" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.6 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.6"
                - button "Read 373 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (373)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 17.5 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - generic [ref=e100]:
                - link "Walmart (opens in a new window)" [ref=e101] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjMzOTc2OCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDMwNTAiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI5ZDM5NDZmOS00NWI2LTQxNDItOTJlMC0xZjU2OTEyYTY3MGMiLCJzaWQiOiIyNDVfV0VCIiwicHJjIjoiOC40NyIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTAzMDUwIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjo5LjksImF2Z2Rpc3QiOjEwLjE5LCJuYnJlcyI6MzMsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMTUzXzE3NDA5MzIsMjA4MV9XRUIsMjY2X1dFQiwxMjg4X1dFQiw4NDlfV0VCLDIwODdfV0VCLDIyMjFfMDY1NDM3YzktOGQ5My01ZmE4LThhZmItZjBhYzNmOGYzMDVkLDI0NV9XRUIsMjA4N181MzEwMDUwMywyMDg3XzUzMTAwNTA4LDI1N18xODg5LDIwODdfNTMxMDA1MTIsMjA4N181MzEwMDUzNCwyMDg3XzUzMTAwNTI3LDIwODdfNTMxMDA1MTYsMjA4N181MzEwMDUyMCwyMDg3XzUzMTAwNTM4LDIwODdfNTMxMDA1MzksMjA4N181MzEwMDUwNCwyMDgxX3p6dy0yMjJANXB3LTY3ai05NHYsMjA4N181MzEwMDUxNSwyMDgxXzIyMy0yMjJANXB3LTY3ci1uZHYsMjA4N181MzEwMDUyMiwyMDgxX3p6dy0yMjJANXB3LTZkOC1rcHYsMjA4N181MzEwMDUwNywyMDg3XzUzMTAwNTMxLDIwODFfMjIzLTIyMkA1cHctNmQ5LXRkOSwyMDg3XzUzMTAwNTEwLDIwODFfenp3LTIyM0A1cHctNnB5LXQ1ZiwyMDg3XzUzMTAwNTMwLDIwODdfNTMxMDA1MjUsMjA4N181MzEwMDUyOCIsImNsa3VybGFmZiI6MSwiY2xrdXJsYWZmX3ByZ2lkIjo3MDM4OCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yNDVfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDEwMzA1MFx1MDAyNnByYz04LjQ3XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0xXHUwMDI2Y2xrdXJsYWZmX3ByZ2lkPTcwMzg4XHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249SUxcdTAwMjZ1bG9jX2NpdHk9Q2hpY2Fnb1x1MDAyNnVsb2NfemlwY29kZT02MDYwMlx1MDAyNnVsb2NfbGF0PTQxLjg4XHUwMDI2dWxvY19sbmc9LTg3LjYzXHUwMDI2dXJsPWFIUjBjSE02THk5bmIzUnZMbmRoYkcxaGNuUXVZMjl0TDJNdk16a3lPRFEwTHpVMk5UY3dOaTg1TXpnelAzWmxhRDFoWm1ZbWMyOTFjbU5sYVdROWFXMXdYekF3TURBeE1URXhNakl5TWpNek16TTBOQ1p6ZFdKSlpERTlOamhsTlRVNU56RTJNR0UxTWpKak56UmpZVEJqTmpjd0puTjFZa2xrTWoxN1UxZE9MVXhGUVVSSlJIMG1jM1ZpU1dRelBUQXdORFEzTURBeE1ETXdOVEFtYzNWaVNXUTBQWHRUVjA0dFEweEpSSDBtZFQxb2RIUndjeVV6WVNVeVppVXlabmQzZHk1M1lXeHRZWEowTG1OdmJTVXlabWx3SlRKbVRIVnVZMmhoWW14bGN5MUlZVzB0UTJobFpHUmhjaTEzYVhSb0xWWmhibWxzYkdFdFEzSmxiV1V0UTI5dmEybGxjeTAxTFVOdmRXNTBMVkJoWTJzdE15MDFMVzk2TFZSeVlYbHpKVEptTVRFMU9Ua3dORGN4TlNVelptWnBiSFJsY25NbE0yUWxOV0lsTjJJbE1qSnBiblJsYm5RbE1qSWxNMkVsTWpKeVpYUmhhV3hsY2lVeU1pVXlZeVV5TW5aaGJIVmxjeVV5TWlVellTVTFZaVV5TWxkaGJHMWhjblFsTWpJbE5XUWxOMlFsTldRJTNkXHUwMDI2dj0xNzk3NjE2MzM5NzY3XHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VkMkZzYldGeWRDNWpiMjB2YVhBdlRIVnVZMmhoWW14bGN5MUlZVzB0UTJobFpHUmhjaTEzYVhSb0xWWmhibWxzYkdFdFEzSmxiV1V0UTI5dmEybGxjeTAxTFVOdmRXNTBMVkJoWTJzdE15MDFMVzk2TFZSeVlYbHpMekV4TlRrNU1EUTNNVFUlMmZabWxzZEdWeWN6MWJleUpwYm5SbGJuUWlPaUp5WlhSaGFXeGxjaUlzSW5aaGJIVmxjeUk2V3lKWFlXeHRZWEowSWwxOVhRJTNkJTNkIiwibGVhZGlkIjoiZDQ1NTM5NjVlNTA0NGEyOTk0NmZjNDNjNWFlNzQwMmQiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMTAzMDUwLWhhbS1jaGVkZGFyLXdpdGgtdmFuaWxsYS1jcmVtZS1jb29raWVzIiwic191cmwiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMTAzMDUwLWhhbS1jaGVkZGFyLXdpdGgtdmFuaWxsYS1jcmVtZS1jb29raWVzIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTcyZDM1ZTQ2MDdjNzlkNGEwNzhkIiwic19pZCI6IjZiMjU3MmQzNWU0NjA3Yzc5ZDRhMDc4ZCJ9
                  - generic [ref=e103]:
                    - generic [ref=e104]: Walmart
                    - img [ref=e105]
                - link "Amazon (opens in a new window)" [ref=e107] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjMzOTc2NyIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDMwNTAiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI5Y2NiNTY1Ni0yYTJjLTRiOWItYjUxMy1kODdlOTllYmE1NzQiLCJzaWQiOiIyNjVfV0VCIiwicHJjIjoiOC40NyIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTAzMDUwIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjo5LjksImF2Z2Rpc3QiOjEwLjE5LCJuYnJlcyI6MzMsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMTUzXzE3NDA5MzIsMjA4MV9XRUIsMjY2X1dFQiwxMjg4X1dFQiw4NDlfV0VCLDIwODdfV0VCLDIyMjFfMDY1NDM3YzktOGQ5My01ZmE4LThhZmItZjBhYzNmOGYzMDVkLDI0NV9XRUIsMjA4N181MzEwMDUwMywyMDg3XzUzMTAwNTA4LDI1N18xODg5LDIwODdfNTMxMDA1MTIsMjA4N181MzEwMDUzNCwyMDg3XzUzMTAwNTI3LDIwODdfNTMxMDA1MTYsMjA4N181MzEwMDUyMCwyMDg3XzUzMTAwNTM4LDIwODdfNTMxMDA1MzksMjA4N181MzEwMDUwNCwyMDgxX3p6dy0yMjJANXB3LTY3ai05NHYsMjA4N181MzEwMDUxNSwyMDgxXzIyMy0yMjJANXB3LTY3ci1uZHYsMjA4N181MzEwMDUyMiwyMDgxX3p6dy0yMjJANXB3LTZkOC1rcHYsMjA4N181MzEwMDUwNywyMDg3XzUzMTAwNTMxLDIwODFfMjIzLTIyMkA1cHctNmQ5LXRkOSwyMDg3XzUzMTAwNTEwLDIwODFfenp3LTIyM0A1cHctNnB5LXQ1ZiwyMDg3XzUzMTAwNTMwLDIwODdfNTMxMDA1MjUsMjA4N181MzEwMDUyOCIsImNsa3VybGFmZiI6MSwiY2xrdXJsYWZmX3ByZ2lkIjoxMjMsImNsa3VybHQiOjMsInVybCI6Imh0dHBzOi8vd3RiLWFwaS1odWIuc3dhdmVuLmNvbS93dGIvdjMvb3V0Ym91bmRfY2xpY2s/d3RiaWQ9NjhlNTU5NzE2MGE1MjJjNzRjYTBjNjcwXHUwMDI2bW9kdWxlPXd0Ylx1MDAyNnRvdWNocG9pbnQ9QVBJXHUwMDI2bGFuZz1cdTAwMjZzaWQ9MjY1X1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAxMDMwNTBcdTAwMjZwcmM9OC40N1x1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MVx1MDAyNmNsa3VybGFmZl9wcmdpZD0xMjNcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1JTFx1MDAyNnVsb2NfY2l0eT1DaGljYWdvXHUwMDI2dWxvY196aXBjb2RlPTYwNjAyXHUwMDI2dWxvY19sYXQ9NDEuODhcdTAwMjZ1bG9jX2xuZz0tODcuNjNcdTAwMjZ1cmw9YUhSMGNITTZMeTkzZDNjdVlXMWhlbTl1TG1OdmJTOWtjQzlDTUVKR1FrMVNORXBRUDNSaFp6MG1kR2c5TVdkd0ptMDlRVlJXVUVSTFNVdFlNRVJGVWclM2QlM2RcdTAwMjZ2PTE3OTc2MTYzMzk3NjdcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdVlXMWhlbTl1TG1OdmJTOWtjQzlDTUVKR1FrMVNORXBRUDNSb1BURm5jQ1p0UFVGVVZsQkVTMGxMV0RCRVJWSSUzZCIsImxlYWRpZCI6IjAxZmFhNzhlMWE1ZTQ0NjhhODE3NDBlNTk3MzdmNTRhIiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMzA1MC1oYW0tY2hlZGRhci13aXRoLXZhbmlsbGEtY3JlbWUtY29va2llcyIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMzA1MC1oYW0tY2hlZGRhci13aXRoLXZhbmlsbGEtY3JlbWUtY29va2llcyIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU3MmQzNWU0NjA3Yzc5ZDRhMDc4ZCIsInNfaWQiOiI2YjI1NzJkMzVlNDYwN2M3OWQ0YTA3OGQifQ==
                  - generic [ref=e109]:
                    - generic [ref=e110]: Amazon
                    - img [ref=e111]
                - link "Kroger (opens in a new window)" [ref=e113] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjMzOTc2OCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDMwNTAiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIzNTNkZWIwMy1iMzAyLTQ0MjMtYmFiYy03NWJhNTIwMDYxM2IiLCJzaWQiOiI4NDlfV0VCIiwicHJjIjoiOS40OSIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTAzMDUwIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjo5LjksImF2Z2Rpc3QiOjEwLjE5LCJuYnJlcyI6MzMsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMTUzXzE3NDA5MzIsMjA4MV9XRUIsMjY2X1dFQiwxMjg4X1dFQiw4NDlfV0VCLDIwODdfV0VCLDIyMjFfMDY1NDM3YzktOGQ5My01ZmE4LThhZmItZjBhYzNmOGYzMDVkLDI0NV9XRUIsMjA4N181MzEwMDUwMywyMDg3XzUzMTAwNTA4LDI1N18xODg5LDIwODdfNTMxMDA1MTIsMjA4N181MzEwMDUzNCwyMDg3XzUzMTAwNTI3LDIwODdfNTMxMDA1MTYsMjA4N181MzEwMDUyMCwyMDg3XzUzMTAwNTM4LDIwODdfNTMxMDA1MzksMjA4N181MzEwMDUwNCwyMDgxX3p6dy0yMjJANXB3LTY3ai05NHYsMjA4N181MzEwMDUxNSwyMDgxXzIyMy0yMjJANXB3LTY3ci1uZHYsMjA4N181MzEwMDUyMiwyMDgxX3p6dy0yMjJANXB3LTZkOC1rcHYsMjA4N181MzEwMDUwNywyMDg3XzUzMTAwNTMxLDIwODFfMjIzLTIyMkA1cHctNmQ5LXRkOSwyMDg3XzUzMTAwNTEwLDIwODFfenp3LTIyM0A1cHctNnB5LXQ1ZiwyMDg3XzUzMTAwNTMwLDIwODdfNTMxMDA1MjUsMjA4N181MzEwMDUyOCIsImNsa3VybGFmZiI6MSwiY2xrdXJsYWZmX3ByZ2lkIjo3MTU4MTg2MSwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD04NDlfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDEwMzA1MFx1MDAyNnByYz05LjQ5XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0xXHUwMDI2Y2xrdXJsYWZmX3ByZ2lkPTcxNTgxODYxXHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249SUxcdTAwMjZ1bG9jX2NpdHk9Q2hpY2Fnb1x1MDAyNnVsb2NfemlwY29kZT02MDYwMlx1MDAyNnVsb2NfbGF0PTQxLjg4XHUwMDI2dWxvY19sbmc9LTg3LjYzXHUwMDI2dXJsPWFIUjBjSE02THk5bmJ5NXphMmx0Y21WemIzVnlZMlZ6TG1OdmJUOXBaRDA0T0RBeE0xZ3hOVFF3T1RnMEpuaHpQVEVtZFhKc1BXaDBkSEJ6SlROaEpUSm1KVEptZDNkM0xtdHliMmRsY2k1amIyMGxNbVp3SlRKbWJIVnVZMmhoWW14bGN5MW9ZVzB0WVc1a0xXTm9aV1JrWVhJdFkzSmhZMnRsY2kxemRHRmphMlZ5Y3kxM2FYUm9MV052YjJ0cFpYTXRabTl5TFhOamFHOXZiQzFzZFc1amFDMXZjaTFsWVhONUxYTnVZV05yTFhSeVlYbHpKVEptTURBd05EUTNNREF4TURNd05TWjRZM1Z6ZEQxN1UxZE9MVU5NU1VSOVx1MDAyNnY9MTc5NzYxNjMzOTc2N1x1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1YTNKdloyVnlMbU52YlM5d0wyeDFibU5vWVdKc1pYTXRhR0Z0TFdGdVpDMWphR1ZrWkdGeUxXTnlZV05yWlhJdGMzUmhZMnRsY25NdGQybDBhQzFqYjI5cmFXVnpMV1p2Y2kxelkyaHZiMnd0YkhWdVkyZ3RiM0l0WldGemVTMXpibUZqYXkxMGNtRjVjeTh3TURBME5EY3dNREV3TXpBMSIsImxlYWRpZCI6IjY3MGM3MTEwZjcyMzRjNzQ5MDFhMDU4MDMwNWI0ZDM4IiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMzA1MC1oYW0tY2hlZGRhci13aXRoLXZhbmlsbGEtY3JlbWUtY29va2llcyIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMzA1MC1oYW0tY2hlZGRhci13aXRoLXZhbmlsbGEtY3JlbWUtY29va2llcyIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU3MmQzNWU0NjA3Yzc5ZDRhMDc4ZCIsInNfaWQiOiI2YjI1NzJkMzVlNDYwN2M3OWQ0YTA3OGQifQ==
                  - generic [ref=e115]:
                    - generic [ref=e116]: Kroger
                    - img [ref=e117]
                - link "DoorDash (opens in a new window)" [ref=e119] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjMzOTc2NyIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDMwNTAiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJkNzBkZTI3NS1kZGY4LTQyOTMtOTNjNC0yNWYyMmQxNGU1NjMiLCJzaWQiOiIyMTUzXzE3NDA5MzIiLCJwcmMiOiIxMS41OSIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTAzMDUwIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjo5LjksImF2Z2Rpc3QiOjEwLjE5LCJuYnJlcyI6MzMsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMTUzXzE3NDA5MzIsMjA4MV9XRUIsMjY2X1dFQiwxMjg4X1dFQiw4NDlfV0VCLDIwODdfV0VCLDIyMjFfMDY1NDM3YzktOGQ5My01ZmE4LThhZmItZjBhYzNmOGYzMDVkLDI0NV9XRUIsMjA4N181MzEwMDUwMywyMDg3XzUzMTAwNTA4LDI1N18xODg5LDIwODdfNTMxMDA1MTIsMjA4N181MzEwMDUzNCwyMDg3XzUzMTAwNTI3LDIwODdfNTMxMDA1MTYsMjA4N181MzEwMDUyMCwyMDg3XzUzMTAwNTM4LDIwODdfNTMxMDA1MzksMjA4N181MzEwMDUwNCwyMDgxX3p6dy0yMjJANXB3LTY3ai05NHYsMjA4N181MzEwMDUxNSwyMDgxXzIyMy0yMjJANXB3LTY3ci1uZHYsMjA4N181MzEwMDUyMiwyMDgxX3p6dy0yMjJANXB3LTZkOC1rcHYsMjA4N181MzEwMDUwNywyMDg3XzUzMTAwNTMxLDIwODFfMjIzLTIyMkA1cHctNmQ5LXRkOSwyMDg3XzUzMTAwNTEwLDIwODFfenp3LTIyM0A1cHctNnB5LXQ1ZiwyMDg3XzUzMTAwNTMwLDIwODdfNTMxMDA1MjUsMjA4N181MzEwMDUyOCIsImNsa3VybGFmZiI6MSwiY2xrdXJsYWZmX3ByZ2lkIjo3MTU3MjU1MywiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yMTUzXzE3NDA5MzJcdTAwMjZhdnBpZD0wMDQ0NzAwMTAzMDUwXHUwMDI2cHJjPTExLjU5XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0xXHUwMDI2Y2xrdXJsYWZmX3ByZ2lkPTcxNTcyNTUzXHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249SUxcdTAwMjZ1bG9jX2NpdHk9Q2hpY2Fnb1x1MDAyNnVsb2NfemlwY29kZT02MDYwMlx1MDAyNnVsb2NfbGF0PTQxLjg4XHUwMDI2dWxvY19sbmc9LTg3LjYzXHUwMDI2dXJsPWFIUjBjSE02THk5M2QzY3VaRzl2Y21SaGMyZ3VZMjl0TDNCeWIyUjFZM1F2T0RnMk16QXlOelklMmZiVzFqYkdsa1BYdFRWMDR0UTB4SlJIMThOamhsTlRVNU56RTJNR0UxTWpKak56UmpZVEJqTmpjd0ptSjFjMmx1WlhOelgybGtQVGd3TWpJNU9TWnRjMTlwWkQwNE9EWXpNREkzTmlaMWRHMWZjMjkxY21ObFBVZHZiMmRzWlNaMWRHMWZiV1ZrYVhWdFBWQk1RU1oxZEcxZlkyRnRjR0ZwWjI0OWIzSm5ZVzVwWTE5d2NtOWtkV04wWDJ4cGMzUnBibWNtWkdSZmMybGpQWFZ5Y0dOZk5URmpNbUV6TWpjdFlUSTBZaTAwT0dGbExUazFNemt0TlRReVptSTRNbUZoWXpWaEpuVjBiVjl6YjNWeVkyVTlUV2xyVFdGckpuVjBiVjl0WldScGRXMDlUV2xyVFdGckpuVjBiVjlqWVcxd1lXbG5iajFEV0Y5VlUxOVFRVjlKUzE5SlMxOU9WbFJmUTFWVFdGaFlYMTlEVWxOVFExUmZLMDFwYTAxaGExOUdaV1ZrXHUwMDI2dj0xNzk3NjE2MzM5NzY3XHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VaRzl2Y21SaGMyZ3VZMjl0TDNCeWIyUjFZM1F2T0RnMk16QXlOelklMmZZblZ6YVc1bGMzTmZhV1E5T0RBeU1qazVKbTF6WDJsa1BUZzROak13TWpjMkpuVjBiVjl6YjNWeVkyVTlSMjl2WjJ4bEpuVjBiVjl0WldScGRXMDlVRXhCSm5WMGJWOWpZVzF3WVdsbmJqMXZjbWRoYm1salgzQnliMlIxWTNSZmJHbHpkR2x1Wnlaa1pGOXphV005ZFhKd1kxODFNV015WVRNeU55MWhNalJpTFRRNFlXVXRPVFV6T1MwMU5ESm1Zamd5WVdGak5XRW1kWFJ0WDNOdmRYSmpaVDFOYVd0TllXc21kWFJ0WDIxbFpHbDFiVDFOYVd0TllXc21kWFJ0WDJOaGJYQmhhV2R1UFVOWVgxVlRYMUJCWDBsTFgwbExYMDVXVkY5RFZWTllXRmhmWDBOU1UxTkRWRjhyVFdsclRXRnJYMFpsWldRJTNkIiwibGVhZGlkIjoiMjBhM2YzN2YwZDBlNDEyOGFjMmU3OTUwNDRiNGViNTUiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMTAzMDUwLWhhbS1jaGVkZGFyLXdpdGgtdmFuaWxsYS1jcmVtZS1jb29raWVzIiwic191cmwiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMTAzMDUwLWhhbS1jaGVkZGFyLXdpdGgtdmFuaWxsYS1jcmVtZS1jb29raWVzIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTcyZDM1ZTQ2MDdjNzlkNGEwNzhkIiwic19pZCI6IjZiMjU3MmQzNWU0NjA3Yzc5ZDRhMDc4ZCJ9
                  - generic [ref=e121]:
                    - generic [ref=e122]: DoorDash
                    - img [ref=e123]
              - button "See All Stores" [ref=e126] [cursor=pointer]:
                - generic [ref=e127]:
                  - generic [ref=e128]: See All Stores
                  - img [ref=e129]
            - separator [ref=e133]
            - generic [ref=e134]:
              - heading "Product Information" [level=3] [ref=e135]
              - generic [ref=e137]:
                - heading "Product Benefits" [level=4] [ref=e138]:
                  - button "Product Benefits" [ref=e139] [cursor=pointer]:
                    - generic [ref=e140]: Product Benefits
                    - img [ref=e142]
                - separator [ref=e145]
                - heading "Description" [level=4] [ref=e146]:
                  - button "Description" [ref=e147] [cursor=pointer]:
                    - generic [ref=e148]: Description
                    - img [ref=e150]
                - separator [ref=e153]
                - heading "Nutritional Facts" [level=4] [ref=e154]:
                  - button "Nutritional Facts" [ref=e155] [cursor=pointer]:
                    - generic [ref=e156]: Nutritional Facts
                    - img [ref=e158]
                - separator [ref=e161]
                - heading "Ingredients" [level=4] [ref=e162]:
                  - button "Ingredients" [ref=e163] [cursor=pointer]:
                    - generic [ref=e164]: Ingredients
                    - img [ref=e166]
                - separator [ref=e169]
                - heading "Allergen Info" [level=4] [ref=e170]:
                  - button "Allergen Info" [ref=e171] [cursor=pointer]:
                    - generic [ref=e172]: Allergen Info
                    - img [ref=e174]
                - separator [ref=e177]
                - heading "How to Use" [level=4] [ref=e178]:
                  - button "How to Use" [ref=e179] [cursor=pointer]:
                    - generic [ref=e180]: How to Use
                    - img [ref=e182]
            - generic:
              - generic:
                - button "Buy Online":
                  - generic:
                    - generic: Buy Online
                    - generic:
                      - img
        - generic [ref=e187]:
          - alert [ref=e188]
          - generic [ref=e189]:
            - heading "Customer Reviews" [level=2] [ref=e191]
            - generic [ref=e192]:
              - button "Bazaarvoice Authentic Reviews" [ref=e195] [cursor=pointer]:
                - img "The trustmark icon that reveals a popup describing BV authenticity" [ref=e196]
              - generic [ref=e197]:
                - generic [ref=e199]:
                  - heading "Rating Snapshot" [level=3] [ref=e200]
                  - generic [ref=e201]:
                    - generic [ref=e202]: Select a row below to filter reviews.
                    - group "Rating Snapshot" [ref=e203]:
                      - button "283 reviews with 5 stars." [ref=e204] [cursor=pointer]:
                        - paragraph [ref=e205]:
                          - text: 5 stars
                          - generic [ref=e206]: stars
                        - generic [ref=e209]:
                          - text: "283"
                          - generic [ref=e210]: 283 reviews with 5 stars.
                      - button "59 reviews with 4 stars." [ref=e211] [cursor=pointer]:
                        - paragraph [ref=e212]:
                          - text: 4 stars
                          - generic [ref=e213]: stars
                        - generic [ref=e216]:
                          - text: "59"
                          - generic [ref=e217]: 59 reviews with 4 stars.
                      - button "23 reviews with 3 stars." [ref=e218] [cursor=pointer]:
                        - paragraph [ref=e219]:
                          - text: 3 stars
                          - generic [ref=e220]: stars
                        - generic [ref=e223]:
                          - text: "23"
                          - generic [ref=e224]: 23 reviews with 3 stars.
                      - button "5 reviews with 2 stars." [ref=e225] [cursor=pointer]:
                        - paragraph [ref=e226]:
                          - text: 2 stars
                          - generic [ref=e227]: stars
                        - generic [ref=e230]:
                          - text: "5"
                          - generic [ref=e231]: 5 reviews with 2 stars.
                      - button "3 reviews with 1 star." [ref=e232] [cursor=pointer]:
                        - paragraph [ref=e233]:
                          - text: 1 star
                          - generic [ref=e234]: stars
                        - generic [ref=e237]:
                          - text: "3"
                          - generic [ref=e238]: 3 reviews with 1 star.
                - region "Overall Rating" [ref=e240]:
                  - heading "Overall Rating" [level=3] [ref=e241]
                  - generic [ref=e243]:
                    - generic [ref=e244]: "4.6"
                    - button "4.6 out of 5 stars. Read 373 reviews for Lunchables Ham & Cheddar with Vanilla Creme Cookies, 5 ct Pack, 3.5 oz Trays. This action will navigate to reviews." [ref=e245] [cursor=pointer]:
                      - generic [ref=e246]:
                        - generic [ref=e247]:
                          - img [ref=e248]
                          - img [ref=e250]
                          - img [ref=e252]
                          - img [ref=e254]
                          - img [ref=e256]
                        - text: 373 Reviews
            - generic [ref=e259]:
              - heading "Filter Reviews" [level=3] [ref=e260]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e263] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e265]
            - generic [ref=e270]:
              - status [ref=e271]
              - status [ref=e272]: 1 to 5 of 373 Reviews .
              - generic [ref=e273]:
                - generic [ref=e274]: 1 – 5 of 373 Reviews
                - generic [ref=e279]:
                  - generic [ref=e281]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e282] [cursor=pointer]:
                    - generic [ref=e284]: Most Recent
                  - img [ref=e286]
            - region "Reviews" [ref=e291]:
              - region "Easy calorie counting. 1 out of 5 Reviews, Ratings 5 out of 5." [ref=e292]:
                - generic [ref=e297]:
                  - generic [ref=e298]:
                    - img "5 out of 5 stars." [ref=e299]:
                      - generic [ref=e300]:
                        - img [ref=e301]
                        - img [ref=e303]
                        - img [ref=e305]
                        - img [ref=e307]
                        - img [ref=e309]
                      - generic [ref=e311]: 5 out of 5 stars.
                    - generic [ref=e312]:
                      - heading "Easy calorie counting" [level=3] [ref=e313]
                      - generic [ref=e315]:
                        - generic [ref=e317]:
                          - button "See VeronicaD profile." [disabled]: VeronicaD
                        - generic [ref=e319]: 16 hours ago
                  - generic [ref=e322]: I use Lunchables as an easy way to keep track of my calories, and ham and cheddar is my favorite. The ham is always fresh, with good flavor. The cheese is sharp and never dry. One of the best things about Lunchables is the convenience. I can keep some in my fridge, so I always have something ready to eat on busy days. I work from home, so my schedule can be very unpredictable, and I do not always have time to prepare a cooked meal. Plus, with all of that time sitting, I really need to watch those calories. This has proven to be a yummy solution, and even includes dessert!
              - region "Tasty. 2 out of 5 Reviews, Ratings 5 out of 5." [ref=e323]:
                - generic [ref=e328]:
                  - generic [ref=e329]:
                    - img "5 out of 5 stars." [ref=e330]:
                      - generic [ref=e331]:
                        - img [ref=e332]
                        - img [ref=e334]
                        - img [ref=e336]
                        - img [ref=e338]
                        - img [ref=e340]
                      - generic [ref=e342]: 5 out of 5 stars.
                    - generic [ref=e343]:
                      - heading "Tasty" [level=3] [ref=e344]
                      - generic [ref=e346]:
                        - generic [ref=e348]:
                          - button "See MeganM profile." [disabled]: MeganM
                        - button "Received Free Product" [ref=e350] [cursor=pointer]:
                          - generic [ref=e351]:
                            - img [ref=e353]
                            - text: Received Free Product
                        - generic [ref=e363]: 15 days ago
                  - generic [ref=e365]:
                    - generic [ref=e366]: Great snack, just the right amount to hold me over till my next meal, convenient too. The price was pretty good and the cookies are yummy. I would buy these again.
                    - paragraph [ref=e369]:
                      - text: Originally posted on
                      - link "Lunchables Ham & Cheddar with Vanilla Creme Cookies, 3.5 oz Pack" [ref=e370] [cursor=pointer]:
                        - /url: https://www.kraftrecipes.com/00044700360002
              - region "Taste and convenience is amazing. 3 out of 5 Reviews, Ratings 5 out of 5." [ref=e371]:
                - generic [ref=e376]:
                  - generic [ref=e377]:
                    - img "5 out of 5 stars." [ref=e378]:
                      - generic [ref=e379]:
                        - img [ref=e380]
                        - img [ref=e382]
                        - img [ref=e384]
                        - img [ref=e386]
                        - img [ref=e388]
                      - generic [ref=e390]: 5 out of 5 stars.
                    - generic [ref=e391]:
                      - heading "Taste and convenience is amazing" [level=3] [ref=e392]
                      - generic [ref=e394]:
                        - generic [ref=e396]:
                          - button "See NaiyaC profile." [disabled]: NaiyaC
                        - generic [ref=e398]: 15 days ago
                  - generic [ref=e401]: Let me tell you how convenient it is to have these in my fridge! If you’re in a hurry or need a small snack these are for you and your family!! So easy, taste absolutely delicious!!
              - region "Great for school. 4 out of 5 Reviews, Ratings 5 out of 5." [ref=e402]:
                - generic [ref=e407]:
                  - generic [ref=e408]:
                    - img "5 out of 5 stars." [ref=e409]:
                      - generic [ref=e410]:
                        - img [ref=e411]
                        - img [ref=e413]
                        - img [ref=e415]
                        - img [ref=e417]
                        - img [ref=e419]
                      - generic [ref=e421]: 5 out of 5 stars.
                    - generic [ref=e422]:
                      - heading "Great for school" [level=3] [ref=e423]
                      - generic [ref=e425]:
                        - generic [ref=e427]:
                          - button "See GeliM profile." [disabled]: GeliM
                        - generic [ref=e429]: 17 days ago
                  - generic [ref=e432]: These are so simple and convenient when you don't know what to pack up for your picky kiddos. The packaging is light and doesn't take up the whole lunch box.
              - region "Easy quick lunch!. 5 out of 5 Reviews, Ratings 5 out of 5." [ref=e433]:
                - generic [ref=e438]:
                  - generic [ref=e439]:
                    - img "5 out of 5 stars." [ref=e440]:
                      - generic [ref=e441]:
                        - img [ref=e442]
                        - img [ref=e444]
                        - img [ref=e446]
                        - img [ref=e448]
                        - img [ref=e450]
                      - generic [ref=e452]: 5 out of 5 stars.
                    - generic [ref=e453]:
                      - heading "Easy quick lunch!" [level=3] [ref=e454]
                      - generic [ref=e456]:
                        - generic [ref=e458]:
                          - button "See JuliaR profile." [disabled]: JuliaR
                        - generic [ref=e460]: 17 days ago
                  - generic [ref=e462]:
                    - generic [ref=e463]: Perfect for easy quick lunch! Easy to pack with fruit or veggies for kids lunchbox or on the go lunch! Size is perfect for a lunch box with room for ice pack!
                    - paragraph [ref=e466]:
                      - text: Originally posted on
                      - link "Lunchables Ham & Cheddar with Vanilla Creme Cookies, 3.5 oz Pack" [ref=e467] [cursor=pointer]:
                        - /url: https://www.kraftrecipes.com/00044700360002
            - generic [ref=e468]:
              - status [ref=e469]
              - status [ref=e470]
              - generic [ref=e471]:
                - generic [ref=e472]: 1 – 5 of 373 Reviews
                - button "Previous Reviews" [disabled] [ref=e473]:
                  - generic [ref=e474]: Previous Reviews
                  - img [ref=e476]
                - button "Next Reviews" [ref=e482] [cursor=pointer]:
                  - generic [ref=e483]: Next Reviews
                  - img [ref=e485]
        - paragraph [ref=e491]:
          - time [ref=e492]: Updated September 09, 2026
    - contentinfo [ref=e493]:
      - generic [ref=e494]:
        - generic [ref=e495]:
          - generic [ref=e496]:
            - heading "Lunchables" [level=2] [ref=e497]
            - list [ref=e498]:
              - listitem [ref=e499]:
                - link "Home" [ref=e501] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e502]: Home
              - listitem [ref=e503]:
                - link "Kids Site" [ref=e505] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e506]: Kids Site
              - listitem [ref=e507]:
                - link "Parents Site" [ref=e509] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e510]: Parents Site
              - listitem [ref=e511]:
                - link "Contact Us (opens in a new window)" [ref=e513] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e514]: Contact Us
                  - img [ref=e515]
              - listitem [ref=e517]:
                - link "FAQ" [ref=e519] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e520]: FAQ
              - listitem [ref=e521]:
                - link "Product Locator (opens in a new window)" [ref=e523] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e524]: Product Locator
                  - img [ref=e525]
              - listitem [ref=e527]:
                - link "Join TasteVIP (opens in a new window)" [ref=e529] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e530]: Join TasteVIP
                  - img [ref=e531]
          - generic [ref=e533]:
            - heading "Our Products" [level=2] [ref=e534]
            - list [ref=e535]:
              - listitem [ref=e536]:
                - link "Products Hub" [ref=e538] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e539]: Products Hub
              - listitem [ref=e540]:
                - link "Dunkables" [ref=e542] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e543]: Dunkables
              - listitem [ref=e544]:
                - link "Grilled Cheesies" [ref=e546] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e547]: Grilled Cheesies
          - generic [ref=e548]:
            - heading "Our Company" [level=2] [ref=e549]
            - list [ref=e550]:
              - listitem [ref=e551]:
                - link "Corporate (opens in a new window)" [ref=e553] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e554]: Corporate
                  - img [ref=e555]
        - generic [ref=e558]:
          - heading "Follow Us" [level=2] [ref=e560]
          - list [ref=e561]:
            - listitem [ref=e562]:
              - link "TikTok (opens in a new window)" [ref=e563] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e564]
            - listitem [ref=e566]:
              - link "Instagram (opens in a new window)" [ref=e567] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e568]
            - listitem [ref=e572]:
              - link "Youtube (opens in a new window)" [ref=e573] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e574]
      - separator [ref=e577]
      - generic [ref=e578]:
        - paragraph [ref=e579]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e580]:
          - link "Terms and Conditions (opens in a new window)" [ref=e582] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e583]: Terms and Conditions
            - img [ref=e584]
          - link "Privacy Notice (opens in a new window)" [ref=e588] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e589]: Privacy Notice
            - img [ref=e590]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e594] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e595]: Do Not Sell or Share my Personal Information
            - img [ref=e596]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e600] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e601]: Limit the Use of My Sensitive Personal Information
            - img [ref=e602]
  - alert [ref=e604]
  - generic [ref=e605] [cursor=pointer]:
    - button "Cookies Settings" [ref=e607]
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