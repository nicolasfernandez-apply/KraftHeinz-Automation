# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621474272&lang=en&opscode=9663&area=main&pageid=6e15be3d-9f77-4cc6-a1c6-4e29dd5e7689&iid=626692ab852240ac9e1c2ba0cc783209&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=379&flush=1&s_ts=1797621473548&s_id=bdce8245-b0a1-43d8-8869-e0e7056c2ee8&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621474273&lang=en&opscode=9663&area=clientdom&pageid=6e15be3d-9f77-4cc6-a1c6-4e29dd5e7689&iid=626692ab852240ac9e1c2ba0cc783209&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=380&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797621473548&s_id=bdce8245-b0a1-43d8-8869-e0e7056c2ee8&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621475332&lang=en&opscode=9663&area=clientdom&pageid=6e15be3d-9f77-4cc6-a1c6-4e29dd5e7689&iid=626692ab852240ac9e1c2ba0cc783209&reqpid=0044700105191%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1439&flush=1&s_ts=1797621473548&s_id=bdce8245-b0a1-43d8-8869-e0e7056c2ee8&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621475332&lang=en&opscode=9663&area=clientdom&pageid=6e15be3d-9f77-4cc6-a1c6-4e29dd5e7689&iid=626692ab852240ac9e1c2ba0cc783209&reqpid=0044700105191%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1439&flush=1&s_ts=1797621473548&s_id=bdce8245-b0a1-43d8-8869-e0e7056c2ee8&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621474272&lang=en&opscode=9663&area=main&pageid=6e15be3d-9f77-4cc6-a1c6-4e29dd5e7689&iid=626692ab852240ac9e1c2ba0cc783209&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=379&flush=1&s_ts=1797621473548&s_id=bdce8245-b0a1-43d8-8869-e0e7056c2ee8&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621474273&lang=en&opscode=9663&area=clientdom&pageid=6e15be3d-9f77-4cc6-a1c6-4e29dd5e7689&iid=626692ab852240ac9e1c2ba0cc783209&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=380&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797621473548&s_id=bdce8245-b0a1-43d8-8869-e0e7056c2ee8&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=2B2B8F0538CE453E9A506BC9B4A98149&RedC=c.clarity.ms&MXFR=025EC7BFA339692A0FC0DF8CA7396777  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797621474274&lang=en&opscode=9663&area=main&pageid=6e15be3d-9f77-4cc6-a1c6-4e29dd5e7689&iid=626692ab852240ac9e1c2ba0cc783209&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=249&cpus=4&intersectionObs=1&perf_appInit=118&memory=16&perf_conf=9&perf_ifr=124&perf_loader=127&perf_switch=4&perf_mount=34&perf_template=14&log=1&ts=381&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797621473548&s_id=bdce8245-b0a1-43d8-8869-e0e7056c2ee8&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797621473760&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers&url_pathname=%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers&pageId=6e15be3d-9f77-4cc6-a1c6-4e29dd5e7689&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=bdce8245-b0a1-43d8-8869-e0e7056c2ee8&s_ts=1797621473548&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers&flush=1  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=2B2B8F0538CE453E9A506BC9B4A98149&MUID=35C70F77C805634D21991744C9BF6235  (network:image)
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
              - link "Snackables with Colby and Monterey Jack Cheese, Mini Crackers and Chocolate Chip Graham Crackers" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700105191-snackables-with-colby-and-monterey-jack-cheese-mini-crackers-and-chocolate-chip-graham-crackers
                - paragraph [ref=e65]: Snackables with Colby and Monterey Jack Cheese, Mini Crackers and Chocolate Chip Graham Crackers
        - generic [ref=e66]:
          - img "Snackables with Colby and Monterey Jack Cheese, Mini Crackers and Chocolate Chip Graham Crackers" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Snackables with Colby and Monterey Jack Cheese, Mini Crackers and Chocolate Chip Graham Crackers" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.7 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.7"
                - button "Read 383 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (383)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 2.64 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - link "Walmart (opens in a new window)" [ref=e101] [cursor=pointer]:
                - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMTQ3NDEyMyIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDUxOTEiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJkOTRiYmQ2MS04ZTRkLTQ2NTMtYTA1Ny1jOTg0YWQ2OTNiZWEiLCJzaWQiOiIyNDVfV0VCIiwicHJjIjoiMi44MiIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTA1MTkxIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjgyLCJhdmdkaXN0IjowLCJuYnJlcyI6MSwibmJyZWZyZXQiOm51bGwsInNpZHMiOiIyNDVfV0VCIiwiY2xrdXJsYWZmIjoxLCJjbGt1cmxhZmZfcHJnaWQiOjcwMzg4LCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTI0NV9XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMTA1MTkxXHUwMDI2cHJjPTIuODJcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTFcdTAwMjZjbGt1cmxhZmZfcHJnaWQ9NzAzODhcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1PUlx1MDAyNnVsb2NfY2l0eT1Cb2FyZG1hblx1MDAyNnVsb2NfemlwY29kZT05NzgxOFx1MDAyNnVsb2NfbGF0PTQ1Ljg0XHUwMDI2dWxvY19sbmc9LTExOS43MFx1MDAyNnVybD1hSFIwY0hNNkx5OW5iM1J2TG5kaGJHMWhjblF1WTI5dEwyTXZNemt5T0RRMEx6VTJOVGN3Tmk4NU16Z3pQM1psYUQxaFptWW1jMjkxY21ObGFXUTlhVzF3WHpBd01EQXhNVEV4TWpJeU1qTXpNek0wTkNaemRXSkpaREU5TmpobE5UVTVOekUyTUdFMU1qSmpOelJqWVRCak5qY3dKbk4xWWtsa01qMTdVMWRPTFV4RlFVUkpSSDBtYzNWaVNXUXpQVEF3TkRRM01EQXhNRFV4T1RFbWMzVmlTV1EwUFh0VFYwNHRRMHhKUkgwbWRUMW9kSFJ3Y3lVellTVXlaaVV5Wm5kM2R5NTNZV3h0WVhKMExtTnZiU1V5Wm1sd0pUSm1USFZ1WTJoaFlteGxjeTFUYm1GamEyRmliR1Z6TFVOdmJHSjVMVTF2Ym5SbGNtVjVMVXBoWTJzdFEyaGxaWE5sTFUxcGJta3RRM0poWTJ0bGNuTXRRMmh2WTI5c1lYUmxMVU5vYVhBdFIzSmhhR0Z0TFVOeVlXTnJaWEp6TFZOdVlXTnJMVXRwZEMweUxWUnlZWGx6TFU5dUxYUm9aUzFIYnkxVGJtRmphMmx1WnkweUxUWTBMVzk2SlRKbU1UazFNekEzTnpNNU1qTWxNMlptYVd4MFpYSnpKVE5rSlRWaUpUZGlKVEl5YVc1MFpXNTBKVEl5SlROaEpUSXljbVYwWVdsc1pYSWxNaklsTW1NbE1qSjJZV3gxWlhNbE1qSWxNMkVsTldJbE1qSlhZV3h0WVhKMEpUSXlKVFZrSlRka0pUVmtcdTAwMjZ2PTE3OTc2MjE0NzQxMjNcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdWQyRnNiV0Z5ZEM1amIyMHZhWEF2VEhWdVkyaGhZbXhsY3kxVGJtRmphMkZpYkdWekxVTnZiR0o1TFUxdmJuUmxjbVY1TFVwaFkyc3RRMmhsWlhObExVMXBibWt0UTNKaFkydGxjbk10UTJodlkyOXNZWFJsTFVOb2FYQXRSM0poYUdGdExVTnlZV05yWlhKekxWTnVZV05yTFV0cGRDMHlMVlJ5WVhsekxVOXVMWFJvWlMxSGJ5MVRibUZqYTJsdVp5MHlMVFkwTFc5Nkx6RTVOVE13Tnpjek9USXpQMlpwYkhSbGNuTTlXM3NpYVc1MFpXNTBJam9pY21WMFlXbHNaWElpTENKMllXeDFaWE1pT2xzaVYyRnNiV0Z5ZENKZGZWMCUzZCIsImxlYWRpZCI6IjdkODNhMTFiNDQxYjQ2ZjdiNDA2MTlhMGE3ZWZiOWUyIiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwNTE5MS1zbmFja2FibGVzLXdpdGgtY29sYnktYW5kLW1vbnRlcmV5LWphY2stY2hlZXNlLW1pbmktY3JhY2tlcnMtYW5kLWNob2NvbGF0ZS1jaGlwLWdyYWhhbS1jcmFja2VycyIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwNTE5MS1zbmFja2FibGVzLXdpdGgtY29sYnktYW5kLW1vbnRlcmV5LWphY2stY2hlZXNlLW1pbmktY3JhY2tlcnMtYW5kLWNob2NvbGF0ZS1jaGlwLWdyYWhhbS1jcmFja2VycyIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU4NmUyZDAxNGFhYzUyMGE0OWEzNCIsInNfaWQiOiI2YjI1ODZlMmQwMTRhYWM1MjBhNDlhMzQifQ==
                - generic [ref=e103]:
                  - generic [ref=e104]: Walmart
                  - img [ref=e105]
              - button "See All Stores" [ref=e108] [cursor=pointer]:
                - generic [ref=e109]:
                  - generic [ref=e110]: See All Stores
                  - img [ref=e111]
            - separator [ref=e115]
            - generic [ref=e116]:
              - heading "Product Information" [level=3] [ref=e117]
              - generic [ref=e119]:
                - heading "Description" [level=4] [ref=e120]:
                  - button "Description" [ref=e121] [cursor=pointer]:
                    - generic [ref=e122]: Description
                    - img [ref=e124]
                - separator [ref=e127]
                - heading "Nutritional Facts" [level=4] [ref=e128]:
                  - button "Nutritional Facts" [ref=e129] [cursor=pointer]:
                    - generic [ref=e130]: Nutritional Facts
                    - img [ref=e132]
                - separator [ref=e135]
                - heading "Ingredients" [level=4] [ref=e136]:
                  - button "Ingredients" [ref=e137] [cursor=pointer]:
                    - generic [ref=e138]: Ingredients
                    - img [ref=e140]
                - separator [ref=e143]
                - heading "Allergen Info" [level=4] [ref=e144]:
                  - button "Allergen Info" [ref=e145] [cursor=pointer]:
                    - generic [ref=e146]: Allergen Info
                    - img [ref=e148]
            - button "Buy Online" [ref=e153] [cursor=pointer]:
              - generic [ref=e154]:
                - generic [ref=e155]: Buy Online
                - img [ref=e157]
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
                      - button "304 reviews with 5 stars." [ref=e179] [cursor=pointer]:
                        - paragraph [ref=e180]:
                          - text: 5 stars
                          - generic [ref=e181]: stars
                        - generic [ref=e184]:
                          - text: "304"
                          - generic [ref=e185]: 304 reviews with 5 stars.
                      - button "60 reviews with 4 stars." [ref=e186] [cursor=pointer]:
                        - paragraph [ref=e187]:
                          - text: 4 stars
                          - generic [ref=e188]: stars
                        - generic [ref=e191]:
                          - text: "60"
                          - generic [ref=e192]: 60 reviews with 4 stars.
                      - button "16 reviews with 3 stars." [ref=e193] [cursor=pointer]:
                        - paragraph [ref=e194]:
                          - text: 3 stars
                          - generic [ref=e195]: stars
                        - generic [ref=e198]:
                          - text: "16"
                          - generic [ref=e199]: 16 reviews with 3 stars.
                      - button "2 reviews with 2 stars." [ref=e200] [cursor=pointer]:
                        - paragraph [ref=e201]:
                          - text: 2 stars
                          - generic [ref=e202]: stars
                        - generic [ref=e205]:
                          - text: "2"
                          - generic [ref=e206]: 2 reviews with 2 stars.
                      - button "1 review with 1 star." [ref=e207] [cursor=pointer]:
                        - paragraph [ref=e208]:
                          - text: 1 star
                          - generic [ref=e209]: stars
                        - generic [ref=e212]:
                          - text: "1"
                          - generic [ref=e213]: 1 review with 1 star.
                - region "Overall Rating" [ref=e215]:
                  - heading "Overall Rating" [level=3] [ref=e216]
                  - generic [ref=e218]:
                    - generic [ref=e219]: "4.7"
                    - button "4.7 out of 5 stars. Read 383 reviews for Lunchables Snackables with Colby and Monterey Jack Cheese, Mini Crackers and Chocolate Chip Graham Crackers Snack Kit, 2 Trays, for On-the-Go Snacking, 2.64 oz. This action will navigate to reviews." [ref=e220] [cursor=pointer]:
                      - generic [ref=e221]:
                        - generic [ref=e222]:
                          - img [ref=e223]
                          - img [ref=e225]
                          - img [ref=e227]
                          - img [ref=e229]
                          - img [ref=e231]
                        - text: 383 Reviews
            - generic [ref=e234]:
              - heading "Filter Reviews" [level=3] [ref=e235]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e238] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e240]
            - generic [ref=e245]:
              - status [ref=e246]
              - status [ref=e247]: 1 to 5 of 383 Reviews .
              - generic [ref=e248]:
                - generic [ref=e249]: 1 – 5 of 383 Reviews
                - generic [ref=e254]:
                  - generic [ref=e256]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e257] [cursor=pointer]:
                    - generic [ref=e259]: Most Recent
                  - img [ref=e261]
            - region "Reviews" [ref=e266]:
              - region "Perfect for on the go. 1 out of 5 Reviews, Ratings 5 out of 5." [ref=e267]:
                - generic [ref=e272]:
                  - generic [ref=e273]:
                    - img "5 out of 5 stars." [ref=e274]:
                      - generic [ref=e275]:
                        - img [ref=e276]
                        - img [ref=e278]
                        - img [ref=e280]
                        - img [ref=e282]
                        - img [ref=e284]
                      - generic [ref=e286]: 5 out of 5 stars.
                    - generic [ref=e287]:
                      - heading "Perfect for on the go" [level=3] [ref=e288]
                      - generic [ref=e290]:
                        - generic [ref=e292]:
                          - button "See JanetV profile." [disabled]: JanetV
                        - generic [ref=e294]: 2 months ago
                  - generic [ref=e297]: Need a quick snack on the go? These snackables are perfect for the go. They come in a two pack and are perfect for a quick snack or even lunch time. Definitely worth their value. The crackers were fresh and not stale like other brands. Overall i give these a 9/10!
              - region "Easy and yummy. 2 out of 5 Reviews, Ratings 5 out of 5." [ref=e298]:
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
                      - heading "Easy and yummy" [level=3] [ref=e319]
                      - generic [ref=e321]:
                        - generic [ref=e323]:
                          - button "See brittanyb4208 profile." [disabled]: brittanyb4208
                        - button "INCENTIVIZED, Received Free Product" [ref=e325] [cursor=pointer]:
                          - generic [ref=e326]:
                            - paragraph [ref=e328]: INCENTIVIZED
                            - text: Received Free Product
                        - generic [ref=e330]: 3 months ago
                  - generic [ref=e333]: It is so nice to have these snacks on hand! They are super easy to hand out to the kids when they need a pick-me-up or an after school snack. They love the taste and the fun little container, plus the treat!! I love that they are getting some protein, and when they’re done, I don’t have to nag them to do dishes - just toss it in the trash.
              - region "Perfect pleaser. 3 out of 5 Reviews, Ratings 5 out of 5." [ref=e334]:
                - generic [ref=e339]:
                  - generic [ref=e340]:
                    - img "5 out of 5 stars." [ref=e341]:
                      - generic [ref=e342]:
                        - img [ref=e343]
                        - img [ref=e345]
                        - img [ref=e347]
                        - img [ref=e349]
                        - img [ref=e351]
                      - generic [ref=e353]: 5 out of 5 stars.
                    - generic [ref=e354]:
                      - heading "Perfect pleaser" [level=3] [ref=e355]
                      - generic [ref=e357]:
                        - generic [ref=e359]:
                          - button "See katief3497 profile." [disabled]: katief3497
                        - button "INCENTIVIZED, Received Free Product" [ref=e361] [cursor=pointer]:
                          - generic [ref=e362]:
                            - paragraph [ref=e364]: INCENTIVIZED
                            - text: Received Free Product
                        - generic [ref=e366]: 3 months ago
                  - generic [ref=e369]: This flavor combo was perfect. The Colby & Monterey cheese was yummy with the mini buttery, crunch crackers . The cute chocolate chip teddy Grahams hit the sweet spot for a mid day snack at work between teaching preschool classes. The kids enjoyed these snack packs in their lunch box. My favorite part were the bears. My kids were fans of the cheese and crackers. My husband liked the convenience of popping this in his bag and eating it on the train to work and during the work day. They didn't take over his desk and were the perfect size to fulfill a hunger craving. We would buy these again. These were easily located at Walmart. I will have to look at other places nearby to see if they have more options. Walmart only had two choices. This week I did see ones with yoggies at Costco which I know my family will enjoy. We added these to our grocery list as school is gearing up and we need quick snacks for on the go and yummy things for lunch boxes. We will let others know our excitement!
              - region "Great snacks. 4 out of 5 Reviews, Ratings 5 out of 5." [ref=e370]:
                - generic [ref=e375]:
                  - generic [ref=e376]:
                    - img "5 out of 5 stars." [ref=e377]:
                      - generic [ref=e378]:
                        - img [ref=e379]
                        - img [ref=e381]
                        - img [ref=e383]
                        - img [ref=e385]
                        - img [ref=e387]
                      - generic [ref=e389]: 5 out of 5 stars.
                    - generic [ref=e390]:
                      - heading "Great snacks" [level=3] [ref=e391]
                      - generic [ref=e393]:
                        - generic [ref=e395]:
                          - button "See jennifers2607 profile." [disabled]: jennifers2607
                        - button "INCENTIVIZED, Received Free Product" [ref=e397] [cursor=pointer]:
                          - generic [ref=e398]:
                            - paragraph [ref=e400]: INCENTIVIZED
                            - text: Received Free Product
                        - generic [ref=e402]: 3 months ago
                  - generic [ref=e405]: My kids favorite was the gummies in these things. They all loved these snacks
              - region "Perfect size for a little treat!. 5 out of 5 Reviews, Ratings 5 out of 5." [ref=e406]:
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
                      - heading "Perfect size for a little treat!" [level=3] [ref=e427]
                      - generic [ref=e429]:
                        - generic [ref=e431]:
                          - button "See lisaw4979 profile." [disabled]: lisaw4979
                        - button "INCENTIVIZED, Received Free Product" [ref=e433] [cursor=pointer]:
                          - generic [ref=e434]:
                            - paragraph [ref=e436]: INCENTIVIZED
                            - text: Received Free Product
                        - generic [ref=e438]: 3 months ago
                  - generic [ref=e441]: This Snackable was thoroughly enjoyed. The cheese pieces were the perfect size for little hands, and great for traveling, and at home.
            - generic [ref=e442]:
              - status [ref=e443]
              - status [ref=e444]
              - generic [ref=e445]:
                - generic [ref=e446]: 1 – 5 of 383 Reviews
                - button "Previous Reviews" [disabled] [ref=e447]:
                  - generic [ref=e448]: Previous Reviews
                  - img [ref=e450]
                - button "Next Reviews" [ref=e456] [cursor=pointer]:
                  - generic [ref=e457]: Next Reviews
                  - img [ref=e459]
        - paragraph [ref=e465]:
          - time [ref=e466]: Updated April 01, 2026
    - contentinfo [ref=e467]:
      - generic [ref=e468]:
        - generic [ref=e469]:
          - generic [ref=e470]:
            - heading "Lunchables" [level=2] [ref=e471]
            - list [ref=e472]:
              - listitem [ref=e473]:
                - link "Home" [ref=e475] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e476]: Home
              - listitem [ref=e477]:
                - link "Kids Site" [ref=e479] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e480]: Kids Site
              - listitem [ref=e481]:
                - link "Parents Site" [ref=e483] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e484]: Parents Site
              - listitem [ref=e485]:
                - link "Contact Us (opens in a new window)" [ref=e487] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e488]: Contact Us
                  - img [ref=e489]
              - listitem [ref=e491]:
                - link "FAQ" [ref=e493] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e494]: FAQ
              - listitem [ref=e495]:
                - link "Product Locator (opens in a new window)" [ref=e497] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e498]: Product Locator
                  - img [ref=e499]
              - listitem [ref=e501]:
                - link "Join TasteVIP (opens in a new window)" [ref=e503] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e504]: Join TasteVIP
                  - img [ref=e505]
          - generic [ref=e507]:
            - heading "Our Products" [level=2] [ref=e508]
            - list [ref=e509]:
              - listitem [ref=e510]:
                - link "Products Hub" [ref=e512] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e513]: Products Hub
              - listitem [ref=e514]:
                - link "Dunkables" [ref=e516] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e517]: Dunkables
              - listitem [ref=e518]:
                - link "Grilled Cheesies" [ref=e520] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e521]: Grilled Cheesies
          - generic [ref=e522]:
            - heading "Our Company" [level=2] [ref=e523]
            - list [ref=e524]:
              - listitem [ref=e525]:
                - link "Corporate (opens in a new window)" [ref=e527] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e528]: Corporate
                  - img [ref=e529]
        - generic [ref=e532]:
          - heading "Follow Us" [level=2] [ref=e534]
          - list [ref=e535]:
            - listitem [ref=e536]:
              - link "TikTok (opens in a new window)" [ref=e537] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e538]
            - listitem [ref=e540]:
              - link "Instagram (opens in a new window)" [ref=e541] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e542]
            - listitem [ref=e546]:
              - link "Youtube (opens in a new window)" [ref=e547] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e548]
      - separator [ref=e551]
      - generic [ref=e552]:
        - paragraph [ref=e553]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e554]:
          - link "Terms and Conditions (opens in a new window)" [ref=e556] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e557]: Terms and Conditions
            - img [ref=e558]
          - link "Privacy Notice (opens in a new window)" [ref=e562] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e563]: Privacy Notice
            - img [ref=e564]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e568] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e569]: Do Not Sell or Share my Personal Information
            - img [ref=e570]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e574] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e575]: Limit the Use of My Sensitive Personal Information
            - img [ref=e576]
  - alert [ref=e578]
  - generic [ref=e579] [cursor=pointer]:
    - button "Cookies Settings" [ref=e581]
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