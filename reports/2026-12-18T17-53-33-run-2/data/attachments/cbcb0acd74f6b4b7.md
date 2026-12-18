# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616305383&lang=en&opscode=9663&area=main&pageid=076cae7c-c85e-4f23-a0ff-fb35a0bd1cc7&iid=83591a9223fb447abcfe5fd6b27a49c3&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=340&flush=1&s_ts=1797616304465&s_id=effe67f5-a5d7-4c26-8e14-403cf5eda1c4&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616306153&lang=en&opscode=9663&area=clientdom&pageid=076cae7c-c85e-4f23-a0ff-fb35a0bd1cc7&iid=83591a9223fb447abcfe5fd6b27a49c3&reqpid=0044700074596%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1111&flush=1&s_ts=1797616304465&s_id=effe67f5-a5d7-4c26-8e14-403cf5eda1c4&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616307064&lang=en&opscode=9663&area=clientdom&pageid=076cae7c-c85e-4f23-a0ff-fb35a0bd1cc7&iid=83591a9223fb447abcfe5fd6b27a49c3&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2021&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616304465&s_id=effe67f5-a5d7-4c26-8e14-403cf5eda1c4&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=08F06A6D40F24292868BAD1B40CF2BAA&RedC=c.clarity.ms&MXFR=04591E245799680D235C061753996680  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=08F06A6D40F24292868BAD1B40CF2BAA&MUID=35B1747C1C2564753DAC6C4F1D0165F3  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616305385&lang=en&opscode=9663&area=main&pageid=076cae7c-c85e-4f23-a0ff-fb35a0bd1cc7&iid=83591a9223fb447abcfe5fd6b27a49c3&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=255&cpus=4&intersectionObs=1&perf_appInit=165&memory=16&perf_conf=4&perf_ifr=84&perf_loader=88&perf_switch=2&perf_mount=58&perf_template=69&log=1&ts=342&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616304465&s_id=effe67f5-a5d7-4c26-8e14-403cf5eda1c4&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616305383&lang=en&opscode=9663&area=main&pageid=076cae7c-c85e-4f23-a0ff-fb35a0bd1cc7&iid=83591a9223fb447abcfe5fd6b27a49c3&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=340&flush=1&s_ts=1797616304465&s_id=effe67f5-a5d7-4c26-8e14-403cf5eda1c4&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616307064&lang=en&opscode=9663&area=clientdom&pageid=076cae7c-c85e-4f23-a0ff-fb35a0bd1cc7&iid=83591a9223fb447abcfe5fd6b27a49c3&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2021&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616304465&s_id=effe67f5-a5d7-4c26-8e14-403cf5eda1c4&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616306153&lang=en&opscode=9663&area=clientdom&pageid=076cae7c-c85e-4f23-a0ff-fb35a0bd1cc7&iid=83591a9223fb447abcfe5fd6b27a49c3&reqpid=0044700074596%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1111&flush=1&s_ts=1797616304465&s_id=effe67f5-a5d7-4c26-8e14-403cf5eda1c4&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797616304758&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit&url_pathname=%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit&pageId=076cae7c-c85e-4f23-a0ff-fb35a0bd1cc7&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=effe67f5-a5d7-4c26-8e14-403cf5eda1c4&s_ts=1797616304465&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit&flush=1  (network:image)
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
              - link "S'mores Dippers with Marshmallow Creme, Milk Chocolate Chips and Honey Graham Sticks Snack Kit" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700074596-s-mores-dippers-with-marshmallow-creme-milk-chocolate-chips-and-honey-graham-sticks-snack-kit
                - paragraph [ref=e65]: S'mores Dippers with Marshmallow Creme, Milk Chocolate Chips and Honey Graham Sticks Snack Kit
        - generic [ref=e66]:
          - img "S'mores Dippers with Marshmallow Creme, Milk Chocolate Chips and Honey Graham Sticks Snack Kit" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "S'mores Dippers with Marshmallow Creme, Milk Chocolate Chips and Honey Graham Sticks Snack Kit" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.8 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.8"
                - button "Read 18 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (18)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 2.3 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - generic [ref=e100]:
                - link "Kroger (opens in a new window)" [ref=e101] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjMwNDU2MCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAwNzQ1OTYiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIwNzUzMTYyNC00NTAwLTRiM2EtYTVjYy0wOWE4MWY5MzkxNTEiLCJzaWQiOiI4NDlfV0VCIiwicHJjIjoiMi4xOSIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMDc0NTk2IiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoxLjk5LCJhdmdkaXN0IjoxMS4wOCwibmJyZXMiOjMwLCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjIwODFfV0VCLDI2Nl9XRUIsMjAzM19XRUIsODQ5X1dFQiwyMDg3X1dFQiwyMjIxXzEzMDA2NzE2LTZjOTktNThlMi05NGFkLWE3YmM4ZWQyNjRmNSwyMDg3XzUzMTAwNTAzLDIwODdfNTMxMDA1MDgsMjA4N181MzEwMDUxMiwyMDg3XzUzMTAwNTM0LDIwODdfNTMxMDA1MjcsMjA4N181MzEwMDUxNiwyMDg3XzUzMTAwNTIwLDIwODdfNTMxMDA1MzgsMjA4N181MzEwMDUzOSwyMDg3XzUzMTAwNTA0LDIwODFfenp3LTIyMkA1cHctNjdqLTk0diwyMDg3XzUzMTAwNTE1LDIwODFfMjIzLTIyMkA1cHctNjdyLW5kdiwyMDg3XzUzMTAwNTIyLDIwODFfenp3LTIyMkA1cHctNmQ4LWtwdiwyMDg3XzUzMTAwNTA3LDIwODdfNTMxMDA1MzEsMjA4MV8yMjMtMjIyQDVwdy02ZDktdGQ5LDIwODdfNTMxMDA1MTAsMjA4MV96enctMjIzQDVwdy02cHktdDVmLDIwODdfNTMxMDA1MzAsMjA4N181MzEwMDUyNSwyMDg3XzUzMTAwNTI4LDIwODdfNTMxMDA1MTciLCJjbGt1cmxhZmYiOjEsImNsa3VybGFmZl9wcmdpZCI6NzE1ODE4NjEsImNsa3VybHQiOjMsInVybCI6Imh0dHBzOi8vd3RiLWFwaS1odWIuc3dhdmVuLmNvbS93dGIvdjMvb3V0Ym91bmRfY2xpY2s/d3RiaWQ9NjhlNTU5NzE2MGE1MjJjNzRjYTBjNjcwXHUwMDI2bW9kdWxlPXd0Ylx1MDAyNnRvdWNocG9pbnQ9QVBJXHUwMDI2bGFuZz1cdTAwMjZzaWQ9ODQ5X1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAwNzQ1OTZcdTAwMjZwcmM9Mi4xOVx1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MVx1MDAyNmNsa3VybGFmZl9wcmdpZD03MTU4MTg2MVx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPUlMXHUwMDI2dWxvY19jaXR5PUNoaWNhZ29cdTAwMjZ1bG9jX3ppcGNvZGU9NjA2MDJcdTAwMjZ1bG9jX2xhdD00MS44OFx1MDAyNnVsb2NfbG5nPS04Ny42M1x1MDAyNnVybD1hSFIwY0hNNkx5OW5ieTV6YTJsdGNtVnpiM1Z5WTJWekxtTnZiVDlwWkQwNE9EQXhNMWd4TlRRd09UZzBKbmh6UFRFbWRYSnNQV2gwZEhCekpUTmhKVEptSlRKbWQzZDNMbXR5YjJkbGNpNWpiMjBsTW1ad0pUSm1iSFZ1WTJoaFlteGxjeTF6TFcxdmNtVnpMV1JwY0hCbGNuTXRjMjVoWTJzdGNHRmpheVV5WmpBd01EUTBOekF3TURjME5Ua21lR04xYzNROWUxTlhUaTFEVEVsRWZRJTNkJTNkXHUwMDI2dj0xNzk3NjE2MzA0NTU5XHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VhM0p2WjJWeUxtTnZiUzl3TDJ4MWJtTm9ZV0pzWlhNdGN5MXRiM0psY3kxa2FYQndaWEp6TFhOdVlXTnJMWEJoWTJzdk1EQXdORFEzTURBd056UTFPUSUzZCUzZCIsImxlYWRpZCI6IjczZTRhZTE0Zjk3ZjRjZGRhZWVlZDdmYmIyNjgzMzc0IiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDA3NDU5Ni1zLW1vcmVzLWRpcHBlcnMtd2l0aC1tYXJzaG1hbGxvdy1jcmVtZS1taWxrLWNob2NvbGF0ZS1jaGlwcy1hbmQtaG9uZXktZ3JhaGFtLXN0aWNrcy1zbmFjay1raXQiLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAwNzQ1OTYtcy1tb3Jlcy1kaXBwZXJzLXdpdGgtbWFyc2htYWxsb3ctY3JlbWUtbWlsay1jaG9jb2xhdGUtY2hpcHMtYW5kLWhvbmV5LWdyYWhhbS1zdGlja3Mtc25hY2sta2l0Iiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTcyYjA3MDEwYjA4YWFiOTdjOGI1Iiwic19pZCI6IjZiMjU3MmIwNzAxMGIwOGFhYjk3YzhiNSJ9
                  - generic [ref=e103]:
                    - generic [ref=e104]: Kroger
                    - img [ref=e105]
                - link "Food 4 Less (opens in a new window)" [ref=e107] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjMwNDU2MCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAwNzQ1OTYiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJiMTAyNTQ0Ny0wYjBlLTRhNGItODU1Zi1mYmZiYTE4ZGU2ZmYiLCJzaWQiOiIyMDgxX1dFQiIsInByYyI6IjEuOTkiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDA3NDU5NiIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6MS45OSwiYXZnZGlzdCI6MTEuMDgsIm5icmVzIjozMCwibmJyZWZyZXQiOm51bGwsInNpZHMiOiIyMDgxX1dFQiwyNjZfV0VCLDIwMzNfV0VCLDg0OV9XRUIsMjA4N19XRUIsMjIyMV8xMzAwNjcxNi02Yzk5LTU4ZTItOTRhZC1hN2JjOGVkMjY0ZjUsMjA4N181MzEwMDUwMywyMDg3XzUzMTAwNTA4LDIwODdfNTMxMDA1MTIsMjA4N181MzEwMDUzNCwyMDg3XzUzMTAwNTI3LDIwODdfNTMxMDA1MTYsMjA4N181MzEwMDUyMCwyMDg3XzUzMTAwNTM4LDIwODdfNTMxMDA1MzksMjA4N181MzEwMDUwNCwyMDgxX3p6dy0yMjJANXB3LTY3ai05NHYsMjA4N181MzEwMDUxNSwyMDgxXzIyMy0yMjJANXB3LTY3ci1uZHYsMjA4N181MzEwMDUyMiwyMDgxX3p6dy0yMjJANXB3LTZkOC1rcHYsMjA4N181MzEwMDUwNywyMDg3XzUzMTAwNTMxLDIwODFfMjIzLTIyMkA1cHctNmQ5LXRkOSwyMDg3XzUzMTAwNTEwLDIwODFfenp3LTIyM0A1cHctNnB5LXQ1ZiwyMDg3XzUzMTAwNTMwLDIwODdfNTMxMDA1MjUsMjA4N181MzEwMDUyOCwyMDg3XzUzMTAwNTE3IiwiY2xrdXJsYWZmIjowLCJjbGt1cmxhZmZfcHJnaWQiOm51bGwsImNsa3VybHQiOjMsInVybCI6Imh0dHBzOi8vd3RiLWFwaS1odWIuc3dhdmVuLmNvbS93dGIvdjMvb3V0Ym91bmRfY2xpY2s/d3RiaWQ9NjhlNTU5NzE2MGE1MjJjNzRjYTBjNjcwXHUwMDI2bW9kdWxlPXd0Ylx1MDAyNnRvdWNocG9pbnQ9QVBJXHUwMDI2bGFuZz1cdTAwMjZzaWQ9MjA4MV9XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMDc0NTk2XHUwMDI2cHJjPTEuOTlcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTBcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1JTFx1MDAyNnVsb2NfY2l0eT1DaGljYWdvXHUwMDI2dWxvY196aXBjb2RlPTYwNjAyXHUwMDI2dWxvY19sYXQ9NDEuODhcdTAwMjZ1bG9jX2xuZz0tODcuNjNcdTAwMjZ1cmw9YUhSMGNITTZMeTkzZDNjdVptOXZaRFJzWlhOekxtTnZiUzl3TDJ4MWJtTm9ZV0pzWlhNdGN5MXRiM0psY3kxa2FYQndaWEp6TFhOdVlXTnJMWEJoWTJzdk1EQXdORFEzTURBd056UTFPVDkxZEcxZmMyOTFjbU5sUFd0eVlXWjBLMmhsYVc1NkpuVjBiVjl0WldScGRXMDliV2xyYldGclgzSmxabVZ5Y21Gc0puVjBiVjlqWVcxd1lXbG5iajFNZFc1amFHRmliR1Z6S3kwclFWQkpKblYwYlY5amIyNTBaVzUwUFd4MWJtTm9ZV0pzWlhNJTNkXHUwMDI2dj0xNzk3NjE2MzA0NTU5XHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VabTl2WkRSc1pYTnpMbU52YlM5d0wyeDFibU5vWVdKc1pYTXRjeTF0YjNKbGN5MWthWEJ3WlhKekxYTnVZV05yTFhCaFkyc3ZNREF3TkRRM01EQXdOelExT1ElM2QlM2QiLCJsZWFkaWQiOiJlNzEzYjA1Yzg4YWU0YWM5YmIyNjZhYmZiZTJiNWQ0NCIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAwNzQ1OTYtcy1tb3Jlcy1kaXBwZXJzLXdpdGgtbWFyc2htYWxsb3ctY3JlbWUtbWlsay1jaG9jb2xhdGUtY2hpcHMtYW5kLWhvbmV5LWdyYWhhbS1zdGlja3Mtc25hY2sta2l0Iiwic191cmwiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMDc0NTk2LXMtbW9yZXMtZGlwcGVycy13aXRoLW1hcnNobWFsbG93LWNyZW1lLW1pbGstY2hvY29sYXRlLWNoaXBzLWFuZC1ob25leS1ncmFoYW0tc3RpY2tzLXNuYWNrLWtpdCIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU3MmIwNzAxMGIwOGFhYjk3YzhiNSIsInNfaWQiOiI2YjI1NzJiMDcwMTBiMDhhYWI5N2M4YjUifQ==
                  - generic [ref=e109]:
                    - generic [ref=e110]: Food 4 Less
                    - img [ref=e111]
                - link "Hy-Vee (opens in a new window)" [ref=e113] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjMwNDU2MCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAwNzQ1OTYiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIwNTQzNDIyNy0zZjE5LTRiYWUtOTliNi0wZGI2ZTM5OTE5YzgiLCJzaWQiOiIyNjZfV0VCIiwicHJjIjoiMS45OSIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMDc0NTk2IiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoxLjk5LCJhdmdkaXN0IjoxMS4wOCwibmJyZXMiOjMwLCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjIwODFfV0VCLDI2Nl9XRUIsMjAzM19XRUIsODQ5X1dFQiwyMDg3X1dFQiwyMjIxXzEzMDA2NzE2LTZjOTktNThlMi05NGFkLWE3YmM4ZWQyNjRmNSwyMDg3XzUzMTAwNTAzLDIwODdfNTMxMDA1MDgsMjA4N181MzEwMDUxMiwyMDg3XzUzMTAwNTM0LDIwODdfNTMxMDA1MjcsMjA4N181MzEwMDUxNiwyMDg3XzUzMTAwNTIwLDIwODdfNTMxMDA1MzgsMjA4N181MzEwMDUzOSwyMDg3XzUzMTAwNTA0LDIwODFfenp3LTIyMkA1cHctNjdqLTk0diwyMDg3XzUzMTAwNTE1LDIwODFfMjIzLTIyMkA1cHctNjdyLW5kdiwyMDg3XzUzMTAwNTIyLDIwODFfenp3LTIyMkA1cHctNmQ4LWtwdiwyMDg3XzUzMTAwNTA3LDIwODdfNTMxMDA1MzEsMjA4MV8yMjMtMjIyQDVwdy02ZDktdGQ5LDIwODdfNTMxMDA1MTAsMjA4MV96enctMjIzQDVwdy02cHktdDVmLDIwODdfNTMxMDA1MzAsMjA4N181MzEwMDUyNSwyMDg3XzUzMTAwNTI4LDIwODdfNTMxMDA1MTciLCJjbGt1cmxhZmYiOjAsImNsa3VybGFmZl9wcmdpZCI6bnVsbCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yNjZfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDA3NDU5Nlx1MDAyNnByYz0xLjk5XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0wXHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249SUxcdTAwMjZ1bG9jX2NpdHk9Q2hpY2Fnb1x1MDAyNnVsb2NfemlwY29kZT02MDYwMlx1MDAyNnVsb2NfbGF0PTQxLjg4XHUwMDI2dWxvY19sbmc9LTg3LjYzXHUwMDI2dXJsPWFIUjBjSE02THk5M2QzY3VhSGt0ZG1WbExtTnZiUzloYVhOc1pYTXRiMjVzYVc1bEwzQXZPRFl3TXpFeFAzVjBiVjl6YjNWeVkyVTlhM0poWm5RcmFHVnBibm9tZFhSdFgyMWxaR2wxYlQxdGFXdHRZV3RmY21WbVpYSnlZV3dtZFhSdFgyTmhiWEJoYVdkdVBVeDFibU5vWVdKc1pYTXJMU3RCVUVrbWRYUnRYMk52Ym5SbGJuUTliSFZ1WTJoaFlteGxjdyUzZCUzZFx1MDAyNnY9MTc5NzYxNjMwNDU1OVx1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1YUhrdGRtVmxMbU52YlM5aGFYTnNaWE10YjI1c2FXNWxMM0F2T0RZd016RXgiLCJsZWFkaWQiOiI3M2MwYmFjZjdkMTg0NmVhYmI4NDcwZWFhNzM4MWNhNyIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAwNzQ1OTYtcy1tb3Jlcy1kaXBwZXJzLXdpdGgtbWFyc2htYWxsb3ctY3JlbWUtbWlsay1jaG9jb2xhdGUtY2hpcHMtYW5kLWhvbmV5LWdyYWhhbS1zdGlja3Mtc25hY2sta2l0Iiwic191cmwiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMDc0NTk2LXMtbW9yZXMtZGlwcGVycy13aXRoLW1hcnNobWFsbG93LWNyZW1lLW1pbGstY2hvY29sYXRlLWNoaXBzLWFuZC1ob25leS1ncmFoYW0tc3RpY2tzLXNuYWNrLWtpdCIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU3MmIwNzAxMGIwOGFhYjk3YzhiNSIsInNfaWQiOiI2YjI1NzJiMDcwMTBiMDhhYWI5N2M4YjUifQ==
                  - generic [ref=e115]:
                    - generic [ref=e116]: Hy-Vee
                    - img [ref=e117]
                - link "Jewel Osco (opens in a new window)" [ref=e119] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjMwNDU2MCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAwNzQ1OTYiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJkZTBmNzU1NS1lZDAwLTQxMzktOTk1NS1iYjY2YTg3YjQ1NDciLCJzaWQiOiIyMDMzX1dFQiIsInByYyI6IjEuOTkiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDA3NDU5NiIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6MS45OSwiYXZnZGlzdCI6MTEuMDgsIm5icmVzIjozMCwibmJyZWZyZXQiOm51bGwsInNpZHMiOiIyMDgxX1dFQiwyNjZfV0VCLDIwMzNfV0VCLDg0OV9XRUIsMjA4N19XRUIsMjIyMV8xMzAwNjcxNi02Yzk5LTU4ZTItOTRhZC1hN2JjOGVkMjY0ZjUsMjA4N181MzEwMDUwMywyMDg3XzUzMTAwNTA4LDIwODdfNTMxMDA1MTIsMjA4N181MzEwMDUzNCwyMDg3XzUzMTAwNTI3LDIwODdfNTMxMDA1MTYsMjA4N181MzEwMDUyMCwyMDg3XzUzMTAwNTM4LDIwODdfNTMxMDA1MzksMjA4N181MzEwMDUwNCwyMDgxX3p6dy0yMjJANXB3LTY3ai05NHYsMjA4N181MzEwMDUxNSwyMDgxXzIyMy0yMjJANXB3LTY3ci1uZHYsMjA4N181MzEwMDUyMiwyMDgxX3p6dy0yMjJANXB3LTZkOC1rcHYsMjA4N181MzEwMDUwNywyMDg3XzUzMTAwNTMxLDIwODFfMjIzLTIyMkA1cHctNmQ5LXRkOSwyMDg3XzUzMTAwNTEwLDIwODFfenp3LTIyM0A1cHctNnB5LXQ1ZiwyMDg3XzUzMTAwNTMwLDIwODdfNTMxMDA1MjUsMjA4N181MzEwMDUyOCwyMDg3XzUzMTAwNTE3IiwiY2xrdXJsYWZmIjowLCJjbGt1cmxhZmZfcHJnaWQiOm51bGwsImNsa3VybHQiOjMsInVybCI6Imh0dHBzOi8vd3RiLWFwaS1odWIuc3dhdmVuLmNvbS93dGIvdjMvb3V0Ym91bmRfY2xpY2s/d3RiaWQ9NjhlNTU5NzE2MGE1MjJjNzRjYTBjNjcwXHUwMDI2bW9kdWxlPXd0Ylx1MDAyNnRvdWNocG9pbnQ9QVBJXHUwMDI2bGFuZz1cdTAwMjZzaWQ9MjAzM19XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMDc0NTk2XHUwMDI2cHJjPTEuOTlcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTBcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1JTFx1MDAyNnVsb2NfY2l0eT1DaGljYWdvXHUwMDI2dWxvY196aXBjb2RlPTYwNjAyXHUwMDI2dWxvY19sYXQ9NDEuODhcdTAwMjZ1bG9jX2xuZz0tODcuNjNcdTAwMjZ1cmw9YUhSMGNITTZMeTkzZDNjdWFtVjNaV3h2YzJOdkxtTnZiUzl6YUc5d0wzQnliMlIxWTNRdFpHVjBZV2xzY3k0NU56QXdOVFUzTWpjdWFIUnRiRDkxZEcxZmMyOTFjbU5sUFd0eVlXWjBLMmhsYVc1NkpuVjBiVjl0WldScGRXMDliV2xyYldGclgzSmxabVZ5Y21Gc0puVjBiVjlqWVcxd1lXbG5iajFNZFc1amFHRmliR1Z6S3kwclFWQkpKblYwYlY5amIyNTBaVzUwUFd4MWJtTm9ZV0pzWlhNJTNkXHUwMDI2dj0xNzk3NjE2MzA0NTU5XHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VhbVYzWld4dmMyTnZMbU52YlM5emFHOXdMM0J5YjJSMVkzUXRaR1YwWVdsc2N5NDVOekF3TlRVM01qY3VhSFJ0YkElM2QlM2QiLCJsZWFkaWQiOiI1NjVlYzYzYTU5ZmI0OTQ5YjNjODE2ZGQ1ZTgwMDU5YyIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAwNzQ1OTYtcy1tb3Jlcy1kaXBwZXJzLXdpdGgtbWFyc2htYWxsb3ctY3JlbWUtbWlsay1jaG9jb2xhdGUtY2hpcHMtYW5kLWhvbmV5LWdyYWhhbS1zdGlja3Mtc25hY2sta2l0Iiwic191cmwiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMDc0NTk2LXMtbW9yZXMtZGlwcGVycy13aXRoLW1hcnNobWFsbG93LWNyZW1lLW1pbGstY2hvY29sYXRlLWNoaXBzLWFuZC1ob25leS1ncmFoYW0tc3RpY2tzLXNuYWNrLWtpdCIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU3MmIwNzAxMGIwOGFhYjk3YzhiNSIsInNfaWQiOiI2YjI1NzJiMDcwMTBiMDhhYWI5N2M4YjUifQ==
                  - generic [ref=e121]:
                    - generic [ref=e122]: Jewel Osco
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
            - button "Buy Online" [ref=e187] [cursor=pointer]:
              - generic [ref=e188]:
                - generic [ref=e189]: Buy Online
                - img [ref=e191]
        - generic [ref=e196]:
          - alert [ref=e197]
          - generic [ref=e198]:
            - heading "Customer Reviews" [level=2] [ref=e200]
            - generic [ref=e201]:
              - button "Bazaarvoice Authentic Reviews" [ref=e204] [cursor=pointer]:
                - img "The trustmark icon that reveals a popup describing BV authenticity" [ref=e205]
              - generic [ref=e206]:
                - generic [ref=e208]:
                  - heading "Rating Snapshot" [level=3] [ref=e209]
                  - generic [ref=e210]:
                    - generic [ref=e211]: Select a row below to filter reviews.
                    - group "Rating Snapshot" [ref=e212]:
                      - button "15 reviews with 5 stars." [ref=e213] [cursor=pointer]:
                        - paragraph [ref=e214]:
                          - text: 5 stars
                          - generic [ref=e215]: stars
                        - generic [ref=e218]:
                          - text: "15"
                          - generic [ref=e219]: 15 reviews with 5 stars.
                      - button "3 reviews with 4 stars." [ref=e220] [cursor=pointer]:
                        - paragraph [ref=e221]:
                          - text: 4 stars
                          - generic [ref=e222]: stars
                        - generic [ref=e225]:
                          - text: "3"
                          - generic [ref=e226]: 3 reviews with 4 stars.
                      - button "0 reviews with 3 stars." [ref=e227] [cursor=pointer]:
                        - paragraph [ref=e228]:
                          - text: 3 stars
                          - generic [ref=e229]: stars
                        - generic [ref=e231]:
                          - text: "0"
                          - generic [ref=e232]: 0 reviews with 3 stars.
                      - button "0 reviews with 2 stars." [ref=e233] [cursor=pointer]:
                        - paragraph [ref=e234]:
                          - text: 2 stars
                          - generic [ref=e235]: stars
                        - generic [ref=e237]:
                          - text: "0"
                          - generic [ref=e238]: 0 reviews with 2 stars.
                      - button "0 reviews with 1 star." [ref=e239] [cursor=pointer]:
                        - paragraph [ref=e240]:
                          - text: 1 star
                          - generic [ref=e241]: stars
                        - generic [ref=e243]:
                          - text: "0"
                          - generic [ref=e244]: 0 reviews with 1 star.
                - region "Overall Rating" [ref=e246]:
                  - heading "Overall Rating" [level=3] [ref=e247]
                  - generic [ref=e249]:
                    - generic [ref=e250]: "4.8"
                    - button "4.8 out of 5 stars. Read 18 reviews for Lunchables S'mores Dippers with Marshmallow Creme, Milk Chocolate Chips and Honey Graham Sticks, 2.3 oz Tray. This action will navigate to reviews." [ref=e251] [cursor=pointer]:
                      - generic [ref=e252]:
                        - generic [ref=e253]:
                          - img [ref=e254]
                          - img [ref=e256]
                          - img [ref=e258]
                          - img [ref=e260]
                          - img [ref=e262]
                        - text: 18 Reviews
            - generic [ref=e265]:
              - heading "Filter Reviews" [level=3] [ref=e266]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e269] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e271]
            - generic [ref=e276]:
              - status [ref=e277]
              - status [ref=e278]: 1 to 5 of 18 Reviews .
              - generic [ref=e279]:
                - generic [ref=e280]: 1 – 5 of 18 Reviews
                - generic [ref=e285]:
                  - generic [ref=e287]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e288] [cursor=pointer]:
                    - generic [ref=e290]: Most Recent
                  - img [ref=e292]
            - region "Reviews" [ref=e297]:
              - region "Delicious snack!. 1 out of 5 Reviews, Ratings 5 out of 5." [ref=e298]:
                - generic [ref=e303]:
                  - generic [ref=e304]:
                    - img "5 out of 5 stars." [ref=e305]:
                      - generic [ref=e306]:
                        - img [ref=e307]
                        - img [ref=e309]
                        - img [ref=e311]
                        - img [ref=e313]
                        - img [ref=e315]
                      - generic [ref=e317]: 5 out of 5 stars.
                    - generic [ref=e318]:
                      - heading "Delicious snack!" [level=3] [ref=e319]
                      - generic [ref=e321]:
                        - generic [ref=e323]:
                          - button "See JenniferD profile." [disabled]: JenniferD
                        - generic [ref=e325]: 6 months ago
                  - generic [ref=e328]: These s'mores dippers are a total game-changer for snack time. The crackers were perfectly crisp, and the chocolate and marshmallow dips were so fresh. It's like a campfire treat, but way easier to grab. Seriously, the whole combination just works so well. I could honestly eat these every single day!
              - region "Yum. 2 out of 5 Reviews, Ratings 5 out of 5." [ref=e329]:
                - generic [ref=e334]:
                  - generic [ref=e335]:
                    - img "5 out of 5 stars." [ref=e336]:
                      - generic [ref=e337]:
                        - img [ref=e338]
                        - img [ref=e340]
                        - img [ref=e342]
                        - img [ref=e344]
                        - img [ref=e346]
                      - generic [ref=e348]: 5 out of 5 stars.
                    - generic [ref=e349]:
                      - heading "Yum" [level=3] [ref=e350]
                      - generic [ref=e352]:
                        - generic [ref=e354]:
                          - button "See LeelaP profile." [disabled]: LeelaP
                        - generic [ref=e356]: 6 months ago
                  - generic [ref=e359]: Super fresh and amazing! I love that it just melts in my mouth. The value is perfect and super sweet. I would definitely love to buy it again my kiddo loves it!
              - region "Yummy treat!. 3 out of 5 Reviews, Ratings 5 out of 5." [ref=e360]:
                - generic [ref=e365]:
                  - generic [ref=e366]:
                    - img "5 out of 5 stars." [ref=e367]:
                      - generic [ref=e368]:
                        - img [ref=e369]
                        - img [ref=e371]
                        - img [ref=e373]
                        - img [ref=e375]
                        - img [ref=e377]
                      - generic [ref=e379]: 5 out of 5 stars.
                    - generic [ref=e380]:
                      - heading "Yummy treat!" [level=3] [ref=e381]
                      - generic [ref=e383]:
                        - generic [ref=e385]:
                          - button "See TinaS profile." [disabled]: TinaS
                        - generic [ref=e387]: 7 months ago
                  - generic [ref=e389]:
                    - generic [ref=e390]: Delicious fun treat without the full hassle of making them! My kids love smores and this was a huge hit to try for them. It tasted really like smores once combining all of the flavors! The graham cracker stickers were nice and fresh with a crisp and this has reasonable ingredients considering what it is. The package is simple with 3 nice separated pockets to combine the three items however you would like!
                    - list [ref=e391]:
                      - listitem [ref=e392]:
                        - button "5 out of 5 stars. Yummy treat!. Review photo 1. This action will open a modal dialog." [ref=e393] [cursor=pointer]:
                          - img "Review photo 1." [ref=e394]
              - region "Kids favorite. 4 out of 5 Reviews, Ratings 5 out of 5." [ref=e395]:
                - generic [ref=e400]:
                  - generic [ref=e401]:
                    - img "5 out of 5 stars." [ref=e402]:
                      - generic [ref=e403]:
                        - img [ref=e404]
                        - img [ref=e406]
                        - img [ref=e408]
                        - img [ref=e410]
                        - img [ref=e412]
                      - generic [ref=e414]: 5 out of 5 stars.
                    - generic [ref=e415]:
                      - heading "Kids favorite" [level=3] [ref=e416]
                      - generic [ref=e418]:
                        - generic [ref=e420]:
                          - button "See MadisonC profile." [disabled]: MadisonC
                        - generic [ref=e422]: 7 months ago
                  - generic [ref=e425]: The flavor left me wanting to go back to get more! It was a surprise that my kids and I loved them. The assembly was so easily done, and they still ask for them weekly!
              - region "Sweet and quick snack. 5 out of 5 Reviews, Ratings 5 out of 5." [ref=e426]:
                - generic [ref=e431]:
                  - generic [ref=e432]:
                    - img "5 out of 5 stars." [ref=e433]:
                      - generic [ref=e434]:
                        - img [ref=e435]
                        - img [ref=e437]
                        - img [ref=e439]
                        - img [ref=e441]
                        - img [ref=e443]
                      - generic [ref=e445]: 5 out of 5 stars.
                    - generic [ref=e446]:
                      - heading "Sweet and quick snack" [level=3] [ref=e447]
                      - generic [ref=e449]:
                        - generic [ref=e451]:
                          - button "See ShanelleT profile." [disabled]: ShanelleT
                        - generic [ref=e453]: 10 months ago
                  - generic [ref=e456]: One is my favorite quick snacks! Love how I can easy it is to pack in their lunch box. Just the right portion size. I didn’t cause a huge mess and didn’t melt all over the place. The marshmallow crème has the perfect texture.
            - generic [ref=e457]:
              - status [ref=e458]
              - status [ref=e459]
              - generic [ref=e460]:
                - generic [ref=e461]: 1 – 5 of 18 Reviews
                - button "Previous Reviews" [disabled] [ref=e462]:
                  - generic [ref=e463]: Previous Reviews
                  - img [ref=e465]
                - button "Next Reviews" [ref=e471] [cursor=pointer]:
                  - generic [ref=e472]: Next Reviews
                  - img [ref=e474]
        - paragraph [ref=e480]:
          - time [ref=e481]: Updated November 02, 2026
    - contentinfo [ref=e482]:
      - generic [ref=e483]:
        - generic [ref=e484]:
          - generic [ref=e485]:
            - heading "Lunchables" [level=2] [ref=e486]
            - list [ref=e487]:
              - listitem [ref=e488]:
                - link "Home" [ref=e490] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e491]: Home
              - listitem [ref=e492]:
                - link "Kids Site" [ref=e494] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e495]: Kids Site
              - listitem [ref=e496]:
                - link "Parents Site" [ref=e498] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e499]: Parents Site
              - listitem [ref=e500]:
                - link "Contact Us (opens in a new window)" [ref=e502] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e503]: Contact Us
                  - img [ref=e504]
              - listitem [ref=e506]:
                - link "FAQ" [ref=e508] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e509]: FAQ
              - listitem [ref=e510]:
                - link "Product Locator (opens in a new window)" [ref=e512] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e513]: Product Locator
                  - img [ref=e514]
              - listitem [ref=e516]:
                - link "Join TasteVIP (opens in a new window)" [ref=e518] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e519]: Join TasteVIP
                  - img [ref=e520]
          - generic [ref=e522]:
            - heading "Our Products" [level=2] [ref=e523]
            - list [ref=e524]:
              - listitem [ref=e525]:
                - link "Products Hub" [ref=e527] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e528]: Products Hub
              - listitem [ref=e529]:
                - link "Dunkables" [ref=e531] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e532]: Dunkables
              - listitem [ref=e533]:
                - link "Grilled Cheesies" [ref=e535] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e536]: Grilled Cheesies
          - generic [ref=e537]:
            - heading "Our Company" [level=2] [ref=e538]
            - list [ref=e539]:
              - listitem [ref=e540]:
                - link "Corporate (opens in a new window)" [ref=e542] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e543]: Corporate
                  - img [ref=e544]
        - generic [ref=e547]:
          - heading "Follow Us" [level=2] [ref=e549]
          - list [ref=e550]:
            - listitem [ref=e551]:
              - link "TikTok (opens in a new window)" [ref=e552] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e553]
            - listitem [ref=e555]:
              - link "Instagram (opens in a new window)" [ref=e556] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e557]
            - listitem [ref=e561]:
              - link "Youtube (opens in a new window)" [ref=e562] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e563]
      - separator [ref=e566]
      - generic [ref=e567]:
        - paragraph [ref=e568]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e569]:
          - link "Terms and Conditions (opens in a new window)" [ref=e571] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e572]: Terms and Conditions
            - img [ref=e573]
          - link "Privacy Notice (opens in a new window)" [ref=e577] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e578]: Privacy Notice
            - img [ref=e579]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e583] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e584]: Do Not Sell or Share my Personal Information
            - img [ref=e585]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e589] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e590]: Limit the Use of My Sensitive Personal Information
            - img [ref=e591]
  - alert [ref=e593]
  - generic [ref=e594] [cursor=pointer]:
    - button "Cookies Settings" [ref=e596]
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