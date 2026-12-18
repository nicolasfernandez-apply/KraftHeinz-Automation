# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700103210-ham-american-with-chocolate-creme-cookies
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621353646&lang=en&opscode=9663&area=clientdom&pageid=e41360c7-4fb7-4879-a588-1843b496ac5d&iid=3adb160127cc481fa0feb61e610c5d79&reqpid=0044700103210%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1124&flush=1&s_ts=1797621352077&s_id=eca4242f-6439-44fb-b32e-19c565120d52&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621352933&lang=en&opscode=9663&area=main&pageid=e41360c7-4fb7-4879-a588-1843b496ac5d&iid=3adb160127cc481fa0feb61e610c5d79&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=410&flush=1&s_ts=1797621352077&s_id=eca4242f-6439-44fb-b32e-19c565120d52&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621354212&lang=en&opscode=9663&area=clientdom&pageid=e41360c7-4fb7-4879-a588-1843b496ac5d&iid=3adb160127cc481fa0feb61e610c5d79&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=1690&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797621352077&s_id=eca4242f-6439-44fb-b32e-19c565120d52&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797621352301&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies&url_pathname=%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies&pageId=e41360c7-4fb7-4879-a588-1843b496ac5d&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=eca4242f-6439-44fb-b32e-19c565120d52&s_ts=1797621352077&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies&flush=1  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621354212&lang=en&opscode=9663&area=clientdom&pageid=e41360c7-4fb7-4879-a588-1843b496ac5d&iid=3adb160127cc481fa0feb61e610c5d79&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=1690&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797621352077&s_id=eca4242f-6439-44fb-b32e-19c565120d52&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621353646&lang=en&opscode=9663&area=clientdom&pageid=e41360c7-4fb7-4879-a588-1843b496ac5d&iid=3adb160127cc481fa0feb61e610c5d79&reqpid=0044700103210%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1124&flush=1&s_ts=1797621352077&s_id=eca4242f-6439-44fb-b32e-19c565120d52&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621352935&lang=en&opscode=9663&area=main&pageid=e41360c7-4fb7-4879-a588-1843b496ac5d&iid=3adb160127cc481fa0feb61e610c5d79&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=312&cpus=4&intersectionObs=1&perf_appInit=211&memory=16&perf_conf=13&perf_ifr=82&perf_loader=85&perf_switch=16&perf_mount=37&perf_template=68&log=1&ts=412&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797621352077&s_id=eca4242f-6439-44fb-b32e-19c565120d52&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621352933&lang=en&opscode=9663&area=main&pageid=e41360c7-4fb7-4879-a588-1843b496ac5d&iid=3adb160127cc481fa0feb61e610c5d79&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=410&flush=1&s_ts=1797621352077&s_id=eca4242f-6439-44fb-b32e-19c565120d52&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103210-ham-american-with-chocolate-creme-cookies  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=DD0592CB75E24204AAB3A84994E60379&RedC=c.clarity.ms&MXFR=3364BBB325086327352CA38021086D40  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=DD0592CB75E24204AAB3A84994E60379&MUID=00CAF9EB69B061C6360FE1D8689D60A5  (network:image)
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
              - link "Ham & American with Chocolate Creme Cookies" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700103210-ham-american-with-chocolate-creme-cookies
                - paragraph [ref=e65]: Ham & American with Chocolate Creme Cookies
        - generic [ref=e66]:
          - img "Ham & American with Chocolate Creme Cookies" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Ham & American with Chocolate Creme Cookies" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.8 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.8"
                - button "Read 447 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (447)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 3.2 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - generic [ref=e100]:
                - link "Walmart (opens in a new window)" [ref=e101] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMTM1MjQwNiIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDMyMTAiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI1NDNiZDMxNC01MWMzLTRiZWYtOGQ4Zi03NzdjMjE2ZTc2OGIiLCJzaWQiOiIyNDVfV0VCIiwicHJjIjoiMS44NyIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTAzMjEwIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjI0LCJhdmdkaXN0Ijo1Ni41NSwibmJyZXMiOjEyLCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjI2NV9XRUIsMjA2NV9XRUIsMjE1M18xNzQ5MDI1LDIwODJfV0VCLDEyODhfV0VCLDIwOTFfV0VCLDI1N19XRUIsMjQ1X1dFQiwyNTdfMjMxNCwyNTdfODMwLDIwODJfenp3LTIyMkA1d2ItcnE5LWI4diwyMDgyX3p6dy0yMjdANXdiLXNkdy05ZnoiLCJjbGt1cmxhZmYiOjEsImNsa3VybGFmZl9wcmdpZCI6NzAzODgsImNsa3VybHQiOjMsInVybCI6Imh0dHBzOi8vd3RiLWFwaS1odWIuc3dhdmVuLmNvbS93dGIvdjMvb3V0Ym91bmRfY2xpY2s/d3RiaWQ9NjhlNTU5NzE2MGE1MjJjNzRjYTBjNjcwXHUwMDI2bW9kdWxlPXd0Ylx1MDAyNnRvdWNocG9pbnQ9QVBJXHUwMDI2bGFuZz1cdTAwMjZzaWQ9MjQ1X1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAxMDMyMTBcdTAwMjZwcmM9MS44N1x1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MVx1MDAyNmNsa3VybGFmZl9wcmdpZD03MDM4OFx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPU9SXHUwMDI2dWxvY19jaXR5PUJvYXJkbWFuXHUwMDI2dWxvY196aXBjb2RlPTk3ODE4XHUwMDI2dWxvY19sYXQ9NDUuODRcdTAwMjZ1bG9jX2xuZz0tMTE5LjcwXHUwMDI2dXJsPWFIUjBjSE02THk5bmIzUnZMbmRoYkcxaGNuUXVZMjl0TDJNdk16a3lPRFEwTHpVMk5UY3dOaTg1TXpnelAzWmxhRDFoWm1ZbWMyOTFjbU5sYVdROWFXMXdYekF3TURBeE1URXhNakl5TWpNek16TTBOQ1p6ZFdKSlpERTlOamhsTlRVNU56RTJNR0UxTWpKak56UmpZVEJqTmpjd0puTjFZa2xrTWoxN1UxZE9MVXhGUVVSSlJIMG1jM1ZpU1dRelBUQXdORFEzTURBeE1ETXlNVEFtYzNWaVNXUTBQWHRUVjA0dFEweEpSSDBtZFQxb2RIUndjeVV6WVNVeVppVXlabmQzZHk1M1lXeHRZWEowTG1OdmJTVXlabWx3SlRKbVRIVnVZMmhoWW14bGN5MUlZVzB0UVcxbGNtbGpZVzR0ZDJsMGFDMURhRzlqYjJ4aGRHVXRRM0psYldVdFEyOXZhMmxsY3kwekxUSXRiM290VUdGamF5VXlaakl5T1RZMk9URTBNQ1V6Wm1acGJIUmxjbk1sTTJRbE5XSWxNalUzUWlVeU1tbHVkR1Z1ZENVeU1pVXpZU1V5TW5KbGRHRnBiR1Z5SlRJeUpUSmpKVEl5ZG1Gc2RXVnpKVEl5SlROaEpUVmlKVEl5VjJGc2JXRnlkQ1V5TWlVMVpDVXlOVGRFSlRWa1x1MDAyNnY9MTc5NzYyMTM1MjQwNVx1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1ZDJGc2JXRnlkQzVqYjIwdmFYQXZUSFZ1WTJoaFlteGxjeTFJWVcwdFFXMWxjbWxqWVc0dGQybDBhQzFEYUc5amIyeGhkR1V0UTNKbGJXVXRRMjl2YTJsbGN5MHpMVEl0YjNvdFVHRmpheTh5TWprMk5qa3hOREElMmZabWxzZEdWeWN6MWJKVGRDSW1sdWRHVnVkQ0k2SW5KbGRHRnBiR1Z5SWl3aWRtRnNkV1Z6SWpwYklsZGhiRzFoY25RaVhTVTNSRjAlM2QiLCJsZWFkaWQiOiI3NDk5YjcyOTZlZDc0NmZkYjVhNTY5NzU2YWMwZGM3ZiIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDMyMTAtaGFtLWFtZXJpY2FuLXdpdGgtY2hvY29sYXRlLWNyZW1lLWNvb2tpZXMiLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDMyMTAtaGFtLWFtZXJpY2FuLXdpdGgtY2hvY29sYXRlLWNyZW1lLWNvb2tpZXMiLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI1ODY2ODQ4MTMzNWIzNmIwNWZlM2UiLCJzX2lkIjoiNmIyNTg2Njg0ODEzMzViMzZiMDVmZTNlIn0=
                  - generic [ref=e103]:
                    - generic [ref=e104]: Walmart
                    - img [ref=e105]
                - link "Amazon (opens in a new window)" [ref=e107] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMTM1MjQwNiIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDMyMTAiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI1ZmNjMjFkZi03MmFjLTQzMTYtYTViZS05ODI3YjE5MWRmYTciLCJzaWQiOiIyNjVfV0VCIiwicHJjIjoiMS44NyIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTAzMjEwIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjI0LCJhdmdkaXN0Ijo1Ni41NSwibmJyZXMiOjEyLCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjI2NV9XRUIsMjA2NV9XRUIsMjE1M18xNzQ5MDI1LDIwODJfV0VCLDEyODhfV0VCLDIwOTFfV0VCLDI1N19XRUIsMjQ1X1dFQiwyNTdfMjMxNCwyNTdfODMwLDIwODJfenp3LTIyMkA1d2ItcnE5LWI4diwyMDgyX3p6dy0yMjdANXdiLXNkdy05ZnoiLCJjbGt1cmxhZmYiOjEsImNsa3VybGFmZl9wcmdpZCI6MTIzLCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTI2NV9XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMTAzMjEwXHUwMDI2cHJjPTEuODdcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTFcdTAwMjZjbGt1cmxhZmZfcHJnaWQ9MTIzXHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249T1JcdTAwMjZ1bG9jX2NpdHk9Qm9hcmRtYW5cdTAwMjZ1bG9jX3ppcGNvZGU9OTc4MThcdTAwMjZ1bG9jX2xhdD00NS44NFx1MDAyNnVsb2NfbG5nPS0xMTkuNzBcdTAwMjZ1cmw9YUhSMGNITTZMeTkzZDNjdVlXMWhlbTl1TG1OdmJTOWtjQzlDTUVJMldGSXhORkJSUDNSaFp6MG1kR2c5TVdkd0ptMDlRVlJXVUVSTFNVdFlNRVJGVWclM2QlM2RcdTAwMjZ2PTE3OTc2MjEzNTI0MDVcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdVlXMWhlbTl1TG1OdmJTOWtjQzlDTUVJMldGSXhORkJSUDNSb1BURm5jQ1p0UFVGVVZsQkVTMGxMV0RCRVJWSSUzZCIsImxlYWRpZCI6IjEyYzRmYjg0ZjE2MjQ5MzhhZDI4NTRhYzc3M2RhNTZmIiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMzIxMC1oYW0tYW1lcmljYW4td2l0aC1jaG9jb2xhdGUtY3JlbWUtY29va2llcyIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMzIxMC1oYW0tYW1lcmljYW4td2l0aC1jaG9jb2xhdGUtY3JlbWUtY29va2llcyIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU4NjY4NDgxMzM1YjM2YjA1ZmUzZSIsInNfaWQiOiI2YjI1ODY2ODQ4MTMzNWIzNmIwNWZlM2UifQ==
                  - generic [ref=e109]:
                    - generic [ref=e110]: Amazon
                    - img [ref=e111]
                - link "DoorDash (opens in a new window)" [ref=e113] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMTM1MjQwNiIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDMyMTAiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJlOGE4YjQzNC0wMDcyLTQ4NzUtOGJkZC05ZmViNTNhMDY3MjgiLCJzaWQiOiIyMTUzXzE3NDkwMjUiLCJwcmMiOiIzLjQ5IiwicHJjX2N1cnJlbmN5IjoiVVNEIiwiZGlzdCI6IjAuMDAiLCJkbHYiOiJIRCIsInF0IjoxLCJpc19idW5kbGUiOm51bGwsImF2cGlkcyI6bnVsbCwiYXZfYXB1aWRzIjpudWxsLCJhdnBpZCI6IjAwNDQ3MDAxMDMyMTAiLCJhdl9hcHVpZCI6bnVsbCwiYXZncGMiOjIuMjQsImF2Z2Rpc3QiOjU2LjU1LCJuYnJlcyI6MTIsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDY1X1dFQiwyMTUzXzE3NDkwMjUsMjA4Ml9XRUIsMTI4OF9XRUIsMjA5MV9XRUIsMjU3X1dFQiwyNDVfV0VCLDI1N18yMzE0LDI1N184MzAsMjA4Ml96enctMjIyQDV3Yi1ycTktYjh2LDIwODJfenp3LTIyN0A1d2Itc2R3LTlmeiIsImNsa3VybGFmZiI6MSwiY2xrdXJsYWZmX3ByZ2lkIjo3MTU3MjU1MywiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yMTUzXzE3NDkwMjVcdTAwMjZhdnBpZD0wMDQ0NzAwMTAzMjEwXHUwMDI2cHJjPTMuNDlcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTFcdTAwMjZjbGt1cmxhZmZfcHJnaWQ9NzE1NzI1NTNcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1PUlx1MDAyNnVsb2NfY2l0eT1Cb2FyZG1hblx1MDAyNnVsb2NfemlwY29kZT05NzgxOFx1MDAyNnVsb2NfbGF0PTQ1Ljg0XHUwMDI2dWxvY19sbmc9LTExOS43MFx1MDAyNnVybD1hSFIwY0hNNkx5OTNkM2N1Wkc5dmNtUmhjMmd1WTI5dEwzQnliMlIxWTNRdk9EZzJNekF6TXpFJTJmYlcxamJHbGtQWHRUVjA0dFEweEpSSDE4TmpobE5UVTVOekUyTUdFMU1qSmpOelJqWVRCak5qY3dKbUoxYzJsdVpYTnpYMmxrUFRZNU56UXlOeVp0YzE5cFpEMDRPRFl6TURNek1TWjFkRzFmYzI5MWNtTmxQVWR2YjJkc1pTWjFkRzFmYldWa2FYVnRQVkJNUVNaMWRHMWZZMkZ0Y0dGcFoyNDliM0puWVc1cFkxOXdjbTlrZFdOMFgyeHBjM1JwYm1jbVpHUmZjMmxqUFhWeWNHTmZZalJoT1dJeE1UUXRZalExWVMwMFpqYzVMVGc0WldZdE1UYzVPREF4WWpNek1XRXpKblYwYlY5emIzVnlZMlU5VFdsclRXRnJKblYwYlY5dFpXUnBkVzA5VFdsclRXRnJKblYwYlY5allXMXdZV2xuYmoxRFdGOVZVMTlRUVY5SlMxOUpTMTlPVmxSZlExVlRXRmhZWDE5RFVsTlRRMVJmSzAxcGEwMWhhMTlHWldWa1x1MDAyNnY9MTc5NzYyMTM1MjQwNVx1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1Wkc5dmNtUmhjMmd1WTI5dEwzQnliMlIxWTNRdk9EZzJNekF6TXpFJTJmWW5WemFXNWxjM05mYVdROU5qazNOREkzSm0xelgybGtQVGc0TmpNd016TXhKblYwYlY5emIzVnlZMlU5UjI5dloyeGxKblYwYlY5dFpXUnBkVzA5VUV4QkpuVjBiVjlqWVcxd1lXbG5iajF2Y21kaGJtbGpYM0J5YjJSMVkzUmZiR2x6ZEdsdVp5WmtaRjl6YVdNOWRYSndZMTlpTkdFNVlqRXhOQzFpTkRWaExUUm1Oemt0T0RobFppMHhOems0TURGaU16TXhZVE1tZFhSdFgzTnZkWEpqWlQxTmFXdE5ZV3NtZFhSdFgyMWxaR2wxYlQxTmFXdE5ZV3NtZFhSdFgyTmhiWEJoYVdkdVBVTllYMVZUWDFCQlgwbExYMGxMWDA1V1ZGOURWVk5ZV0ZoZlgwTlNVMU5EVkY4clRXbHJUV0ZyWDBabFpXUSUzZCIsImxlYWRpZCI6ImJkNjY0ZGUyYTM5ZTQ3YWViZmE4ZDg2MjMyMjE0OThjIiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMzIxMC1oYW0tYW1lcmljYW4td2l0aC1jaG9jb2xhdGUtY3JlbWUtY29va2llcyIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMzIxMC1oYW0tYW1lcmljYW4td2l0aC1jaG9jb2xhdGUtY3JlbWUtY29va2llcyIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU4NjY4NDgxMzM1YjM2YjA1ZmUzZSIsInNfaWQiOiI2YjI1ODY2ODQ4MTMzNWIzNmIwNWZlM2UifQ==
                  - generic [ref=e115]:
                    - generic [ref=e116]: DoorDash
                    - img [ref=e117]
                - link "Dollar General (opens in a new window)" [ref=e119] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMTM1MjQwNiIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDMyMTAiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI0MTBmNTg4Yi0yNmZhLTRiMzYtYWJkZS1mMjM0NTRiNDZlM2IiLCJzaWQiOiIyMDY1X1dFQiIsInByYyI6IjIuNjUiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDEwMzIxMCIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6Mi4yNCwiYXZnZGlzdCI6NTYuNTUsIm5icmVzIjoxMiwibmJyZWZyZXQiOm51bGwsInNpZHMiOiIyNjVfV0VCLDIwNjVfV0VCLDIxNTNfMTc0OTAyNSwyMDgyX1dFQiwxMjg4X1dFQiwyMDkxX1dFQiwyNTdfV0VCLDI0NV9XRUIsMjU3XzIzMTQsMjU3XzgzMCwyMDgyX3p6dy0yMjJANXdiLXJxOS1iOHYsMjA4Ml96enctMjI3QDV3Yi1zZHctOWZ6IiwiY2xrdXJsYWZmIjowLCJjbGt1cmxhZmZfcHJnaWQiOm51bGwsImNsa3VybHQiOjMsInVybCI6Imh0dHBzOi8vd3RiLWFwaS1odWIuc3dhdmVuLmNvbS93dGIvdjMvb3V0Ym91bmRfY2xpY2s/d3RiaWQ9NjhlNTU5NzE2MGE1MjJjNzRjYTBjNjcwXHUwMDI2bW9kdWxlPXd0Ylx1MDAyNnRvdWNocG9pbnQ9QVBJXHUwMDI2bGFuZz1cdTAwMjZzaWQ9MjA2NV9XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMTAzMjEwXHUwMDI2cHJjPTIuNjVcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTBcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1PUlx1MDAyNnVsb2NfY2l0eT1Cb2FyZG1hblx1MDAyNnVsb2NfemlwY29kZT05NzgxOFx1MDAyNnVsb2NfbGF0PTQ1Ljg0XHUwMDI2dWxvY19sbmc9LTExOS43MFx1MDAyNnVybD1hSFIwY0hNNkx5OTNkM2N1Wkc5c2JHRnlaMlZ1WlhKaGJDNWpiMjB2Y0M5c2RXNWphR0ZpYkdWekxXaGhiUzBtTFdGdFpYSnBZMkZ1TFhkcGRHZ3RZMmh2WTI5c1lYUmxMV055WlcxbExXTnZiMnRwWlhNdGIzb3RjR0ZqYXk4ME5EY3dNREV3TXpJeE1EOTFkRzFmYzI5MWNtTmxQV3R5WVdaMEsyaGxhVzU2Sm5WMGJWOXRaV1JwZFcwOWJXbHJiV0ZyWDNKbFptVnljbUZzSm5WMGJWOWpZVzF3WVdsbmJqMU1kVzVqYUdGaWJHVnpLeTByUVZCSkpuVjBiVjlqYjI1MFpXNTBQV3gxYm1Ob1lXSnNaWE0lM2RcdTAwMjZ2PTE3OTc2MjEzNTI0MDVcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdVpHOXNiR0Z5WjJWdVpYSmhiQzVqYjIwdmNDOXNkVzVqYUdGaWJHVnpMV2hoYlMwbUxXRnRaWEpwWTJGdUxYZHBkR2d0WTJodlkyOXNZWFJsTFdOeVpXMWxMV052YjJ0cFpYTXRiM290Y0dGamF5ODBORGN3TURFd016SXhNQSUzZCUzZCIsImxlYWRpZCI6IjA2YjJiZWUwZmU4NjRhYjFiZmIzMDAzN2EwNjU2NDg4IiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMzIxMC1oYW0tYW1lcmljYW4td2l0aC1jaG9jb2xhdGUtY3JlbWUtY29va2llcyIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMzIxMC1oYW0tYW1lcmljYW4td2l0aC1jaG9jb2xhdGUtY3JlbWUtY29va2llcyIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU4NjY4NDgxMzM1YjM2YjA1ZmUzZSIsInNfaWQiOiI2YjI1ODY2ODQ4MTMzNWIzNmIwNWZlM2UifQ==
                  - generic [ref=e121]:
                    - generic [ref=e122]: Dollar General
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
                      - button "371 reviews with 5 stars." [ref=e204] [cursor=pointer]:
                        - paragraph [ref=e205]:
                          - text: 5 stars
                          - generic [ref=e206]: stars
                        - generic [ref=e209]:
                          - text: "371"
                          - generic [ref=e210]: 371 reviews with 5 stars.
                      - button "50 reviews with 4 stars." [ref=e211] [cursor=pointer]:
                        - paragraph [ref=e212]:
                          - text: 4 stars
                          - generic [ref=e213]: stars
                        - generic [ref=e216]:
                          - text: "50"
                          - generic [ref=e217]: 50 reviews with 4 stars.
                      - button "20 reviews with 3 stars." [ref=e218] [cursor=pointer]:
                        - paragraph [ref=e219]:
                          - text: 3 stars
                          - generic [ref=e220]: stars
                        - generic [ref=e223]:
                          - text: "20"
                          - generic [ref=e224]: 20 reviews with 3 stars.
                      - button "6 reviews with 2 stars." [ref=e225] [cursor=pointer]:
                        - paragraph [ref=e226]:
                          - text: 2 stars
                          - generic [ref=e227]: stars
                        - generic [ref=e230]:
                          - text: "6"
                          - generic [ref=e231]: 6 reviews with 2 stars.
                      - button "0 reviews with 1 star." [ref=e232] [cursor=pointer]:
                        - paragraph [ref=e233]:
                          - text: 1 star
                          - generic [ref=e234]: stars
                        - generic [ref=e236]:
                          - text: "0"
                          - generic [ref=e237]: 0 reviews with 1 star.
                - region "Overall Rating" [ref=e239]:
                  - heading "Overall Rating" [level=3] [ref=e240]
                  - generic [ref=e242]:
                    - generic [ref=e243]: "4.8"
                    - button "4.8 out of 5 stars. Read 447 reviews for Lunchables Ham & American with Chocolate Creme Cookies, 3.2 oz Pack. This action will navigate to reviews." [ref=e244] [cursor=pointer]:
                      - generic [ref=e245]:
                        - generic [ref=e246]:
                          - img [ref=e247]
                          - img [ref=e249]
                          - img [ref=e251]
                          - img [ref=e253]
                          - img [ref=e255]
                        - text: 447 Reviews
            - generic [ref=e258]:
              - heading "Filter Reviews" [level=3] [ref=e259]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e262] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e264]
            - generic [ref=e269]:
              - status [ref=e270]
              - status [ref=e271]: 1 to 5 of 447 Reviews .
              - generic [ref=e272]:
                - generic [ref=e273]: 1 – 5 of 447 Reviews
                - generic [ref=e278]:
                  - generic [ref=e280]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e281] [cursor=pointer]:
                    - generic [ref=e283]: Most Recent
                  - img [ref=e285]
            - region "Reviews" [ref=e290]:
              - region "Little ones love them. 1 out of 5 Reviews, Ratings 5 out of 5." [ref=e291]:
                - generic [ref=e296]:
                  - generic [ref=e297]:
                    - img "5 out of 5 stars." [ref=e298]:
                      - generic [ref=e299]:
                        - img [ref=e300]
                        - img [ref=e302]
                        - img [ref=e304]
                        - img [ref=e306]
                        - img [ref=e308]
                      - generic [ref=e310]: 5 out of 5 stars.
                    - generic [ref=e311]:
                      - heading "Little ones love them" [level=3] [ref=e312]
                      - generic [ref=e314]:
                        - generic [ref=e316]:
                          - button "See TonyaH profile." [disabled]: TonyaH
                        - generic [ref=e318]: 3 months ago
                  - generic [ref=e321]: My son loves these little snacks. He looks forward to trying different ones weekly. My older kids loved them as well. This is a safe go to snack for all ages.
              - region "Very practical.. 2 out of 5 Reviews, Ratings 4 out of 5." [ref=e322]:
                - generic [ref=e327]:
                  - generic [ref=e328]:
                    - img "4 out of 5 stars." [ref=e329]:
                      - generic [ref=e330]:
                        - img [ref=e331]
                        - img [ref=e333]
                        - img [ref=e335]
                        - img [ref=e337]
                        - img [ref=e339]
                      - generic [ref=e341]: 4 out of 5 stars.
                    - generic [ref=e342]:
                      - heading "Very practical." [level=3] [ref=e343]
                      - generic [ref=e345]:
                        - generic [ref=e347]:
                          - button "See MitziA profile." [disabled]: MitziA
                        - generic [ref=e349]: 4 months ago
                  - generic [ref=e352]: They taste great, and are very affordable. The packaging makes them excellent for taking on the go and grabbing a bite to satisfy your hunger. Kids love them.
              - region "Quick on the go kids lunch. 3 out of 5 Reviews, Ratings 4 out of 5." [ref=e353]:
                - generic [ref=e358]:
                  - generic [ref=e359]:
                    - img "4 out of 5 stars." [ref=e360]:
                      - generic [ref=e361]:
                        - img [ref=e362]
                        - img [ref=e364]
                        - img [ref=e366]
                        - img [ref=e368]
                        - img [ref=e370]
                      - generic [ref=e372]: 4 out of 5 stars.
                    - generic [ref=e373]:
                      - heading "Quick on the go kids lunch" [level=3] [ref=e374]
                      - generic [ref=e376]:
                        - generic [ref=e378]:
                          - button "See MeaganM profile." [disabled]: MeaganM
                        - button "Received Free Product" [ref=e380] [cursor=pointer]:
                          - generic [ref=e381]:
                            - img [ref=e383]
                            - text: Received Free Product
                        - generic [ref=e393]: 8 months ago
                  - generic [ref=e395]:
                    - generic [ref=e396]: My kids love these as part of their lunch or snack. Its not something for everyday but definitely a quick and easy thing to grab on the go when you dont have time to prep. If they eat it all, including the cookies, it is 310 calories. All the food is in its separate compartment if you have kids that don’t like their food touching. Tastes like the average lunchable.
                    - list [ref=e397]:
                      - listitem [ref=e398]:
                        - button "4 out of 5 stars. Quick on the go kids lunch. Review photo 1. This action will open a modal dialog." [ref=e399] [cursor=pointer]:
                          - img "Review photo 1." [ref=e400]
                      - listitem [ref=e401]:
                        - button "4 out of 5 stars. Quick on the go kids lunch. Review photo 2. This action will open a modal dialog." [ref=e402] [cursor=pointer]:
                          - img "Review photo 2." [ref=e403]
                      - listitem [ref=e404]:
                        - button "4 out of 5 stars. Quick on the go kids lunch. Review photo 3. This action will open a modal dialog." [ref=e405] [cursor=pointer]:
                          - img "Review photo 3." [ref=e406]
              - region "Tasty. 4 out of 5 Reviews, Ratings 5 out of 5." [ref=e407]:
                - generic [ref=e412]:
                  - generic [ref=e413]:
                    - img "5 out of 5 stars." [ref=e414]:
                      - generic [ref=e415]:
                        - img [ref=e416]
                        - img [ref=e418]
                        - img [ref=e420]
                        - img [ref=e422]
                        - img [ref=e424]
                      - generic [ref=e426]: 5 out of 5 stars.
                    - generic [ref=e427]:
                      - heading "Tasty" [level=3] [ref=e428]
                      - generic [ref=e430]:
                        - generic [ref=e432]:
                          - button "See JaimeC profile." [disabled]: JaimeC
                        - button "Received Free Product" [ref=e434] [cursor=pointer]:
                          - generic [ref=e435]:
                            - img [ref=e437]
                            - text: Received Free Product
                        - generic [ref=e447]: 9 months ago
                  - generic [ref=e449]:
                    - generic [ref=e450]: Lunchables Lunchables Ham & American Cracker Stackers with Chocolate Crème Cookies Snack Kit tastes great. Super convenient and delicious. Great snack on the go !
                    - list [ref=e451]:
                      - listitem [ref=e452]:
                        - button "5 out of 5 stars. Tasty. Review photo 1. This action will open a modal dialog." [ref=e453] [cursor=pointer]:
                          - img "Review photo 1." [ref=e454]
              - region "Ehhhh. 5 out of 5 Reviews, Ratings 3 out of 5." [ref=e455]:
                - generic [ref=e460]:
                  - generic [ref=e461]:
                    - img "3 out of 5 stars." [ref=e462]:
                      - generic [ref=e463]:
                        - img [ref=e464]
                        - img [ref=e466]
                        - img [ref=e468]
                        - img [ref=e470]
                        - img [ref=e472]
                      - generic [ref=e474]: 3 out of 5 stars.
                    - generic [ref=e475]:
                      - heading "Ehhhh" [level=3] [ref=e476]
                      - generic [ref=e478]:
                        - generic [ref=e480]:
                          - button "See ninjakitteh92_4679 profile." [disabled]: ninjakitteh92_4679
                        - button "Received Free Product" [ref=e482] [cursor=pointer]:
                          - generic [ref=e483]:
                            - img [ref=e485]
                            - text: Received Free Product
                        - generic [ref=e495]: 10 months ago
                  - generic [ref=e497]:
                    - generic [ref=e498]: Honestly? I like the cheese ham and crackers but the cookies? Big no. They're just gross, better off replacing them with an actual oreo. Lol so I don't think I'd recommend it.
                    - list [ref=e499]:
                      - listitem [ref=e500]:
                        - button "3 out of 5 stars. Ehhhh. Review photo 1. This action will open a modal dialog." [ref=e501] [cursor=pointer]:
                          - img "Review photo 1." [ref=e502]
            - generic [ref=e503]:
              - status [ref=e504]
              - status [ref=e505]
              - generic [ref=e506]:
                - generic [ref=e507]: 1 – 5 of 447 Reviews
                - button "Previous Reviews" [disabled] [ref=e508]:
                  - generic [ref=e509]: Previous Reviews
                  - img [ref=e511]
                - button "Next Reviews" [ref=e517] [cursor=pointer]:
                  - generic [ref=e518]: Next Reviews
                  - img [ref=e520]
        - paragraph [ref=e526]:
          - time [ref=e527]: Updated December 08, 2026
    - contentinfo [ref=e528]:
      - generic [ref=e529]:
        - generic [ref=e530]:
          - generic [ref=e531]:
            - heading "Lunchables" [level=2] [ref=e532]
            - list [ref=e533]:
              - listitem [ref=e534]:
                - link "Home" [ref=e536] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e537]: Home
              - listitem [ref=e538]:
                - link "Kids Site" [ref=e540] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e541]: Kids Site
              - listitem [ref=e542]:
                - link "Parents Site" [ref=e544] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e545]: Parents Site
              - listitem [ref=e546]:
                - link "Contact Us (opens in a new window)" [ref=e548] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e549]: Contact Us
                  - img [ref=e550]
              - listitem [ref=e552]:
                - link "FAQ" [ref=e554] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e555]: FAQ
              - listitem [ref=e556]:
                - link "Product Locator (opens in a new window)" [ref=e558] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e559]: Product Locator
                  - img [ref=e560]
              - listitem [ref=e562]:
                - link "Join TasteVIP (opens in a new window)" [ref=e564] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e565]: Join TasteVIP
                  - img [ref=e566]
          - generic [ref=e568]:
            - heading "Our Products" [level=2] [ref=e569]
            - list [ref=e570]:
              - listitem [ref=e571]:
                - link "Products Hub" [ref=e573] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e574]: Products Hub
              - listitem [ref=e575]:
                - link "Dunkables" [ref=e577] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e578]: Dunkables
              - listitem [ref=e579]:
                - link "Grilled Cheesies" [ref=e581] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e582]: Grilled Cheesies
          - generic [ref=e583]:
            - heading "Our Company" [level=2] [ref=e584]
            - list [ref=e585]:
              - listitem [ref=e586]:
                - link "Corporate (opens in a new window)" [ref=e588] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e589]: Corporate
                  - img [ref=e590]
        - generic [ref=e593]:
          - heading "Follow Us" [level=2] [ref=e595]
          - list [ref=e596]:
            - listitem [ref=e597]:
              - link "TikTok (opens in a new window)" [ref=e598] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e599]
            - listitem [ref=e601]:
              - link "Instagram (opens in a new window)" [ref=e602] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e603]
            - listitem [ref=e607]:
              - link "Youtube (opens in a new window)" [ref=e608] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e609]
      - separator [ref=e612]
      - generic [ref=e613]:
        - paragraph [ref=e614]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e615]:
          - link "Terms and Conditions (opens in a new window)" [ref=e617] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e618]: Terms and Conditions
            - img [ref=e619]
          - link "Privacy Notice (opens in a new window)" [ref=e623] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e624]: Privacy Notice
            - img [ref=e625]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e629] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e630]: Do Not Sell or Share my Personal Information
            - img [ref=e631]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e635] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e636]: Limit the Use of My Sensitive Personal Information
            - img [ref=e637]
  - alert [ref=e639]
  - generic [ref=e640] [cursor=pointer]:
    - button "Cookies Settings" [ref=e642]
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