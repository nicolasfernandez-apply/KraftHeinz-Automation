# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616355218&lang=en&opscode=9663&area=main&pageid=a83d798f-8e7c-40af-b51d-99814fe78fa9&iid=0a33c25a822f48b4b2a3ffa1ed42af7d&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=439&flush=1&s_ts=1797616354414&s_id=15b41650-4b08-4b69-b624-b6304071af1f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616355946&lang=en&opscode=9663&area=clientdom&pageid=a83d798f-8e7c-40af-b51d-99814fe78fa9&iid=0a33c25a822f48b4b2a3ffa1ed42af7d&reqpid=0044700006801%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1167&flush=1&s_ts=1797616354414&s_id=15b41650-4b08-4b69-b624-b6304071af1f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616356585&lang=en&opscode=9663&area=clientdom&pageid=a83d798f-8e7c-40af-b51d-99814fe78fa9&iid=0a33c25a822f48b4b2a3ffa1ed42af7d&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=1806&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616354414&s_id=15b41650-4b08-4b69-b624-b6304071af1f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=C314EF9666634251BA5AC3D0BB4939E0&RedC=c.clarity.ms&MXFR=3598A0D8153463FA223BB8EB11346DF8  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=C314EF9666634251BA5AC3D0BB4939E0&MUID=0575928CDFEA6D4A08A78ABFDE066C7A  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797616354641&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack&url_pathname=%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack&pageId=a83d798f-8e7c-40af-b51d-99814fe78fa9&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=15b41650-4b08-4b69-b624-b6304071af1f&s_ts=1797616354414&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack&flush=1  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616355946&lang=en&opscode=9663&area=clientdom&pageid=a83d798f-8e7c-40af-b51d-99814fe78fa9&iid=0a33c25a822f48b4b2a3ffa1ed42af7d&reqpid=0044700006801%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1167&flush=1&s_ts=1797616354414&s_id=15b41650-4b08-4b69-b624-b6304071af1f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616356585&lang=en&opscode=9663&area=clientdom&pageid=a83d798f-8e7c-40af-b51d-99814fe78fa9&iid=0a33c25a822f48b4b2a3ffa1ed42af7d&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=1806&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616354414&s_id=15b41650-4b08-4b69-b624-b6304071af1f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616355218&lang=en&opscode=9663&area=main&pageid=a83d798f-8e7c-40af-b51d-99814fe78fa9&iid=0a33c25a822f48b4b2a3ffa1ed42af7d&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=439&flush=1&s_ts=1797616354414&s_id=15b41650-4b08-4b69-b624-b6304071af1f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616355219&lang=en&opscode=9663&area=main&pageid=a83d798f-8e7c-40af-b51d-99814fe78fa9&iid=0a33c25a822f48b4b2a3ffa1ed42af7d&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=297&cpus=4&intersectionObs=1&perf_appInit=151&memory=16&perf_conf=7&perf_ifr=137&perf_loader=140&perf_switch=6&perf_mount=40&perf_template=11&log=1&ts=440&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616354414&s_id=15b41650-4b08-4b69-b624-b6304071af1f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack  (network:image)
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
              - link "Chicken Dunks with Capri Sun Roarin' Waters Fruit Punch and Nerds Fun Pack" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700006801-chicken-dunks-with-capri-sun-roarin-waters-fruit-punch-and-nerds-fun-pack
                - paragraph [ref=e65]: Chicken Dunks with Capri Sun Roarin' Waters Fruit Punch and Nerds Fun Pack
        - generic [ref=e66]:
          - img "Chicken Dunks with Capri Sun Roarin' Waters Fruit Punch and Nerds Fun Pack" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Chicken Dunks with Capri Sun Roarin' Waters Fruit Punch and Nerds Fun Pack" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.4 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.4"
                - button "Read 402 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (402)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 9.8 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - generic [ref=e100]:
                - link "Kroger (opens in a new window)" [ref=e101] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjM1NDQxMiIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAwMDY4MDEiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI5OTFjODJlNS05NGQzLTRkMzctYjJiNy0yZGY1OTljMDYzZDIiLCJzaWQiOiI4NDlfV0VCIiwicHJjIjoiMy40OSIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMDA2ODAxIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjozLjg5LCJhdmdkaXN0IjoxMS4wOCwibmJyZXMiOjMyLCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjIxNTNfMjQ4ODE2NiwyMDgxX1dFQiwyNjZfV0VCLDEyODhfV0VCLDIwMzNfV0VCLDg0OV9XRUIsMjA4N19XRUIsMjIyMV8xMzAwNjcxNi02Yzk5LTU4ZTItOTRhZC1hN2JjOGVkMjY0ZjUsMjA4N181MzEwMDUwMywyMDg3XzUzMTAwNTA4LDIwODdfNTMxMDA1MTIsMjA4N181MzEwMDUzNCwyMDg3XzUzMTAwNTI3LDIwODdfNTMxMDA1MTYsMjA4N181MzEwMDUyMCwyMDg3XzUzMTAwNTM4LDIwODdfNTMxMDA1MzksMjA4N181MzEwMDUwNCwyMDgxX3p6dy0yMjJANXB3LTY3ai05NHYsMjA4N181MzEwMDUxNSwyMDgxXzIyMy0yMjJANXB3LTY3ci1uZHYsMjA4N181MzEwMDUyMiwyMDgxX3p6dy0yMjJANXB3LTZkOC1rcHYsMjA4N181MzEwMDUwNywyMDg3XzUzMTAwNTMxLDIwODFfMjIzLTIyMkA1cHctNmQ5LXRkOSwyMDg3XzUzMTAwNTEwLDIwODFfenp3LTIyM0A1cHctNnB5LXQ1ZiwyMDg3XzUzMTAwNTMwLDIwODdfNTMxMDA1MjUsMjA4N181MzEwMDUyOCwyMDg3XzUzMTAwNTE3IiwiY2xrdXJsYWZmIjoxLCJjbGt1cmxhZmZfcHJnaWQiOjcxNTgxODYxLCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTg0OV9XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMDA2ODAxXHUwMDI2cHJjPTMuNDlcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTFcdTAwMjZjbGt1cmxhZmZfcHJnaWQ9NzE1ODE4NjFcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1JTFx1MDAyNnVsb2NfY2l0eT1DaGljYWdvXHUwMDI2dWxvY196aXBjb2RlPTYwNjAyXHUwMDI2dWxvY19sYXQ9NDEuODhcdTAwMjZ1bG9jX2xuZz0tODcuNjNcdTAwMjZ1cmw9YUhSMGNITTZMeTluYnk1emEybHRjbVZ6YjNWeVkyVnpMbU52YlQ5cFpEMDRPREF4TTFneE5UUXdPVGcwSm5oelBURW1kWEpzUFdoMGRIQnpKVE5oSlRKbUpUSm1kM2QzTG10eWIyZGxjaTVqYjIwbE1tWndKVEptYkhWdVkyaGhZbXhsY3kxamFHbGphMlZ1TFdSMWJtdHpMWGRwZEdndFkyRndjbWt0YzNWdUxXUnlhVzVyTFc1bGNtUnpMV05oYm1SNUxXdHBaSE10YkhWdVkyZ3RiV1ZoYkMxcmFYUWxNbVl3TURBME5EY3dNREF3Tmpnd0puaGpkWE4wUFh0VFYwNHRRMHhKUkgwJTNkXHUwMDI2dj0xNzk3NjE2MzU0NDEwXHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VhM0p2WjJWeUxtTnZiUzl3TDJ4MWJtTm9ZV0pzWlhNdFkyaHBZMnRsYmkxa2RXNXJjeTEzYVhSb0xXTmhjSEpwTFhOMWJpMWtjbWx1YXkxdVpYSmtjeTFqWVc1a2VTMXJhV1J6TFd4MWJtTm9MVzFsWVd3dGEybDBMekF3TURRME56QXdNREEyT0RBJTNkIiwibGVhZGlkIjoiMzRjODJmZTQ2Y2FiNGU0ZDlmNTM4NGY2YmFiNmE1YmMiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMDA2ODAxLWNoaWNrZW4tZHVua3Mtd2l0aC1jYXByaS1zdW4tcm9hcmluLXdhdGVycy1mcnVpdC1wdW5jaC1hbmQtbmVyZHMtZnVuLXBhY2siLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAwMDY4MDEtY2hpY2tlbi1kdW5rcy13aXRoLWNhcHJpLXN1bi1yb2FyaW4td2F0ZXJzLWZydWl0LXB1bmNoLWFuZC1uZXJkcy1mdW4tcGFjayIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU3MmUyNzAwMTc4MmRiYWFiNWEwMSIsInNfaWQiOiI2YjI1NzJlMjcwMDE3ODJkYmFhYjVhMDEifQ==
                  - generic [ref=e103]:
                    - generic [ref=e104]: Kroger
                    - img [ref=e105]
                - link "DoorDash (opens in a new window)" [ref=e107] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjM1NDQxMiIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAwMDY4MDEiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJhNTY4N2I4MC02YzBkLTQyMTYtYTBmZi1kNDk5MWJkZjMzZWQiLCJzaWQiOiIyMTUzXzI0ODgxNjYiLCJwcmMiOiI0Ljc5IiwicHJjX2N1cnJlbmN5IjoiVVNEIiwiZGlzdCI6IjAuMDAiLCJkbHYiOiJIRCIsInF0IjoxLCJpc19idW5kbGUiOm51bGwsImF2cGlkcyI6bnVsbCwiYXZfYXB1aWRzIjpudWxsLCJhdnBpZCI6IjAwNDQ3MDAwMDY4MDEiLCJhdl9hcHVpZCI6bnVsbCwiYXZncGMiOjMuODksImF2Z2Rpc3QiOjExLjA4LCJuYnJlcyI6MzIsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjE1M18yNDg4MTY2LDIwODFfV0VCLDI2Nl9XRUIsMTI4OF9XRUIsMjAzM19XRUIsODQ5X1dFQiwyMDg3X1dFQiwyMjIxXzEzMDA2NzE2LTZjOTktNThlMi05NGFkLWE3YmM4ZWQyNjRmNSwyMDg3XzUzMTAwNTAzLDIwODdfNTMxMDA1MDgsMjA4N181MzEwMDUxMiwyMDg3XzUzMTAwNTM0LDIwODdfNTMxMDA1MjcsMjA4N181MzEwMDUxNiwyMDg3XzUzMTAwNTIwLDIwODdfNTMxMDA1MzgsMjA4N181MzEwMDUzOSwyMDg3XzUzMTAwNTA0LDIwODFfenp3LTIyMkA1cHctNjdqLTk0diwyMDg3XzUzMTAwNTE1LDIwODFfMjIzLTIyMkA1cHctNjdyLW5kdiwyMDg3XzUzMTAwNTIyLDIwODFfenp3LTIyMkA1cHctNmQ4LWtwdiwyMDg3XzUzMTAwNTA3LDIwODdfNTMxMDA1MzEsMjA4MV8yMjMtMjIyQDVwdy02ZDktdGQ5LDIwODdfNTMxMDA1MTAsMjA4MV96enctMjIzQDVwdy02cHktdDVmLDIwODdfNTMxMDA1MzAsMjA4N181MzEwMDUyNSwyMDg3XzUzMTAwNTI4LDIwODdfNTMxMDA1MTciLCJjbGt1cmxhZmYiOjEsImNsa3VybGFmZl9wcmdpZCI6NzE1NzI1NTMsImNsa3VybHQiOjMsInVybCI6Imh0dHBzOi8vd3RiLWFwaS1odWIuc3dhdmVuLmNvbS93dGIvdjMvb3V0Ym91bmRfY2xpY2s/d3RiaWQ9NjhlNTU5NzE2MGE1MjJjNzRjYTBjNjcwXHUwMDI2bW9kdWxlPXd0Ylx1MDAyNnRvdWNocG9pbnQ9QVBJXHUwMDI2bGFuZz1cdTAwMjZzaWQ9MjE1M18yNDg4MTY2XHUwMDI2YXZwaWQ9MDA0NDcwMDAwNjgwMVx1MDAyNnByYz00Ljc5XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0xXHUwMDI2Y2xrdXJsYWZmX3ByZ2lkPTcxNTcyNTUzXHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249SUxcdTAwMjZ1bG9jX2NpdHk9Q2hpY2Fnb1x1MDAyNnVsb2NfemlwY29kZT02MDYwMlx1MDAyNnVsb2NfbGF0PTQxLjg4XHUwMDI2dWxvY19sbmc9LTg3LjYzXHUwMDI2dXJsPWFIUjBjSE02THk5M2QzY3VaRzl2Y21SaGMyZ3VZMjl0TDNCeWIyUjFZM1F2TURBd01EUTBOekF3TURBMk9EQSUyZmJXMWpiR2xrUFh0VFYwNHRRMHhKUkgxOE5qaGxOVFU1TnpFMk1HRTFNakpqTnpSallUQmpOamN3Sm1KMWMybHVaWE56WDJsa1BURXhPVEUzTmpjeEptMXpYMmxrUFRBd01EQTBORGN3TURBd05qZ3dKblYwYlY5emIzVnlZMlU5UjI5dloyeGxKblYwYlY5dFpXUnBkVzA5VUV4QkpuVjBiVjlqWVcxd1lXbG5iajF2Y21kaGJtbGpYM0J5YjJSMVkzUmZiR2x6ZEdsdVp5WmtaRjl6YVdNOWRYSndZMTlsTkdJeU56VXpOeTB5TldZekxUUmxZV0l0T0RRd1l5MWpNalZqTUdJeU1UUXlNamttZFhSdFgzTnZkWEpqWlQxTmFXdE5ZV3NtZFhSdFgyMWxaR2wxYlQxTmFXdE5ZV3NtZFhSdFgyTmhiWEJoYVdkdVBVTllYMVZUWDFCQlgwbExYMGxMWDA1V1ZGOURWVk5ZV0ZoZlgwTlNVMU5EVkY4clRXbHJUV0ZyWDBabFpXUSUzZFx1MDAyNnY9MTc5NzYxNjM1NDQxMFx1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1Wkc5dmNtUmhjMmd1WTI5dEwzQnliMlIxWTNRdk1EQXdNRFEwTnpBd01EQTJPREElMmZZblZ6YVc1bGMzTmZhV1E5TVRFNU1UYzJOekVtYlhOZmFXUTlNREF3TURRME56QXdNREEyT0RBbWRYUnRYM052ZFhKalpUMUhiMjluYkdVbWRYUnRYMjFsWkdsMWJUMVFURUVtZFhSdFgyTmhiWEJoYVdkdVBXOXlaMkZ1YVdOZmNISnZaSFZqZEY5c2FYTjBhVzVuSm1Sa1gzTnBZejExY25CalgyVTBZakkzTlRNM0xUSTFaak10TkdWaFlpMDROREJqTFdNeU5XTXdZakl4TkRJeU9TWjFkRzFmYzI5MWNtTmxQVTFwYTAxaGF5WjFkRzFmYldWa2FYVnRQVTFwYTAxaGF5WjFkRzFmWTJGdGNHRnBaMjQ5UTFoZlZWTmZVRUZmU1V0ZlNVdGZUbFpVWDBOVlUxaFlXRjlmUTFKVFUwTlVYeXROYVd0TllXdGZSbVZsWkElM2QlM2QiLCJsZWFkaWQiOiI1YjNjOGM5NWY4NmQ0NGI2YjY0Y2ZiZWNkZTQ5NWRmZCIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAwMDY4MDEtY2hpY2tlbi1kdW5rcy13aXRoLWNhcHJpLXN1bi1yb2FyaW4td2F0ZXJzLWZydWl0LXB1bmNoLWFuZC1uZXJkcy1mdW4tcGFjayIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDAwNjgwMS1jaGlja2VuLWR1bmtzLXdpdGgtY2Fwcmktc3VuLXJvYXJpbi13YXRlcnMtZnJ1aXQtcHVuY2gtYW5kLW5lcmRzLWZ1bi1wYWNrIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTcyZTI3MDAxNzgyZGJhYWI1YTAxIiwic19pZCI6IjZiMjU3MmUyNzAwMTc4MmRiYWFiNWEwMSJ9
                  - generic [ref=e109]:
                    - generic [ref=e110]: DoorDash
                    - img [ref=e111]
                - link "Food 4 Less (opens in a new window)" [ref=e113] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjM1NDQxMiIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAwMDY4MDEiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJkNGFkYjBkOS0zNGE5LTQwMmEtYTZmMi1mMGQ1NjQyYzNkYTQiLCJzaWQiOiIyMDgxX1dFQiIsInByYyI6IjMuNDkiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDAwNjgwMSIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6My44OSwiYXZnZGlzdCI6MTEuMDgsIm5icmVzIjozMiwibmJyZWZyZXQiOm51bGwsInNpZHMiOiIyMTUzXzI0ODgxNjYsMjA4MV9XRUIsMjY2X1dFQiwxMjg4X1dFQiwyMDMzX1dFQiw4NDlfV0VCLDIwODdfV0VCLDIyMjFfMTMwMDY3MTYtNmM5OS01OGUyLTk0YWQtYTdiYzhlZDI2NGY1LDIwODdfNTMxMDA1MDMsMjA4N181MzEwMDUwOCwyMDg3XzUzMTAwNTEyLDIwODdfNTMxMDA1MzQsMjA4N181MzEwMDUyNywyMDg3XzUzMTAwNTE2LDIwODdfNTMxMDA1MjAsMjA4N181MzEwMDUzOCwyMDg3XzUzMTAwNTM5LDIwODdfNTMxMDA1MDQsMjA4MV96enctMjIyQDVwdy02N2otOTR2LDIwODdfNTMxMDA1MTUsMjA4MV8yMjMtMjIyQDVwdy02N3ItbmR2LDIwODdfNTMxMDA1MjIsMjA4MV96enctMjIyQDVwdy02ZDgta3B2LDIwODdfNTMxMDA1MDcsMjA4N181MzEwMDUzMSwyMDgxXzIyMy0yMjJANXB3LTZkOS10ZDksMjA4N181MzEwMDUxMCwyMDgxX3p6dy0yMjNANXB3LTZweS10NWYsMjA4N181MzEwMDUzMCwyMDg3XzUzMTAwNTI1LDIwODdfNTMxMDA1MjgsMjA4N181MzEwMDUxNyIsImNsa3VybGFmZiI6MCwiY2xrdXJsYWZmX3ByZ2lkIjpudWxsLCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTIwODFfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDAwNjgwMVx1MDAyNnByYz0zLjQ5XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0wXHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249SUxcdTAwMjZ1bG9jX2NpdHk9Q2hpY2Fnb1x1MDAyNnVsb2NfemlwY29kZT02MDYwMlx1MDAyNnVsb2NfbGF0PTQxLjg4XHUwMDI2dWxvY19sbmc9LTg3LjYzXHUwMDI2dXJsPWFIUjBjSE02THk5M2QzY3VabTl2WkRSc1pYTnpMbU52YlM5d0wyeDFibU5vWVdKc1pYTXRZMmhwWTJ0bGJpMWtkVzVyY3kxM2FYUm9MV05oY0hKcExYTjFiaTFrY21sdWF5MXVaWEprY3kxallXNWtlUzFyYVdSekxXeDFibU5vTFcxbFlXd3RhMmwwTHpBd01EUTBOekF3TURBMk9EQSUyZmRYUnRYM052ZFhKalpUMXJjbUZtZEN0b1pXbHVlaVoxZEcxZmJXVmthWFZ0UFcxcGEyMWhhMTl5WldabGNuSmhiQ1oxZEcxZlkyRnRjR0ZwWjI0OVRIVnVZMmhoWW14bGN5c3RLMEZRU1NaMWRHMWZZMjl1ZEdWdWREMXNkVzVqYUdGaWJHVnpcdTAwMjZ2PTE3OTc2MTYzNTQ0MTBcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdVptOXZaRFJzWlhOekxtTnZiUzl3TDJ4MWJtTm9ZV0pzWlhNdFkyaHBZMnRsYmkxa2RXNXJjeTEzYVhSb0xXTmhjSEpwTFhOMWJpMWtjbWx1YXkxdVpYSmtjeTFqWVc1a2VTMXJhV1J6TFd4MWJtTm9MVzFsWVd3dGEybDBMekF3TURRME56QXdNREEyT0RBJTNkIiwibGVhZGlkIjoiMmVkN2YxMTZkNTdiNDczODkxNzBjOGRlZTkyZjA2ZTciLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMDA2ODAxLWNoaWNrZW4tZHVua3Mtd2l0aC1jYXByaS1zdW4tcm9hcmluLXdhdGVycy1mcnVpdC1wdW5jaC1hbmQtbmVyZHMtZnVuLXBhY2siLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAwMDY4MDEtY2hpY2tlbi1kdW5rcy13aXRoLWNhcHJpLXN1bi1yb2FyaW4td2F0ZXJzLWZydWl0LXB1bmNoLWFuZC1uZXJkcy1mdW4tcGFjayIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU3MmUyNzAwMTc4MmRiYWFiNWEwMSIsInNfaWQiOiI2YjI1NzJlMjcwMDE3ODJkYmFhYjVhMDEifQ==
                  - generic [ref=e115]:
                    - generic [ref=e116]: Food 4 Less
                    - img [ref=e117]
                - link "Hy-Vee (opens in a new window)" [ref=e119] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjM1NDQxMiIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAwMDY4MDEiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIwNzUxYjhiYi1kMzg2LTQ4ZWMtOWE5Yi1hM2MwMTM3OTNkYmEiLCJzaWQiOiIyNjZfV0VCIiwicHJjIjoiMy4yOSIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMDA2ODAxIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjozLjg5LCJhdmdkaXN0IjoxMS4wOCwibmJyZXMiOjMyLCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjIxNTNfMjQ4ODE2NiwyMDgxX1dFQiwyNjZfV0VCLDEyODhfV0VCLDIwMzNfV0VCLDg0OV9XRUIsMjA4N19XRUIsMjIyMV8xMzAwNjcxNi02Yzk5LTU4ZTItOTRhZC1hN2JjOGVkMjY0ZjUsMjA4N181MzEwMDUwMywyMDg3XzUzMTAwNTA4LDIwODdfNTMxMDA1MTIsMjA4N181MzEwMDUzNCwyMDg3XzUzMTAwNTI3LDIwODdfNTMxMDA1MTYsMjA4N181MzEwMDUyMCwyMDg3XzUzMTAwNTM4LDIwODdfNTMxMDA1MzksMjA4N181MzEwMDUwNCwyMDgxX3p6dy0yMjJANXB3LTY3ai05NHYsMjA4N181MzEwMDUxNSwyMDgxXzIyMy0yMjJANXB3LTY3ci1uZHYsMjA4N181MzEwMDUyMiwyMDgxX3p6dy0yMjJANXB3LTZkOC1rcHYsMjA4N181MzEwMDUwNywyMDg3XzUzMTAwNTMxLDIwODFfMjIzLTIyMkA1cHctNmQ5LXRkOSwyMDg3XzUzMTAwNTEwLDIwODFfenp3LTIyM0A1cHctNnB5LXQ1ZiwyMDg3XzUzMTAwNTMwLDIwODdfNTMxMDA1MjUsMjA4N181MzEwMDUyOCwyMDg3XzUzMTAwNTE3IiwiY2xrdXJsYWZmIjowLCJjbGt1cmxhZmZfcHJnaWQiOm51bGwsImNsa3VybHQiOjMsInVybCI6Imh0dHBzOi8vd3RiLWFwaS1odWIuc3dhdmVuLmNvbS93dGIvdjMvb3V0Ym91bmRfY2xpY2s/d3RiaWQ9NjhlNTU5NzE2MGE1MjJjNzRjYTBjNjcwXHUwMDI2bW9kdWxlPXd0Ylx1MDAyNnRvdWNocG9pbnQ9QVBJXHUwMDI2bGFuZz1cdTAwMjZzaWQ9MjY2X1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAwMDY4MDFcdTAwMjZwcmM9My4yOVx1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MFx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPUlMXHUwMDI2dWxvY19jaXR5PUNoaWNhZ29cdTAwMjZ1bG9jX3ppcGNvZGU9NjA2MDJcdTAwMjZ1bG9jX2xhdD00MS44OFx1MDAyNnVsb2NfbG5nPS04Ny42M1x1MDAyNnVybD1hSFIwY0hNNkx5OTNkM2N1YUhrdGRtVmxMbU52YlM5aGFYTnNaWE10YjI1c2FXNWxMM0F2TlRBeU9USSUyZmRYUnRYM052ZFhKalpUMXJjbUZtZEN0b1pXbHVlaVoxZEcxZmJXVmthWFZ0UFcxcGEyMWhhMTl5WldabGNuSmhiQ1oxZEcxZlkyRnRjR0ZwWjI0OVRIVnVZMmhoWW14bGN5c3RLMEZRU1NaMWRHMWZZMjl1ZEdWdWREMXNkVzVqYUdGaWJHVnpcdTAwMjZ2PTE3OTc2MTYzNTQ0MTBcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdWFIa3RkbVZsTG1OdmJTOWhhWE5zWlhNdGIyNXNhVzVsTDNBdk5UQXlPVEklM2QiLCJsZWFkaWQiOiI0M2ZiN2E4Y2QwYWI0ZTM1ODcxOGM3NmY4YjQzMDdkNyIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAwMDY4MDEtY2hpY2tlbi1kdW5rcy13aXRoLWNhcHJpLXN1bi1yb2FyaW4td2F0ZXJzLWZydWl0LXB1bmNoLWFuZC1uZXJkcy1mdW4tcGFjayIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDAwNjgwMS1jaGlja2VuLWR1bmtzLXdpdGgtY2Fwcmktc3VuLXJvYXJpbi13YXRlcnMtZnJ1aXQtcHVuY2gtYW5kLW5lcmRzLWZ1bi1wYWNrIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTcyZTI3MDAxNzgyZGJhYWI1YTAxIiwic19pZCI6IjZiMjU3MmUyNzAwMTc4MmRiYWFiNWEwMSJ9
                  - generic [ref=e121]:
                    - generic [ref=e122]: Hy-Vee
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
                      - button "281 reviews with 5 stars." [ref=e204] [cursor=pointer]:
                        - paragraph [ref=e205]:
                          - text: 5 stars
                          - generic [ref=e206]: stars
                        - generic [ref=e209]:
                          - text: "281"
                          - generic [ref=e210]: 281 reviews with 5 stars.
                      - button "50 reviews with 4 stars." [ref=e211] [cursor=pointer]:
                        - paragraph [ref=e212]:
                          - text: 4 stars
                          - generic [ref=e213]: stars
                        - generic [ref=e216]:
                          - text: "50"
                          - generic [ref=e217]: 50 reviews with 4 stars.
                      - button "30 reviews with 3 stars." [ref=e218] [cursor=pointer]:
                        - paragraph [ref=e219]:
                          - text: 3 stars
                          - generic [ref=e220]: stars
                        - generic [ref=e223]:
                          - text: "30"
                          - generic [ref=e224]: 30 reviews with 3 stars.
                      - button "19 reviews with 2 stars." [ref=e225] [cursor=pointer]:
                        - paragraph [ref=e226]:
                          - text: 2 stars
                          - generic [ref=e227]: stars
                        - generic [ref=e230]:
                          - text: "19"
                          - generic [ref=e231]: 19 reviews with 2 stars.
                      - button "22 reviews with 1 star." [ref=e232] [cursor=pointer]:
                        - paragraph [ref=e233]:
                          - text: 1 star
                          - generic [ref=e234]: stars
                        - generic [ref=e237]:
                          - text: "22"
                          - generic [ref=e238]: 22 reviews with 1 star.
                - region "Overall Rating" [ref=e240]:
                  - heading "Overall Rating" [level=3] [ref=e241]
                  - generic [ref=e243]:
                    - generic [ref=e244]: "4.4"
                    - button "4.4 out of 5 stars. Read 402 reviews for Lunchables Chicken Dunks with Capri Sun Roarin' Waters Fruit Punch and Nerds Fun Pack, 3.8 oz & 6 fl oz Package. This action will navigate to reviews." [ref=e245] [cursor=pointer]:
                      - generic [ref=e246]:
                        - generic [ref=e247]:
                          - img [ref=e248]
                          - img [ref=e250]
                          - img [ref=e252]
                          - img [ref=e254]
                          - img [ref=e256]
                        - text: 402 Reviews
            - generic [ref=e259]:
              - heading "Filter Reviews" [level=3] [ref=e260]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e263] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e265]
            - generic [ref=e270]:
              - status [ref=e271]
              - status [ref=e272]: 1 to 5 of 402 Reviews .
              - generic [ref=e273]:
                - generic [ref=e274]: 1 – 5 of 402 Reviews
                - generic [ref=e279]:
                  - generic [ref=e281]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e282] [cursor=pointer]:
                    - generic [ref=e284]: Most Recent
                  - img [ref=e286]
            - region "Reviews" [ref=e291]:
              - region "Fun and easy. 1 out of 5 Reviews, Ratings 5 out of 5." [ref=e292]:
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
                      - heading "Fun and easy" [level=3] [ref=e313]
                      - generic [ref=e315]:
                        - generic [ref=e317]:
                          - button "See ChristinaM profile." [disabled]: ChristinaM
                        - button "Received Free Product" [ref=e319] [cursor=pointer]:
                          - generic [ref=e320]:
                            - img [ref=e322]
                            - text: Received Free Product
                        - generic [ref=e332]: 4 days ago
                  - generic [ref=e334]:
                    - generic [ref=e335]: My 5 year old son really enjoyed this chicken dunks lunchable. I asked if he wanted me to heat up the nuggets and he said he wanted to try them cold. He said they were good cold which makes it an even easier grab and go lunch when on the run or at school. He has a hard time finishing big meals at lunch time so this is a great option for him and is easier for him to eat. He has since asked me to purchase this exact one again. The portion size and variety was perfect for an easily distracted and picky 5 year old!
                    - list [ref=e336]:
                      - listitem [ref=e337]:
                        - button "5 out of 5 stars. Fun and easy. Review photo 1. This action will open a modal dialog." [ref=e338] [cursor=pointer]:
                          - img "Review photo 1." [ref=e339]
                      - listitem [ref=e340]:
                        - button "5 out of 5 stars. Fun and easy. Review video 1 This action will open a modal dialog." [ref=e341] [cursor=pointer]:
                          - img "Review video 1" [ref=e342]
                          - img [ref=e344]
              - region "Easy and quick for a hungry toddler. 2 out of 5 Reviews, Ratings 4 out of 5." [ref=e347]:
                - generic [ref=e352]:
                  - generic [ref=e353]:
                    - img "4 out of 5 stars." [ref=e354]:
                      - generic [ref=e355]:
                        - img [ref=e356]
                        - img [ref=e358]
                        - img [ref=e360]
                        - img [ref=e362]
                        - img [ref=e364]
                      - generic [ref=e366]: 4 out of 5 stars.
                    - generic [ref=e367]:
                      - heading "Easy and quick for a hungry toddler" [level=3] [ref=e368]
                      - generic [ref=e370]:
                        - generic [ref=e372]:
                          - button "See KatV profile." [disabled]: KatV
                        - generic [ref=e374]: a month ago
                  - generic [ref=e377]: My youngest loves these, he doesn’t take them to school but will have them for after school or for quick meal nights! He loves these fact he gets a little snack at the end of his meal, he is always so excited about it.
              - region "They taste good and they’re nutritious. 3 out of 5 Reviews, Ratings 5 out of 5." [ref=e378]:
                - generic [ref=e383]:
                  - generic [ref=e384]:
                    - img "5 out of 5 stars." [ref=e385]:
                      - generic [ref=e386]:
                        - img [ref=e387]
                        - img [ref=e389]
                        - img [ref=e391]
                        - img [ref=e393]
                        - img [ref=e395]
                      - generic [ref=e397]: 5 out of 5 stars.
                    - generic [ref=e398]:
                      - heading "They taste good and they’re nutritious" [level=3] [ref=e399]
                      - generic [ref=e401]:
                        - generic [ref=e403]:
                          - button "See CeairraT profile." [disabled]: CeairraT
                        - generic [ref=e405]: a month ago
                  - generic [ref=e408]: These were so good my little nephews loved them . They are the perfect serving size. They were very nutritious and overall fresh and amazing for kids.!
              - region "Kids love. 4 out of 5 Reviews, Ratings 5 out of 5." [ref=e409]:
                - generic [ref=e414]:
                  - generic [ref=e415]:
                    - img "5 out of 5 stars." [ref=e416]:
                      - generic [ref=e417]:
                        - img [ref=e418]
                        - img [ref=e420]
                        - img [ref=e422]
                        - img [ref=e424]
                        - img [ref=e426]
                      - generic [ref=e428]: 5 out of 5 stars.
                    - generic [ref=e429]:
                      - heading "Kids love" [level=3] [ref=e430]
                      - generic [ref=e432]:
                        - generic [ref=e434]:
                          - button "See AmberS profile." [disabled]: AmberS
                        - generic [ref=e436]: a month ago
                  - generic [ref=e439]: Kids absolutely love it, super simple lunch for on the go, or when moms sick. Easy when you’re in a time crunch in the mornings and they decide they want a home lunch
              - region "Fast. 5 out of 5 Reviews, Ratings 3 out of 5." [ref=e440]:
                - generic [ref=e445]:
                  - generic [ref=e446]:
                    - img "3 out of 5 stars." [ref=e447]:
                      - generic [ref=e448]:
                        - img [ref=e449]
                        - img [ref=e451]
                        - img [ref=e453]
                        - img [ref=e455]
                        - img [ref=e457]
                      - generic [ref=e459]: 3 out of 5 stars.
                    - generic [ref=e460]:
                      - heading "Fast" [level=3] [ref=e461]
                      - generic [ref=e463]:
                        - generic [ref=e465]:
                          - button "See ChassityS profile." [disabled]: ChassityS
                        - generic [ref=e467]: 4 months ago
                  - generic [ref=e470]: Daughter loves these. So easy, makes a perfect snack and with the Capri sun included, can make a lunch too. Don't have to do anything but put it in the lunch box.
            - generic [ref=e471]:
              - status [ref=e472]
              - status [ref=e473]
              - generic [ref=e474]:
                - generic [ref=e475]: 1 – 5 of 402 Reviews
                - button "Previous Reviews" [disabled] [ref=e476]:
                  - generic [ref=e477]: Previous Reviews
                  - img [ref=e479]
                - button "Next Reviews" [ref=e485] [cursor=pointer]:
                  - generic [ref=e486]: Next Reviews
                  - img [ref=e488]
        - paragraph [ref=e494]:
          - time [ref=e495]: Updated September 08, 2026
    - contentinfo [ref=e496]:
      - generic [ref=e497]:
        - generic [ref=e498]:
          - generic [ref=e499]:
            - heading "Lunchables" [level=2] [ref=e500]
            - list [ref=e501]:
              - listitem [ref=e502]:
                - link "Home" [ref=e504] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e505]: Home
              - listitem [ref=e506]:
                - link "Kids Site" [ref=e508] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e509]: Kids Site
              - listitem [ref=e510]:
                - link "Parents Site" [ref=e512] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e513]: Parents Site
              - listitem [ref=e514]:
                - link "Contact Us (opens in a new window)" [ref=e516] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e517]: Contact Us
                  - img [ref=e518]
              - listitem [ref=e520]:
                - link "FAQ" [ref=e522] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e523]: FAQ
              - listitem [ref=e524]:
                - link "Product Locator (opens in a new window)" [ref=e526] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e527]: Product Locator
                  - img [ref=e528]
              - listitem [ref=e530]:
                - link "Join TasteVIP (opens in a new window)" [ref=e532] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e533]: Join TasteVIP
                  - img [ref=e534]
          - generic [ref=e536]:
            - heading "Our Products" [level=2] [ref=e537]
            - list [ref=e538]:
              - listitem [ref=e539]:
                - link "Products Hub" [ref=e541] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e542]: Products Hub
              - listitem [ref=e543]:
                - link "Dunkables" [ref=e545] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e546]: Dunkables
              - listitem [ref=e547]:
                - link "Grilled Cheesies" [ref=e549] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e550]: Grilled Cheesies
          - generic [ref=e551]:
            - heading "Our Company" [level=2] [ref=e552]
            - list [ref=e553]:
              - listitem [ref=e554]:
                - link "Corporate (opens in a new window)" [ref=e556] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e557]: Corporate
                  - img [ref=e558]
        - generic [ref=e561]:
          - heading "Follow Us" [level=2] [ref=e563]
          - list [ref=e564]:
            - listitem [ref=e565]:
              - link "TikTok (opens in a new window)" [ref=e566] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e567]
            - listitem [ref=e569]:
              - link "Instagram (opens in a new window)" [ref=e570] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e571]
            - listitem [ref=e575]:
              - link "Youtube (opens in a new window)" [ref=e576] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e577]
      - separator [ref=e580]
      - generic [ref=e581]:
        - paragraph [ref=e582]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e583]:
          - link "Terms and Conditions (opens in a new window)" [ref=e585] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e586]: Terms and Conditions
            - img [ref=e587]
          - link "Privacy Notice (opens in a new window)" [ref=e591] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e592]: Privacy Notice
            - img [ref=e593]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e597] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e598]: Do Not Sell or Share my Personal Information
            - img [ref=e599]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e603] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e604]: Limit the Use of My Sensitive Personal Information
            - img [ref=e605]
  - alert [ref=e607]
  - generic [ref=e608] [cursor=pointer]:
    - button "Cookies Settings" [ref=e610]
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