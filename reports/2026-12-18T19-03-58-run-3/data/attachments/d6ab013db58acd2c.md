# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700103197-chicken-dunks-with-chocolate-creme-cookies
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620617668&lang=en&opscode=9663&area=clientdom&pageid=d3619bc1-62b8-4b8d-91ca-6892a15cfb5f&iid=8c22b74882894644b1408dbe864b60b5&reqpid=0044700103197%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1385&flush=1&s_ts=1797620615775&s_id=20aafccd-68e4-48eb-b382-ce9ce0b5cc66&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620617144&lang=en&opscode=9663&area=main&pageid=d3619bc1-62b8-4b8d-91ca-6892a15cfb5f&iid=8c22b74882894644b1408dbe864b60b5&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=860&flush=1&s_ts=1797620615775&s_id=20aafccd-68e4-48eb-b382-ce9ce0b5cc66&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620618407&lang=en&opscode=9663&area=clientdom&pageid=d3619bc1-62b8-4b8d-91ca-6892a15cfb5f&iid=8c22b74882894644b1408dbe864b60b5&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2124&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620615775&s_id=20aafccd-68e4-48eb-b382-ce9ce0b5cc66&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=80FEB3FC63324C50A390EFC64149C6DD&RedC=c.clarity.ms&MXFR=0A19BE0A3DC9698B2C05A63939C9670F  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=80FEB3FC63324C50A390EFC64149C6DD&MUID=31249D6444F86B562D60855745B46A1A  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797620615860&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies&url_pathname=%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies&pageId=d3619bc1-62b8-4b8d-91ca-6892a15cfb5f&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=20aafccd-68e4-48eb-b382-ce9ce0b5cc66&s_ts=1797620615775&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies&flush=1  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620617146&lang=en&opscode=9663&area=main&pageid=d3619bc1-62b8-4b8d-91ca-6892a15cfb5f&iid=8c22b74882894644b1408dbe864b60b5&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=504&cpus=4&intersectionObs=1&perf_appInit=147&memory=16&perf_conf=17&perf_ifr=344&perf_loader=347&perf_switch=11&perf_mount=50&perf_template=25&log=1&ts=863&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620615775&s_id=20aafccd-68e4-48eb-b382-ce9ce0b5cc66&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620617144&lang=en&opscode=9663&area=main&pageid=d3619bc1-62b8-4b8d-91ca-6892a15cfb5f&iid=8c22b74882894644b1408dbe864b60b5&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=860&flush=1&s_ts=1797620615775&s_id=20aafccd-68e4-48eb-b382-ce9ce0b5cc66&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620618407&lang=en&opscode=9663&area=clientdom&pageid=d3619bc1-62b8-4b8d-91ca-6892a15cfb5f&iid=8c22b74882894644b1408dbe864b60b5&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2124&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620615775&s_id=20aafccd-68e4-48eb-b382-ce9ce0b5cc66&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620617668&lang=en&opscode=9663&area=clientdom&pageid=d3619bc1-62b8-4b8d-91ca-6892a15cfb5f&iid=8c22b74882894644b1408dbe864b60b5&reqpid=0044700103197%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1385&flush=1&s_ts=1797620615775&s_id=20aafccd-68e4-48eb-b382-ce9ce0b5cc66&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700103197-chicken-dunks-with-chocolate-creme-cookies  (network:image)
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
              - link "Chicken Dunks with Chocolate Creme Cookies" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700103197-chicken-dunks-with-chocolate-creme-cookies
                - paragraph [ref=e65]: Chicken Dunks with Chocolate Creme Cookies
        - generic [ref=e66]:
          - img "Chicken Dunks with Chocolate Creme Cookies" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Chicken Dunks with Chocolate Creme Cookies" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.4 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.4"
                - button "Read 246 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (246)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 4 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - generic [ref=e100]:
                - link "Walmart (opens in a new window)" [ref=e101] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDYxNTc3MSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDMxOTciLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJhMWE2OGVmMy0zZjIwLTRkNWYtYTY5Mi00MDJhMmUxODNmODkiLCJzaWQiOiIyNDVfV0VCIiwicHJjIjoiMS44NyIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTAzMTk3IiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjE2LCJhdmdkaXN0IjowLCJuYnJlcyI6NSwibmJyZWZyZXQiOm51bGwsInNpZHMiOiIyNjVfV0VCLDIwODFfV0VCLDEyODhfV0VCLDIwOTJfV0VCLDI0NV9XRUIiLCJjbGt1cmxhZmYiOjEsImNsa3VybGFmZl9wcmdpZCI6NzAzODgsImNsa3VybHQiOjMsInVybCI6Imh0dHBzOi8vd3RiLWFwaS1odWIuc3dhdmVuLmNvbS93dGIvdjMvb3V0Ym91bmRfY2xpY2s/d3RiaWQ9NjhlNTU5NzE2MGE1MjJjNzRjYTBjNjcwXHUwMDI2bW9kdWxlPXd0Ylx1MDAyNnRvdWNocG9pbnQ9QVBJXHUwMDI2bGFuZz1cdTAwMjZzaWQ9MjQ1X1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAxMDMxOTdcdTAwMjZwcmM9MS44N1x1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MVx1MDAyNmNsa3VybGFmZl9wcmdpZD03MDM4OFx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPUNBXHUwMDI2dWxvY19jaXR5PUNhbHBlbGxhXHUwMDI2dWxvY196aXBjb2RlPTk1NDE4XHUwMDI2dWxvY19sYXQ9MzkuMjNcdTAwMjZ1bG9jX2xuZz0tMTIzLjIwXHUwMDI2dXJsPWFIUjBjSE02THk5bmIzUnZMbmRoYkcxaGNuUXVZMjl0TDJNdk16a3lPRFEwTHpVMk5UY3dOaTg1TXpnelAzWmxhRDFoWm1ZbWMyOTFjbU5sYVdROWFXMXdYekF3TURBeE1URXhNakl5TWpNek16TTBOQ1p6ZFdKSlpERTlOamhsTlRVNU56RTJNR0UxTWpKak56UmpZVEJqTmpjd0puTjFZa2xrTWoxN1UxZE9MVXhGUVVSSlJIMG1jM1ZpU1dRelBUQXdORFEzTURBeE1ETXhPVGNtYzNWaVNXUTBQWHRUVjA0dFEweEpSSDBtZFQxb2RIUndjeVV6WVNVeVppVXlabmQzZHk1M1lXeHRZWEowTG1OdmJTVXlabWx3SlRKbVRIVnVZMmhoWW14bGN5MURhR2xqYTJWdUxVUjFibXR6TFV0cFpITXRUSFZ1WTJndFUyNWhZMnN0TkMxdmVpMVVjbUY1SlRKbU56QTVOVFUwTlRFMEpUTm1abWxzZEdWeWN5VXpaQ1UxWWlVM1lpVXlNbWx1ZEdWdWRDVXlNaVV6WVNVeU1uSmxkR0ZwYkdWeUpUSXlKVEpqSlRJeWRtRnNkV1Z6SlRJeUpUTmhKVFZpSlRJeVYyRnNiV0Z5ZENVeU1pVTFaQ1UzWkNVMVpBJTNkJTNkXHUwMDI2dj0xNzk3NjIwNjE1NzcwXHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VkMkZzYldGeWRDNWpiMjB2YVhBdlRIVnVZMmhoWW14bGN5MURhR2xqYTJWdUxVUjFibXR6TFV0cFpITXRUSFZ1WTJndFUyNWhZMnN0TkMxdmVpMVVjbUY1THpjd09UVTFORFV4TkQ5bWFXeDBaWEp6UFZ0N0ltbHVkR1Z1ZENJNkluSmxkR0ZwYkdWeUlpd2lkbUZzZFdWeklqcGJJbGRoYkcxaGNuUWlYWDFkIiwibGVhZGlkIjoiNGU1YzJiZjMxNWFhNDJjMzg1MTlmMjVkYjg3Y2QwM2YiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMTAzMTk3LWNoaWNrZW4tZHVua3Mtd2l0aC1jaG9jb2xhdGUtY3JlbWUtY29va2llcyIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMzE5Ny1jaGlja2VuLWR1bmtzLXdpdGgtY2hvY29sYXRlLWNyZW1lLWNvb2tpZXMiLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI1ODM4NzcwMDE3ODJkYmFhYjkwN2UiLCJzX2lkIjoiNmIyNTgzODc3MDAxNzgyZGJhYWI5MDdlIn0=
                  - generic [ref=e103]:
                    - generic [ref=e104]: Walmart
                    - img [ref=e105]
                - link "Amazon (opens in a new window)" [ref=e107] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDYxNTc3MSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDMxOTciLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJkNTBhZDI5Yi0yNzY2LTRiNGQtYmZiNi0wZTgyZWVjZGJlZGMiLCJzaWQiOiIyNjVfV0VCIiwicHJjIjoiMS44NyIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTAzMTk3IiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjE2LCJhdmdkaXN0IjowLCJuYnJlcyI6NSwibmJyZWZyZXQiOm51bGwsInNpZHMiOiIyNjVfV0VCLDIwODFfV0VCLDEyODhfV0VCLDIwOTJfV0VCLDI0NV9XRUIiLCJjbGt1cmxhZmYiOjEsImNsa3VybGFmZl9wcmdpZCI6MTIzLCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTI2NV9XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMTAzMTk3XHUwMDI2cHJjPTEuODdcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTFcdTAwMjZjbGt1cmxhZmZfcHJnaWQ9MTIzXHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249Q0FcdTAwMjZ1bG9jX2NpdHk9Q2FscGVsbGFcdTAwMjZ1bG9jX3ppcGNvZGU9OTU0MThcdTAwMjZ1bG9jX2xhdD0zOS4yM1x1MDAyNnVsb2NfbG5nPS0xMjMuMjBcdTAwMjZ1cmw9YUhSMGNITTZMeTkzZDNjdVlXMWhlbTl1TG1OdmJTOWtjQzlDTUVJMlYxZFNSMEpHUDNSaFp6MG1kR2c5TVdkd0ptMDlRVlJXVUVSTFNVdFlNRVJGVWclM2QlM2RcdTAwMjZ2PTE3OTc2MjA2MTU3NzBcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdVlXMWhlbTl1TG1OdmJTOWtjQzlDTUVJMlYxZFNSMEpHUDNSb1BURm5jQ1p0UFVGVVZsQkVTMGxMV0RCRVJWSSUzZCIsImxlYWRpZCI6ImIwMTM4OTZlMjIxNjQzYTc4OTZjMTY1MTI5NjdhYTMyIiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMzE5Ny1jaGlja2VuLWR1bmtzLXdpdGgtY2hvY29sYXRlLWNyZW1lLWNvb2tpZXMiLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDMxOTctY2hpY2tlbi1kdW5rcy13aXRoLWNob2NvbGF0ZS1jcmVtZS1jb29raWVzIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTgzODc3MDAxNzgyZGJhYWI5MDdlIiwic19pZCI6IjZiMjU4Mzg3NzAwMTc4MmRiYWFiOTA3ZSJ9
                  - generic [ref=e109]:
                    - generic [ref=e110]: Amazon
                    - img [ref=e111]
                - link "Food 4 Less (opens in a new window)" [ref=e113] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDYxNTc3MSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDMxOTciLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI2NDNkZGYyMC04ODRkLTQ1N2UtODY0OC0xODNjOTAxNDZiZDUiLCJzaWQiOiIyMDgxX1dFQiIsInByYyI6IjIuMjkiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDEwMzE5NyIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6Mi4xNiwiYXZnZGlzdCI6MCwibmJyZXMiOjUsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDgxX1dFQiwxMjg4X1dFQiwyMDkyX1dFQiwyNDVfV0VCIiwiY2xrdXJsYWZmIjowLCJjbGt1cmxhZmZfcHJnaWQiOm51bGwsImNsa3VybHQiOjMsInVybCI6Imh0dHBzOi8vd3RiLWFwaS1odWIuc3dhdmVuLmNvbS93dGIvdjMvb3V0Ym91bmRfY2xpY2s/d3RiaWQ9NjhlNTU5NzE2MGE1MjJjNzRjYTBjNjcwXHUwMDI2bW9kdWxlPXd0Ylx1MDAyNnRvdWNocG9pbnQ9QVBJXHUwMDI2bGFuZz1cdTAwMjZzaWQ9MjA4MV9XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMTAzMTk3XHUwMDI2cHJjPTIuMjlcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTBcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1DQVx1MDAyNnVsb2NfY2l0eT1DYWxwZWxsYVx1MDAyNnVsb2NfemlwY29kZT05NTQxOFx1MDAyNnVsb2NfbGF0PTM5LjIzXHUwMDI2dWxvY19sbmc9LTEyMy4yMFx1MDAyNnVybD1hSFIwY0hNNkx5OTNkM2N1Wm05dlpEUnNaWE56TG1OdmJTOXdMMngxYm1Ob1lXSnNaWE10WTJocFkydGxiaTFrZFc1cmN5MTNhWFJvTFdOb2IyTnZiR0YwWlMxamNtVnRaUzFqYjI5cmFXVnpMWEJoWTJzdk1EQXdORFEzTURBeE1ETXhPVDkxZEcxZmMyOTFjbU5sUFd0eVlXWjBLMmhsYVc1NkpuVjBiVjl0WldScGRXMDliV2xyYldGclgzSmxabVZ5Y21Gc0puVjBiVjlqWVcxd1lXbG5iajFNZFc1amFHRmliR1Z6S3kwclFWQkpKblYwYlY5amIyNTBaVzUwUFd4MWJtTm9ZV0pzWlhNJTNkXHUwMDI2dj0xNzk3NjIwNjE1NzcwXHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VabTl2WkRSc1pYTnpMbU52YlM5d0wyeDFibU5vWVdKc1pYTXRZMmhwWTJ0bGJpMWtkVzVyY3kxM2FYUm9MV05vYjJOdmJHRjBaUzFqY21WdFpTMWpiMjlyYVdWekxYQmhZMnN2TURBd05EUTNNREF4TURNeE9RJTNkJTNkIiwibGVhZGlkIjoiMDA5OGQyOTVlNzExNDE1YTg2ZmMyNzU0MzNhNDFiZTkiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMTAzMTk3LWNoaWNrZW4tZHVua3Mtd2l0aC1jaG9jb2xhdGUtY3JlbWUtY29va2llcyIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMzE5Ny1jaGlja2VuLWR1bmtzLXdpdGgtY2hvY29sYXRlLWNyZW1lLWNvb2tpZXMiLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI1ODM4NzcwMDE3ODJkYmFhYjkwN2UiLCJzX2lkIjoiNmIyNTgzODc3MDAxNzgyZGJhYWI5MDdlIn0=
                  - generic [ref=e115]:
                    - generic [ref=e116]: Food 4 Less
                    - img [ref=e117]
                - link "Instacart (opens in a new window)" [ref=e119] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDYxNTc3MSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDMxOTciLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJhMWY3Njc0NS0wYjY5LTQ1OTItYTM4YS05ZmZkODg5NTI1YzciLCJzaWQiOiIxMjg4X1dFQiIsInByYyI6IjEuOTkiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDEwMzE5NyIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6Mi4xNiwiYXZnZGlzdCI6MCwibmJyZXMiOjUsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDgxX1dFQiwxMjg4X1dFQiwyMDkyX1dFQiwyNDVfV0VCIiwiY2xrdXJsYWZmIjoxLCJjbGt1cmxhZmZfcHJnaWQiOjEwMDk1OCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0xMjg4X1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAxMDMxOTdcdTAwMjZwcmM9MS45OVx1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MVx1MDAyNmNsa3VybGFmZl9wcmdpZD0xMDA5NThcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1DQVx1MDAyNnVsb2NfY2l0eT1DYWxwZWxsYVx1MDAyNnVsb2NfemlwY29kZT05NTQxOFx1MDAyNnVsb2NfbGF0PTM5LjIzXHUwMDI2dWxvY19sbmc9LTEyMy4yMFx1MDAyNnVybD1hSFIwY0hNNkx5OXBibk4wWVdOaGNuUXViMnh2YVhsaUxtNWxkQzgzYlRFd1dXYyUyZmMzVmlTV1F4UFRZNFpUVTFPVGN4TmpCaE5USXlZemMwWTJFd1l6WTNNQ1p6ZFdKSlpESTllMU5YVGkxTVJVRkVTVVI5Sm5OMVlrbGtNejB3TURRME56QXdNVEF6TVRrM0puTjFZa2xrTkQxN1UxZE9MVU5NU1VSOUpuVTlhSFIwY0hNbE0yRWxNbVlsTW1aM2QzY3VhVzV6ZEdGallYSjBMbU52YlNVeVpuTjBiM0psSlRKbWNISnZaSFZqZEhNbE1tWXlPREF6TkRVMU1RJTNkJTNkXHUwMDI2dj0xNzk3NjIwNjE1NzcwXHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VhVzV6ZEdGallYSjBMbU52YlM5emRHOXlaUzl3Y205a2RXTjBjeTh5T0RBek5EVTFNUSUzZCUzZCIsImxlYWRpZCI6IjFkMDAyOWFhMzVmMTQwNTJhYzZkNjIyMWEzNjUwOTYyIiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMzE5Ny1jaGlja2VuLWR1bmtzLXdpdGgtY2hvY29sYXRlLWNyZW1lLWNvb2tpZXMiLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDMxOTctY2hpY2tlbi1kdW5rcy13aXRoLWNob2NvbGF0ZS1jcmVtZS1jb29raWVzIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTgzODc3MDAxNzgyZGJhYWI5MDdlIiwic19pZCI6IjZiMjU4Mzg3NzAwMTc4MmRiYWFiOTA3ZSJ9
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
                      - button "153 reviews with 5 stars." [ref=e204] [cursor=pointer]:
                        - paragraph [ref=e205]:
                          - text: 5 stars
                          - generic [ref=e206]: stars
                        - generic [ref=e209]:
                          - text: "153"
                          - generic [ref=e210]: 153 reviews with 5 stars.
                      - button "51 reviews with 4 stars." [ref=e211] [cursor=pointer]:
                        - paragraph [ref=e212]:
                          - text: 4 stars
                          - generic [ref=e213]: stars
                        - generic [ref=e216]:
                          - text: "51"
                          - generic [ref=e217]: 51 reviews with 4 stars.
                      - button "29 reviews with 3 stars." [ref=e218] [cursor=pointer]:
                        - paragraph [ref=e219]:
                          - text: 3 stars
                          - generic [ref=e220]: stars
                        - generic [ref=e223]:
                          - text: "29"
                          - generic [ref=e224]: 29 reviews with 3 stars.
                      - button "8 reviews with 2 stars." [ref=e225] [cursor=pointer]:
                        - paragraph [ref=e226]:
                          - text: 2 stars
                          - generic [ref=e227]: stars
                        - generic [ref=e230]:
                          - text: "8"
                          - generic [ref=e231]: 8 reviews with 2 stars.
                      - button "5 reviews with 1 star." [ref=e232] [cursor=pointer]:
                        - paragraph [ref=e233]:
                          - text: 1 star
                          - generic [ref=e234]: stars
                        - generic [ref=e237]:
                          - text: "5"
                          - generic [ref=e238]: 5 reviews with 1 star.
                - region "Overall Rating" [ref=e240]:
                  - heading "Overall Rating" [level=3] [ref=e241]
                  - generic [ref=e243]:
                    - generic [ref=e244]: "4.4"
                    - button "4.4 out of 5 stars. Read 246 reviews for Lunchables Chicken Dunks with Chocolate Creme Cookies, 4 oz Pack. This action will navigate to reviews." [ref=e245] [cursor=pointer]:
                      - generic [ref=e246]:
                        - generic [ref=e247]:
                          - img [ref=e248]
                          - img [ref=e250]
                          - img [ref=e252]
                          - img [ref=e254]
                          - img [ref=e256]
                        - text: 246 Reviews
            - generic [ref=e259]:
              - heading "Filter Reviews" [level=3] [ref=e260]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e263] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e265]
            - generic [ref=e270]:
              - status [ref=e271]
              - status [ref=e272]: 1 to 5 of 246 Reviews .
              - generic [ref=e273]:
                - generic [ref=e274]: 1 – 5 of 246 Reviews
                - generic [ref=e279]:
                  - generic [ref=e281]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e282] [cursor=pointer]:
                    - generic [ref=e284]: Most Recent
                  - img [ref=e286]
            - region "Reviews" [ref=e291]:
              - region "Yummy for my tummy. 1 out of 5 Reviews, Ratings 5 out of 5." [ref=e292]:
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
                      - heading "Yummy for my tummy" [level=3] [ref=e313]
                      - generic [ref=e315]:
                        - generic [ref=e317]:
                          - button "See ItzelB profile." [disabled]: ItzelB
                        - generic [ref=e319]: 9 days ago
                  - generic [ref=e322]: When it comes to Lunchables, age is not a factor for me. I am a girl who loves to eat, add to that the fact that 2 of my favorite things to munch on are Oreo cookies and the softness of some Nuggies!! Of course we can’t forget how cute the packaging is for it also. For these to not run out at home I’d have to buy quite a sum because they do not last long before getting opened.
              - region "No!. 2 out of 5 Reviews, Ratings 1 out of 5." [ref=e323]:
                - generic [ref=e328]:
                  - generic [ref=e329]:
                    - img "1 out of 5 stars." [ref=e330]:
                      - generic [ref=e331]:
                        - img [ref=e332]
                        - img [ref=e334]
                        - img [ref=e336]
                        - img [ref=e338]
                        - img [ref=e340]
                      - generic [ref=e342]: 1 out of 5 stars.
                    - generic [ref=e343]:
                      - heading "No!" [level=3] [ref=e344]
                      - generic [ref=e346]:
                        - generic [ref=e348]:
                          - button "See Mara G profile." [disabled]: Mara G
                        - button "Received Free Product" [ref=e350] [cursor=pointer]:
                          - generic [ref=e351]:
                            - img [ref=e353]
                            - text: Received Free Product
                        - generic [ref=e363]: 10 months ago
                  - generic [ref=e365]:
                    - generic [ref=e366]: While the picture looks appetizing, these nuggets were far from it. The texture was so off, even warm. This would not make a great lunch, as it only consisted of the meat, a horrible ketchup substitute, and cookies. Improvement needed.
                    - list [ref=e367]:
                      - listitem [ref=e368]:
                        - button "1 out of 5 stars. No!. Review photo 1. This action will open a modal dialog." [ref=e369] [cursor=pointer]:
                          - img "Review photo 1." [ref=e370]
              - region "Convenient and Delicious. 3 out of 5 Reviews, Ratings 5 out of 5." [ref=e371]:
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
                      - heading "Convenient and Delicious" [level=3] [ref=e392]
                      - generic [ref=e394]:
                        - generic [ref=e396]:
                          - button "See tyaneishal_1432 profile." [disabled]: tyaneishal_1432
                        - button "Received Free Product" [ref=e398] [cursor=pointer]:
                          - generic [ref=e399]:
                            - img [ref=e401]
                            - text: Received Free Product
                        - generic [ref=e411]: 11 months ago
                  - generic [ref=e413]:
                    - generic [ref=e414]: This lunchable was convenient and enjoyed by my children. The chicken dunks were fresh and smelled delicious after heating. The cookies were a treat as our family love to have something sweet after a meal. I will definitely be purchasing these again for their lunch or a quick snack.
                    - list [ref=e415]:
                      - listitem [ref=e416]:
                        - button "5 out of 5 stars. Convenient and Delicious. Review photo 1. This action will open a modal dialog." [ref=e417] [cursor=pointer]:
                          - img "Review photo 1." [ref=e418]
              - region "Not bad. 4 out of 5 Reviews, Ratings 3 out of 5." [ref=e419]:
                - generic [ref=e424]:
                  - generic [ref=e425]:
                    - img "3 out of 5 stars." [ref=e426]:
                      - generic [ref=e427]:
                        - img [ref=e428]
                        - img [ref=e430]
                        - img [ref=e432]
                        - img [ref=e434]
                        - img [ref=e436]
                      - generic [ref=e438]: 3 out of 5 stars.
                    - generic [ref=e439]:
                      - heading "Not bad" [level=3] [ref=e440]
                      - generic [ref=e442]:
                        - generic [ref=e444]:
                          - button "See graceevia20_8593 profile." [disabled]: graceevia20_8593
                        - generic [ref=e446]: 11 months ago
                  - generic [ref=e449]: They’re good. Not my favorite lunchable but not terrible for a quick lunch. The cookie is really good. I would get it again but it’s not something that I’m going to grab if there are other options available.
              - region "nice quick snack. 5 out of 5 Reviews, Ratings 5 out of 5." [ref=e450]:
                - generic [ref=e455]:
                  - generic [ref=e456]:
                    - img "5 out of 5 stars." [ref=e457]:
                      - generic [ref=e458]:
                        - img [ref=e459]
                        - img [ref=e461]
                        - img [ref=e463]
                        - img [ref=e465]
                        - img [ref=e467]
                      - generic [ref=e469]: 5 out of 5 stars.
                    - generic [ref=e470]:
                      - heading "nice quick snack" [level=3] [ref=e471]
                      - generic [ref=e473]:
                        - generic [ref=e475]:
                          - button "See kimberlym648_3086 profile." [disabled]: kimberlym648_3086
                        - button "Received Free Product" [ref=e477] [cursor=pointer]:
                          - generic [ref=e478]:
                            - img [ref=e480]
                            - text: Received Free Product
                        - generic [ref=e490]: 11 months ago
                  - generic [ref=e492]:
                    - generic [ref=e493]: Lunchables Chicken Dunks with Chocolate Crème Cookies, 4.0 oz ... Lunchables Chicken Dunks with Chocolate Creme Cookies are generally seen as a convenient, fun, and nostalgic quick lunch for kids (and adults!), featuring soft, dunkable chicken patties (great warm or cold), tasty sauces (ketchup/BBQ), and satisfying chocolate creme cookies for a sweet finish, though reviews note it's a basic, processed meal lacking in health but strong in kid-appeal and portability.
                    - list [ref=e494]:
                      - listitem [ref=e495]:
                        - button "5 out of 5 stars. nice quick snack. Review photo 1. This action will open a modal dialog." [ref=e496] [cursor=pointer]:
                          - img "Review photo 1." [ref=e497]
            - generic [ref=e498]:
              - status [ref=e499]
              - status [ref=e500]
              - generic [ref=e501]:
                - generic [ref=e502]: 1 – 5 of 246 Reviews
                - button "Previous Reviews" [disabled] [ref=e503]:
                  - generic [ref=e504]: Previous Reviews
                  - img [ref=e506]
                - button "Next Reviews" [ref=e512] [cursor=pointer]:
                  - generic [ref=e513]: Next Reviews
                  - img [ref=e515]
        - paragraph [ref=e521]:
          - time [ref=e522]: Updated August 18, 2026
    - contentinfo [ref=e523]:
      - generic [ref=e524]:
        - generic [ref=e525]:
          - generic [ref=e526]:
            - heading "Lunchables" [level=2] [ref=e527]
            - list [ref=e528]:
              - listitem [ref=e529]:
                - link "Home" [ref=e531] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e532]: Home
              - listitem [ref=e533]:
                - link "Kids Site" [ref=e535] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e536]: Kids Site
              - listitem [ref=e537]:
                - link "Parents Site" [ref=e539] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e540]: Parents Site
              - listitem [ref=e541]:
                - link "Contact Us (opens in a new window)" [ref=e543] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e544]: Contact Us
                  - img [ref=e545]
              - listitem [ref=e547]:
                - link "FAQ" [ref=e549] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e550]: FAQ
              - listitem [ref=e551]:
                - link "Product Locator (opens in a new window)" [ref=e553] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e554]: Product Locator
                  - img [ref=e555]
              - listitem [ref=e557]:
                - link "Join TasteVIP (opens in a new window)" [ref=e559] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e560]: Join TasteVIP
                  - img [ref=e561]
          - generic [ref=e563]:
            - heading "Our Products" [level=2] [ref=e564]
            - list [ref=e565]:
              - listitem [ref=e566]:
                - link "Products Hub" [ref=e568] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e569]: Products Hub
              - listitem [ref=e570]:
                - link "Dunkables" [ref=e572] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e573]: Dunkables
              - listitem [ref=e574]:
                - link "Grilled Cheesies" [ref=e576] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e577]: Grilled Cheesies
          - generic [ref=e578]:
            - heading "Our Company" [level=2] [ref=e579]
            - list [ref=e580]:
              - listitem [ref=e581]:
                - link "Corporate (opens in a new window)" [ref=e583] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e584]: Corporate
                  - img [ref=e585]
        - generic [ref=e588]:
          - heading "Follow Us" [level=2] [ref=e590]
          - list [ref=e591]:
            - listitem [ref=e592]:
              - link "TikTok (opens in a new window)" [ref=e593] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e594]
            - listitem [ref=e596]:
              - link "Instagram (opens in a new window)" [ref=e597] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e598]
            - listitem [ref=e602]:
              - link "Youtube (opens in a new window)" [ref=e603] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e604]
      - separator [ref=e607]
      - generic [ref=e608]:
        - paragraph [ref=e609]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e610]:
          - link "Terms and Conditions (opens in a new window)" [ref=e612] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e613]: Terms and Conditions
            - img [ref=e614]
          - link "Privacy Notice (opens in a new window)" [ref=e618] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e619]: Privacy Notice
            - img [ref=e620]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e624] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e625]: Do Not Sell or Share my Personal Information
            - img [ref=e626]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e630] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e631]: Limit the Use of My Sensitive Personal Information
            - img [ref=e632]
  - alert [ref=e634]
  - generic [ref=e635] [cursor=pointer]:
    - button "Cookies Settings" [ref=e637]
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