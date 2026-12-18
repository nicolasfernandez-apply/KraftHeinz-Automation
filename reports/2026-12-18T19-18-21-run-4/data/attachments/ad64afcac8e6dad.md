# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700360026-light-bologna-american-with-chocolate-chip-cookies
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621435060&lang=en&opscode=9663&area=main&pageid=5f3c5946-8826-4f4d-827c-082d07d81fb2&iid=655eb8bcb1a84b718618ceea8220c2ac&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=872&flush=1&s_ts=1797621433833&s_id=bd7a8a29-d8d0-4ba3-a9d6-d78f6c17f60f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621435568&lang=en&opscode=9663&area=clientdom&pageid=5f3c5946-8826-4f4d-827c-082d07d81fb2&iid=655eb8bcb1a84b718618ceea8220c2ac&reqpid=0044700360026%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1381&flush=1&s_ts=1797621433833&s_id=bd7a8a29-d8d0-4ba3-a9d6-d78f6c17f60f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621436668&lang=en&opscode=9663&area=clientdom&pageid=5f3c5946-8826-4f4d-827c-082d07d81fb2&iid=655eb8bcb1a84b718618ceea8220c2ac&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2481&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797621433833&s_id=bd7a8a29-d8d0-4ba3-a9d6-d78f6c17f60f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=2CE3A8C77431436B9437DAB7BE6FAE53&RedC=c.clarity.ms&MXFR=293A39D18C53684A2CC321E288536613  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797621434122&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies&url_pathname=%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies&pageId=5f3c5946-8826-4f4d-827c-082d07d81fb2&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=bd7a8a29-d8d0-4ba3-a9d6-d78f6c17f60f&s_ts=1797621433833&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies&flush=1  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621436668&lang=en&opscode=9663&area=clientdom&pageid=5f3c5946-8826-4f4d-827c-082d07d81fb2&iid=655eb8bcb1a84b718618ceea8220c2ac&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2481&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797621433833&s_id=bd7a8a29-d8d0-4ba3-a9d6-d78f6c17f60f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621435568&lang=en&opscode=9663&area=clientdom&pageid=5f3c5946-8826-4f4d-827c-082d07d81fb2&iid=655eb8bcb1a84b718618ceea8220c2ac&reqpid=0044700360026%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1381&flush=1&s_ts=1797621433833&s_id=bd7a8a29-d8d0-4ba3-a9d6-d78f6c17f60f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621435063&lang=en&opscode=9663&area=main&pageid=5f3c5946-8826-4f4d-827c-082d07d81fb2&iid=655eb8bcb1a84b718618ceea8220c2ac&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=546&cpus=4&intersectionObs=1&perf_appInit=215&memory=16&perf_conf=13&perf_ifr=287&perf_loader=290&perf_switch=41&perf_mount=79&perf_template=54&log=1&ts=875&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797621433833&s_id=bd7a8a29-d8d0-4ba3-a9d6-d78f6c17f60f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621435060&lang=en&opscode=9663&area=main&pageid=5f3c5946-8826-4f4d-827c-082d07d81fb2&iid=655eb8bcb1a84b718618ceea8220c2ac&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=872&flush=1&s_ts=1797621433833&s_id=bd7a8a29-d8d0-4ba3-a9d6-d78f6c17f60f&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360026-light-bologna-american-with-chocolate-chip-cookies  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=2CE3A8C77431436B9437DAB7BE6FAE53&MUID=2881EA65E84B6EE92A85F256E9F16F66  (network:image)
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
              - link "Light Bologna & American with Chocolate Chip Cookies" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700360026-light-bologna-american-with-chocolate-chip-cookies
                - paragraph [ref=e65]: Light Bologna & American with Chocolate Chip Cookies
        - generic [ref=e66]:
          - img "Light Bologna & American with Chocolate Chip Cookies" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Light Bologna & American with Chocolate Chip Cookies" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.6 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.6"
                - button "Read 161 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (161)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 3.1 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - generic [ref=e100]:
                - link "Walmart (opens in a new window)" [ref=e101] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMTQzMzk1NCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjAwMjYiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJmYWUxYzNkZS0yN2M4LTQyMTgtOWZmZi04OGU3YThjZWQzNjgiLCJzaWQiOiIyNDVfV0VCIiwicHJjIjoiMS44NyIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMzYwMDI2IiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjQ4LCJhdmdkaXN0Ijo1Ny4yNSwibmJyZXMiOjgsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMTIyNl9XRUIsMjA4Ml9XRUIsMTI4OF9XRUIsMjA5MV9XRUIsMjA1MV9XRUIsMjQ1X1dFQiwyMDgyX3p6dy0yMjJANXdiLXJxOS1iOHYsMjA4Ml96enctMjI3QDV3Yi1zZHctOWZ6IiwiY2xrdXJsYWZmIjoxLCJjbGt1cmxhZmZfcHJnaWQiOjcwMzg4LCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTI0NV9XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMzYwMDI2XHUwMDI2cHJjPTEuODdcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTFcdTAwMjZjbGt1cmxhZmZfcHJnaWQ9NzAzODhcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1PUlx1MDAyNnVsb2NfY2l0eT1Cb2FyZG1hblx1MDAyNnVsb2NfemlwY29kZT05NzgxOFx1MDAyNnVsb2NfbGF0PTQ1Ljg0XHUwMDI2dWxvY19sbmc9LTExOS43MFx1MDAyNnVybD1hSFIwY0hNNkx5OW5iM1J2TG5kaGJHMWhjblF1WTI5dEwyTXZNemt5T0RRMEx6VTJOVGN3Tmk4NU16Z3pQM1psYUQxaFptWW1jMjkxY21ObGFXUTlhVzF3WHpBd01EQXhNVEV4TWpJeU1qTXpNek0wTkNaemRXSkpaREU5TmpobE5UVTVOekUyTUdFMU1qSmpOelJqWVRCak5qY3dKbk4xWWtsa01qMTdVMWRPTFV4RlFVUkpSSDBtYzNWaVNXUXpQVEF3TkRRM01EQXpOakF3TWpZbWMzVmlTV1EwUFh0VFYwNHRRMHhKUkgwbWRUMW9kSFJ3Y3lVellTVXlaaVV5Wm5kM2R5NTNZV3h0WVhKMExtTnZiU1V5Wm1sd0pUSm1USFZ1WTJoaFlteGxjeTFNYVdkb2RDMUNiMnh2WjI1aExVRnRaWEpwWTJGdUxYZHBkR2d0UTJodlkyOXNZWFJsTFVOb2FYQXRRMjl2YTJsbGN5MHpMVEV0YjNvdFVHRmpheVV5WmpFd05EVXlNamt6SlRObVptbHNkR1Z5Y3lVelpDVTFZaVV5TlRkQ0pUSXlhVzUwWlc1MEpUSXlKVE5oSlRJeWNtVjBZV2xzWlhJbE1qSWxNbU1sTWpKMllXeDFaWE1sTWpJbE0yRWxOV0lsTWpKWFlXeHRZWEowSlRJeUpUVmtKVEkxTjBRbE5XUSUzZFx1MDAyNnY9MTc5NzYyMTQzMzk1NFx1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1ZDJGc2JXRnlkQzVqYjIwdmFYQXZUSFZ1WTJoaFlteGxjeTFNYVdkb2RDMUNiMnh2WjI1aExVRnRaWEpwWTJGdUxYZHBkR2d0UTJodlkyOXNZWFJsTFVOb2FYQXRRMjl2YTJsbGN5MHpMVEV0YjNvdFVHRmpheTh4TURRMU1qSTVNejltYVd4MFpYSnpQVnNsTjBJaWFXNTBaVzUwSWpvaWNtVjBZV2xzWlhJaUxDSjJZV3gxWlhNaU9sc2lWMkZzYldGeWRDSmRKVGRFWFElM2QlM2QiLCJsZWFkaWQiOiJlNzMwODExOTlhMWM0YzdiODA2YTE4MWM3ODVmYmVjOSIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAzNjAwMjYtbGlnaHQtYm9sb2duYS1hbWVyaWNhbi13aXRoLWNob2NvbGF0ZS1jaGlwLWNvb2tpZXMiLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAzNjAwMjYtbGlnaHQtYm9sb2duYS1hbWVyaWNhbi13aXRoLWNob2NvbGF0ZS1jaGlwLWNvb2tpZXMiLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI1ODZiOWJlNWRmMzM2YTc4MWJlNjYiLCJzX2lkIjoiNmIyNTg2YjliZTVkZjMzNmE3ODFiZTY2In0=
                  - generic [ref=e103]:
                    - generic [ref=e104]: Walmart
                    - img [ref=e105]
                - link "Albertsons (opens in a new window)" [ref=e107] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMTQzMzk1NCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjAwMjYiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJmZWE1NTIyOC0xNjk5LTQ0MTUtODA1OC1lZWNmYjQ2MjJiNjYiLCJzaWQiOiIxMjI2X1dFQiIsInByYyI6IjIuMzkiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDM2MDAyNiIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6Mi40OCwiYXZnZGlzdCI6NTcuMjUsIm5icmVzIjo4LCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjEyMjZfV0VCLDIwODJfV0VCLDEyODhfV0VCLDIwOTFfV0VCLDIwNTFfV0VCLDI0NV9XRUIsMjA4Ml96enctMjIyQDV3Yi1ycTktYjh2LDIwODJfenp3LTIyN0A1d2Itc2R3LTlmeiIsImNsa3VybGFmZiI6MCwiY2xrdXJsYWZmX3ByZ2lkIjpudWxsLCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTEyMjZfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDM2MDAyNlx1MDAyNnByYz0yLjM5XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0wXHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249T1JcdTAwMjZ1bG9jX2NpdHk9Qm9hcmRtYW5cdTAwMjZ1bG9jX3ppcGNvZGU9OTc4MThcdTAwMjZ1bG9jX2xhdD00NS44NFx1MDAyNnVsb2NfbG5nPS0xMTkuNzBcdTAwMjZ1cmw9YUhSMGNITTZMeTkzZDNjdVlXeGlaWEowYzI5dWN5NWpiMjB2YzJodmNDOXdjbTlrZFdOMExXUmxkR0ZwYkhNdU1UZzROak13TURZd0xtaDBiV3clMmZkWFJ0WDNOdmRYSmpaVDFyY21GbWRDdG9aV2x1ZWlaMWRHMWZiV1ZrYVhWdFBXMXBhMjFoYTE5eVpXWmxjbkpoYkNaMWRHMWZZMkZ0Y0dGcFoyNDlUSFZ1WTJoaFlteGxjeXN0SzBGUVNTWjFkRzFmWTI5dWRHVnVkRDFzZFc1amFHRmliR1Z6XHUwMDI2dj0xNzk3NjIxNDMzOTU0XHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VZV3hpWlhKMGMyOXVjeTVqYjIwdmMyaHZjQzl3Y205a2RXTjBMV1JsZEdGcGJITXVNVGc0TmpNd01EWXdMbWgwYld3JTNkIiwibGVhZGlkIjoiM2UyM2ExMDk5NDNiNDQ3YmE5ZTc0MTk4MWI3MDBkYTYiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMzYwMDI2LWxpZ2h0LWJvbG9nbmEtYW1lcmljYW4td2l0aC1jaG9jb2xhdGUtY2hpcC1jb29raWVzIiwic191cmwiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMzYwMDI2LWxpZ2h0LWJvbG9nbmEtYW1lcmljYW4td2l0aC1jaG9jb2xhdGUtY2hpcC1jb29raWVzIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTg2YjliZTVkZjMzNmE3ODFiZTY2Iiwic19pZCI6IjZiMjU4NmI5YmU1ZGYzMzZhNzgxYmU2NiJ9
                  - generic [ref=e109]:
                    - generic [ref=e110]: Albertsons
                    - img [ref=e111]
                - link "Fred Meyer (opens in a new window)" [ref=e113] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMTQzMzk1NCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjAwMjYiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJiZjgxM2RjZS1lYzA0LTQ2ZWUtYTVkOS02NmNjZjE0MTY4ZWIiLCJzaWQiOiIyMDgyX1dFQiIsInByYyI6IjIuMTkiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDM2MDAyNiIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6Mi40OCwiYXZnZGlzdCI6NTcuMjUsIm5icmVzIjo4LCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjEyMjZfV0VCLDIwODJfV0VCLDEyODhfV0VCLDIwOTFfV0VCLDIwNTFfV0VCLDI0NV9XRUIsMjA4Ml96enctMjIyQDV3Yi1ycTktYjh2LDIwODJfenp3LTIyN0A1d2Itc2R3LTlmeiIsImNsa3VybGFmZiI6MCwiY2xrdXJsYWZmX3ByZ2lkIjpudWxsLCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTIwODJfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDM2MDAyNlx1MDAyNnByYz0yLjE5XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0wXHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249T1JcdTAwMjZ1bG9jX2NpdHk9Qm9hcmRtYW5cdTAwMjZ1bG9jX3ppcGNvZGU9OTc4MThcdTAwMjZ1bG9jX2xhdD00NS44NFx1MDAyNnVsb2NfbG5nPS0xMTkuNzBcdTAwMjZ1cmw9YUhSMGNITTZMeTkzZDNjdVpuSmxaRzFsZVdWeUxtTnZiUzl3TDJ4MWJtTm9ZV0pzWlhNdGJHbG5hSFF0WW05c2IyZHVZUzFoYldWeWFXTmhiaTFqYUdWbGMyVXRZM0poWTJ0bGNpMXpkR0ZqYTJWeWN5MXJhV1J6TFhOdVlXTnJMV3RwZEM4d01EQTBORGN3TURNMk1EQXlQM1YwYlY5emIzVnlZMlU5YTNKaFpuUXJhR1ZwYm5vbWRYUnRYMjFsWkdsMWJUMXRhV3R0WVd0ZmNtVm1aWEp5WVd3bWRYUnRYMk5oYlhCaGFXZHVQVXgxYm1Ob1lXSnNaWE1yTFN0QlVFa21kWFJ0WDJOdmJuUmxiblE5YkhWdVkyaGhZbXhsY3clM2QlM2RcdTAwMjZ2PTE3OTc2MjE0MzM5NTRcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdVpuSmxaRzFsZVdWeUxtTnZiUzl3TDJ4MWJtTm9ZV0pzWlhNdGJHbG5hSFF0WW05c2IyZHVZUzFoYldWeWFXTmhiaTFqYUdWbGMyVXRZM0poWTJ0bGNpMXpkR0ZqYTJWeWN5MXJhV1J6TFhOdVlXTnJMV3RwZEM4d01EQTBORGN3TURNMk1EQXkiLCJsZWFkaWQiOiI3ZjcwNTkzZWI5OTU0MmE0OGUxNmUwMjQyNjYwZjQ1OSIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAzNjAwMjYtbGlnaHQtYm9sb2duYS1hbWVyaWNhbi13aXRoLWNob2NvbGF0ZS1jaGlwLWNvb2tpZXMiLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAzNjAwMjYtbGlnaHQtYm9sb2duYS1hbWVyaWNhbi13aXRoLWNob2NvbGF0ZS1jaGlwLWNvb2tpZXMiLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI1ODZiOWJlNWRmMzM2YTc4MWJlNjYiLCJzX2lkIjoiNmIyNTg2YjliZTVkZjMzNmE3ODFiZTY2In0=
                  - generic [ref=e115]:
                    - generic [ref=e116]: Fred Meyer
                    - img [ref=e117]
                - link "Instacart (opens in a new window)" [ref=e119] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMTQzMzk1NCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjAwMjYiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI5NDRiNjY1Zi1kODc1LTQ3MmEtYWE2Zi0yMjM1MTRiZjYzODMiLCJzaWQiOiIxMjg4X1dFQiIsInByYyI6IjIuOTkiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDM2MDAyNiIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6Mi40OCwiYXZnZGlzdCI6NTcuMjUsIm5icmVzIjo4LCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjEyMjZfV0VCLDIwODJfV0VCLDEyODhfV0VCLDIwOTFfV0VCLDIwNTFfV0VCLDI0NV9XRUIsMjA4Ml96enctMjIyQDV3Yi1ycTktYjh2LDIwODJfenp3LTIyN0A1d2Itc2R3LTlmeiIsImNsa3VybGFmZiI6MSwiY2xrdXJsYWZmX3ByZ2lkIjoxMDA5NTgsImNsa3VybHQiOjMsInVybCI6Imh0dHBzOi8vd3RiLWFwaS1odWIuc3dhdmVuLmNvbS93dGIvdjMvb3V0Ym91bmRfY2xpY2s/d3RiaWQ9NjhlNTU5NzE2MGE1MjJjNzRjYTBjNjcwXHUwMDI2bW9kdWxlPXd0Ylx1MDAyNnRvdWNocG9pbnQ9QVBJXHUwMDI2bGFuZz1cdTAwMjZzaWQ9MTI4OF9XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMzYwMDI2XHUwMDI2cHJjPTIuOTlcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTFcdTAwMjZjbGt1cmxhZmZfcHJnaWQ9MTAwOTU4XHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249T1JcdTAwMjZ1bG9jX2NpdHk9Qm9hcmRtYW5cdTAwMjZ1bG9jX3ppcGNvZGU9OTc4MThcdTAwMjZ1bG9jX2xhdD00NS44NFx1MDAyNnVsb2NfbG5nPS0xMTkuNzBcdTAwMjZ1cmw9YUhSMGNITTZMeTlwYm5OMFlXTmhjblF1YjJ4dmFYbGlMbTVsZEM4M2JURXdXV2MlMmZjM1ZpU1dReFBUWTRaVFUxT1RjeE5qQmhOVEl5WXpjMFkyRXdZelkzTUNaemRXSkpaREk5ZTFOWFRpMU1SVUZFU1VSOUpuTjFZa2xrTXowd01EUTBOekF3TXpZd01ESTJKbk4xWWtsa05EMTdVMWRPTFVOTVNVUjlKblU5YUhSMGNITWxNMkVsTW1ZbE1tWjNkM2N1YVc1emRHRmpZWEowTG1OdmJTVXlabk4wYjNKbEpUSm1jSEp2WkhWamRITWxNbVl4TmpRd09UY3lOUSUzZCUzZFx1MDAyNnY9MTc5NzYyMTQzMzk1NFx1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1YVc1emRHRmpZWEowTG1OdmJTOXpkRzl5WlM5d2NtOWtkV04wY3k4eE5qUXdPVGN5TlElM2QlM2QiLCJsZWFkaWQiOiJiMGNkYjBhNDdlYmU0MzNmYTdlYmZmNGQ4ZjQ4MTI3NyIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAzNjAwMjYtbGlnaHQtYm9sb2duYS1hbWVyaWNhbi13aXRoLWNob2NvbGF0ZS1jaGlwLWNvb2tpZXMiLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAzNjAwMjYtbGlnaHQtYm9sb2duYS1hbWVyaWNhbi13aXRoLWNob2NvbGF0ZS1jaGlwLWNvb2tpZXMiLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI1ODZiOWJlNWRmMzM2YTc4MWJlNjYiLCJzX2lkIjoiNmIyNTg2YjliZTVkZjMzNmE3ODFiZTY2In0=
                  - generic [ref=e121]:
                    - generic [ref=e122]: Instacart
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
                      - button "119 reviews with 5 stars." [ref=e213] [cursor=pointer]:
                        - paragraph [ref=e214]:
                          - text: 5 stars
                          - generic [ref=e215]: stars
                        - generic [ref=e218]:
                          - text: "119"
                          - generic [ref=e219]: 119 reviews with 5 stars.
                      - button "29 reviews with 4 stars." [ref=e220] [cursor=pointer]:
                        - paragraph [ref=e221]:
                          - text: 4 stars
                          - generic [ref=e222]: stars
                        - generic [ref=e225]:
                          - text: "29"
                          - generic [ref=e226]: 29 reviews with 4 stars.
                      - button "9 reviews with 3 stars." [ref=e227] [cursor=pointer]:
                        - paragraph [ref=e228]:
                          - text: 3 stars
                          - generic [ref=e229]: stars
                        - generic [ref=e232]:
                          - text: "9"
                          - generic [ref=e233]: 9 reviews with 3 stars.
                      - button "3 reviews with 2 stars." [ref=e234] [cursor=pointer]:
                        - paragraph [ref=e235]:
                          - text: 2 stars
                          - generic [ref=e236]: stars
                        - generic [ref=e239]:
                          - text: "3"
                          - generic [ref=e240]: 3 reviews with 2 stars.
                      - button "1 review with 1 star." [ref=e241] [cursor=pointer]:
                        - paragraph [ref=e242]:
                          - text: 1 star
                          - generic [ref=e243]: stars
                        - generic [ref=e246]:
                          - text: "1"
                          - generic [ref=e247]: 1 review with 1 star.
                - region "Overall Rating" [ref=e249]:
                  - heading "Overall Rating" [level=3] [ref=e250]
                  - generic [ref=e252]:
                    - generic [ref=e253]: "4.6"
                    - button "4.6 out of 5 stars. Read 161 reviews for Lunchables Light Bologna & American with Chocolate Chip Cookies, 3.1 oz Pack. This action will navigate to reviews." [ref=e254] [cursor=pointer]:
                      - generic [ref=e255]:
                        - generic [ref=e256]:
                          - img [ref=e257]
                          - img [ref=e259]
                          - img [ref=e261]
                          - img [ref=e263]
                          - img [ref=e265]
                        - text: 161 Reviews
            - generic [ref=e268]:
              - heading "Filter Reviews" [level=3] [ref=e269]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e272] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e274]
            - generic [ref=e279]:
              - status [ref=e280]
              - status [ref=e281]: 1 to 5 of 161 Reviews .
              - generic [ref=e282]:
                - generic [ref=e283]: 1 – 5 of 161 Reviews
                - generic [ref=e288]:
                  - generic [ref=e290]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e291] [cursor=pointer]:
                    - generic [ref=e293]: Most Recent
                  - img [ref=e295]
            - region "Reviews" [ref=e300]:
              - region "Fun for Kids. 1 out of 5 Reviews, Ratings 4 out of 5." [ref=e301]:
                - generic [ref=e306]:
                  - generic [ref=e307]:
                    - img "4 out of 5 stars." [ref=e308]:
                      - generic [ref=e309]:
                        - img [ref=e310]
                        - img [ref=e312]
                        - img [ref=e314]
                        - img [ref=e316]
                        - img [ref=e318]
                      - generic [ref=e320]: 4 out of 5 stars.
                    - generic [ref=e321]:
                      - heading "Fun for Kids" [level=3] [ref=e322]
                      - generic [ref=e324]:
                        - generic [ref=e326]:
                          - button "See TinitaF profile." [disabled]: TinitaF
                        - button "Received Free Product" [ref=e328] [cursor=pointer]:
                          - generic [ref=e329]:
                            - img [ref=e331]
                            - text: Received Free Product
                        - generic [ref=e341]: 28 days ago
                  - generic [ref=e343]:
                    - generic [ref=e344]: It was good but I like the Ham and Turkey better, of course as having a kid he loves them because of the sweet treats, very convenient and it doesn't have an aroma just smells like meat and cheese keep it cold and assembly is fun as well build a sandwich
                    - list [ref=e345]:
                      - listitem [ref=e346]:
                        - button "4 out of 5 stars. Fun for Kids. Review photo 1. This action will open a modal dialog." [ref=e347] [cursor=pointer]:
                          - img "Review photo 1." [ref=e348]
              - region "Quick and easy on the go lunch/ snack!!. 2 out of 5 Reviews, Ratings 4 out of 5." [ref=e349]:
                - generic [ref=e354]:
                  - generic [ref=e355]:
                    - img "4 out of 5 stars." [ref=e356]:
                      - generic [ref=e357]:
                        - img [ref=e358]
                        - img [ref=e360]
                        - img [ref=e362]
                        - img [ref=e364]
                        - img [ref=e366]
                      - generic [ref=e368]: 4 out of 5 stars.
                    - generic [ref=e369]:
                      - heading "Quick and easy on the go lunch/ snack!!" [level=3] [ref=e370]
                      - generic [ref=e372]:
                        - generic [ref=e374]:
                          - button "See COurtneyR profile." [disabled]: COurtneyR
                        - button "Received Free Product" [ref=e376] [cursor=pointer]:
                          - generic [ref=e377]:
                            - img [ref=e379]
                            - text: Received Free Product
                        - generic [ref=e389]: 2 months ago
                  - generic [ref=e391]:
                    - generic [ref=e392]: The taste was there! This is sick a quick lunch or even a snack. Kids love these because they are yummy. The crackers has a crisp taste along with the cheddar cheese is good. The bologna is on the lighter side but still over all good. Oh the cookies are great!!
                    - list [ref=e393]:
                      - listitem [ref=e394]:
                        - button "4 out of 5 stars. Quick and easy on the go lunch/ snack!!. Review photo 1. This action will open a modal dialog." [ref=e395] [cursor=pointer]:
                          - img "Review photo 1." [ref=e396]
                      - listitem [ref=e397]:
                        - button "4 out of 5 stars. Quick and easy on the go lunch/ snack!!. Review photo 2. This action will open a modal dialog." [ref=e398] [cursor=pointer]:
                          - img "Review photo 2." [ref=e399]
                      - listitem [ref=e400]:
                        - button "4 out of 5 stars. Quick and easy on the go lunch/ snack!!. Review photo 3. This action will open a modal dialog." [ref=e401] [cursor=pointer]:
                          - img "Review photo 3." [ref=e402]
                      - listitem [ref=e403]:
                        - button "4 out of 5 stars. Quick and easy on the go lunch/ snack!!. Review photo 4. This action will open a modal dialog." [ref=e404] [cursor=pointer]:
                          - img "Review photo 4." [ref=e405]
                      - listitem [ref=e406]:
                        - button "4 out of 5 stars. Quick and easy on the go lunch/ snack!!. Review photo 5. This action will open a modal dialog." [ref=e407] [cursor=pointer]:
                          - img "Review photo 5." [ref=e408]
              - region "Great for adults too. 3 out of 5 Reviews, Ratings 4 out of 5." [ref=e409]:
                - generic [ref=e414]:
                  - generic [ref=e415]:
                    - img "4 out of 5 stars." [ref=e416]:
                      - generic [ref=e417]:
                        - img [ref=e418]
                        - img [ref=e420]
                        - img [ref=e422]
                        - img [ref=e424]
                        - img [ref=e426]
                      - generic [ref=e428]: 4 out of 5 stars.
                    - generic [ref=e429]:
                      - heading "Great for adults too" [level=3] [ref=e430]
                      - generic [ref=e432]:
                        - generic [ref=e434]:
                          - button "See ChristineT profile." [disabled]: ChristineT
                        - button "Received Free Product" [ref=e436] [cursor=pointer]:
                          - generic [ref=e437]:
                            - img [ref=e439]
                            - text: Received Free Product
                        - generic [ref=e449]: 2 months ago
                  - generic [ref=e451]:
                    - generic [ref=e452]: Who says adults can’t love lunchables! The size is great, especially paired with a fruit. The crackers aren’t my favorite, they taste most like an animal cracker than a cracker cracker. But this is great to have on hand to bring to work when you need something.
                    - list [ref=e453]:
                      - listitem [ref=e454]:
                        - button "4 out of 5 stars. Great for adults too. Review photo 1. This action will open a modal dialog." [ref=e455] [cursor=pointer]:
                          - img "Review photo 1." [ref=e456]
                      - listitem [ref=e457]:
                        - button "4 out of 5 stars. Great for adults too. Review photo 2. This action will open a modal dialog." [ref=e458] [cursor=pointer]:
                          - img "Review photo 2." [ref=e459]
              - region "Easy as pie. 4 out of 5 Reviews, Ratings 5 out of 5." [ref=e460]:
                - generic [ref=e465]:
                  - generic [ref=e466]:
                    - img "5 out of 5 stars." [ref=e467]:
                      - generic [ref=e468]:
                        - img [ref=e469]
                        - img [ref=e471]
                        - img [ref=e473]
                        - img [ref=e475]
                        - img [ref=e477]
                      - generic [ref=e479]: 5 out of 5 stars.
                    - generic [ref=e480]:
                      - heading "Easy as pie" [level=3] [ref=e481]
                      - generic [ref=e483]:
                        - generic [ref=e485]:
                          - button "See samiam1129 profile." [disabled]: samiam1129
                        - button "Received Free Product" [ref=e487] [cursor=pointer]:
                          - generic [ref=e488]:
                            - img [ref=e490]
                            - text: Received Free Product
                        - generic [ref=e500]: 10 months ago
                  - generic [ref=e502]:
                    - generic [ref=e503]: All my children love these lunchables!! It’s an easy go to snack or perfect for on the go or in a rush! Perfect little snack size for a kid and easy to clean up!
                    - list [ref=e504]:
                      - listitem [ref=e505]:
                        - button "5 out of 5 stars. Easy as pie. Review photo 1. This action will open a modal dialog." [ref=e506] [cursor=pointer]:
                          - img "Review photo 1." [ref=e507]
              - region "Tasty!. 5 out of 5 Reviews, Ratings 4 out of 5." [ref=e508]:
                - generic [ref=e513]:
                  - generic [ref=e514]:
                    - img "4 out of 5 stars." [ref=e515]:
                      - generic [ref=e516]:
                        - img [ref=e517]
                        - img [ref=e519]
                        - img [ref=e521]
                        - img [ref=e523]
                        - img [ref=e525]
                      - generic [ref=e527]: 4 out of 5 stars.
                    - generic [ref=e528]:
                      - heading "Tasty!" [level=3] [ref=e529]
                      - generic [ref=e531]:
                        - generic [ref=e533]:
                          - button "See florp36_4623 profile." [disabled]: florp36_4623
                        - generic [ref=e535]: 11 months ago
                  - generic [ref=e538]: It’s reliable and tasty, I usually use them a lot for the kiddos I nanny as a quick snack at parks and play dates. They’re in a container that is easy to eat and clean out of.
            - generic [ref=e539]:
              - status [ref=e540]
              - status [ref=e541]
              - generic [ref=e542]:
                - generic [ref=e543]: 1 – 5 of 161 Reviews
                - button "Previous Reviews" [disabled] [ref=e544]:
                  - generic [ref=e545]: Previous Reviews
                  - img [ref=e547]
                - button "Next Reviews" [ref=e553] [cursor=pointer]:
                  - generic [ref=e554]: Next Reviews
                  - img [ref=e556]
        - paragraph [ref=e562]:
          - time [ref=e563]: Updated September 08, 2026
    - contentinfo [ref=e564]:
      - generic [ref=e565]:
        - generic [ref=e566]:
          - generic [ref=e567]:
            - heading "Lunchables" [level=2] [ref=e568]
            - list [ref=e569]:
              - listitem [ref=e570]:
                - link "Home" [ref=e572] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e573]: Home
              - listitem [ref=e574]:
                - link "Kids Site" [ref=e576] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e577]: Kids Site
              - listitem [ref=e578]:
                - link "Parents Site" [ref=e580] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e581]: Parents Site
              - listitem [ref=e582]:
                - link "Contact Us (opens in a new window)" [ref=e584] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e585]: Contact Us
                  - img [ref=e586]
              - listitem [ref=e588]:
                - link "FAQ" [ref=e590] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e591]: FAQ
              - listitem [ref=e592]:
                - link "Product Locator (opens in a new window)" [ref=e594] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e595]: Product Locator
                  - img [ref=e596]
              - listitem [ref=e598]:
                - link "Join TasteVIP (opens in a new window)" [ref=e600] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e601]: Join TasteVIP
                  - img [ref=e602]
          - generic [ref=e604]:
            - heading "Our Products" [level=2] [ref=e605]
            - list [ref=e606]:
              - listitem [ref=e607]:
                - link "Products Hub" [ref=e609] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e610]: Products Hub
              - listitem [ref=e611]:
                - link "Dunkables" [ref=e613] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e614]: Dunkables
              - listitem [ref=e615]:
                - link "Grilled Cheesies" [ref=e617] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e618]: Grilled Cheesies
          - generic [ref=e619]:
            - heading "Our Company" [level=2] [ref=e620]
            - list [ref=e621]:
              - listitem [ref=e622]:
                - link "Corporate (opens in a new window)" [ref=e624] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e625]: Corporate
                  - img [ref=e626]
        - generic [ref=e629]:
          - heading "Follow Us" [level=2] [ref=e631]
          - list [ref=e632]:
            - listitem [ref=e633]:
              - link "TikTok (opens in a new window)" [ref=e634] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e635]
            - listitem [ref=e637]:
              - link "Instagram (opens in a new window)" [ref=e638] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e639]
            - listitem [ref=e643]:
              - link "Youtube (opens in a new window)" [ref=e644] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e645]
      - separator [ref=e648]
      - generic [ref=e649]:
        - paragraph [ref=e650]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e651]:
          - link "Terms and Conditions (opens in a new window)" [ref=e653] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e654]: Terms and Conditions
            - img [ref=e655]
          - link "Privacy Notice (opens in a new window)" [ref=e659] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e660]: Privacy Notice
            - img [ref=e661]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e665] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e666]: Do Not Sell or Share my Personal Information
            - img [ref=e667]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e671] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e672]: Limit the Use of My Sensitive Personal Information
            - img [ref=e673]
  - alert [ref=e675]
  - generic [ref=e676] [cursor=pointer]:
    - button "Cookies Settings" [ref=e678]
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