# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700101551-turkey-cheddar-value-pack
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620608716&lang=en&opscode=9663&area=clientdom&pageid=57fa8d49-8611-4b6f-9bfe-b12316c81ea2&iid=976e7ec7e62d4a0bac47f9ae8890ca52&reqpid=0044700101551%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1458&flush=1&s_ts=1797620606117&s_id=ec5a6d57-3186-4fde-9516-b3aa7ea15f70&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620609631&lang=en&opscode=9663&area=clientdom&pageid=57fa8d49-8611-4b6f-9bfe-b12316c81ea2&iid=976e7ec7e62d4a0bac47f9ae8890ca52&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2372&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620606117&s_id=ec5a6d57-3186-4fde-9516-b3aa7ea15f70&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620608224&lang=en&opscode=9663&area=main&pageid=57fa8d49-8611-4b6f-9bfe-b12316c81ea2&iid=976e7ec7e62d4a0bac47f9ae8890ca52&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=965&flush=1&s_ts=1797620606117&s_id=ec5a6d57-3186-4fde-9516-b3aa7ea15f70&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797620606901&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack&url_pathname=%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack&pageId=57fa8d49-8611-4b6f-9bfe-b12316c81ea2&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=ec5a6d57-3186-4fde-9516-b3aa7ea15f70&s_ts=1797620606117&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack&flush=1  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=FC12AC7B83AB491DB053EFFCB152C131&RedC=c.clarity.ms&MXFR=227544039E646A2D23195C309A64646C  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620608716&lang=en&opscode=9663&area=clientdom&pageid=57fa8d49-8611-4b6f-9bfe-b12316c81ea2&iid=976e7ec7e62d4a0bac47f9ae8890ca52&reqpid=0044700101551%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1458&flush=1&s_ts=1797620606117&s_id=ec5a6d57-3186-4fde-9516-b3aa7ea15f70&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620608224&lang=en&opscode=9663&area=main&pageid=57fa8d49-8611-4b6f-9bfe-b12316c81ea2&iid=976e7ec7e62d4a0bac47f9ae8890ca52&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=965&flush=1&s_ts=1797620606117&s_id=ec5a6d57-3186-4fde-9516-b3aa7ea15f70&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620609631&lang=en&opscode=9663&area=clientdom&pageid=57fa8d49-8611-4b6f-9bfe-b12316c81ea2&iid=976e7ec7e62d4a0bac47f9ae8890ca52&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2372&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620606117&s_id=ec5a6d57-3186-4fde-9516-b3aa7ea15f70&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620608226&lang=en&opscode=9663&area=main&pageid=57fa8d49-8611-4b6f-9bfe-b12316c81ea2&iid=976e7ec7e62d4a0bac47f9ae8890ca52&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=721&cpus=4&intersectionObs=1&perf_appInit=470&memory=16&perf_conf=14&perf_ifr=240&perf_loader=247&perf_switch=4&perf_mount=62&perf_template=89&log=1&ts=967&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620606117&s_id=ec5a6d57-3186-4fde-9516-b3aa7ea15f70&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700101551-turkey-cheddar-value-pack  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=FC12AC7B83AB491DB053EFFCB152C131&MUID=2BC37B35C1D365DF371B6306C0406495  (network:image)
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
              - link "Turkey & Cheddar Value Pack" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700101551-turkey-cheddar-value-pack
                - paragraph [ref=e65]: Turkey & Cheddar Value Pack
        - generic [ref=e66]:
          - img "Turkey & Cheddar Value Pack" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Turkey & Cheddar Value Pack" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.7 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.7"
                - button "Read 213 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (213)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 1.9 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - generic [ref=e100]:
                - link "Walmart (opens in a new window)" [ref=e101] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDYwNjUwOCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDE1NTEiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJiNGFhM2M0MS02Nzc5LTRhZDEtYmEyMy04NmRkMDMwNjI3NTYiLCJzaWQiOiIyNDVfV0VCIiwicHJjIjoiMS4wMCIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTAxNTUxIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoxLjE3LCJhdmdkaXN0IjowLCJuYnJlcyI6NywibmJyZWZyZXQiOm51bGwsInNpZHMiOiIyNjVfV0VCLDIwNjVfV0VCLDIwODFfV0VCLDEyODhfV0VCLDIwOTJfV0VCLDI1N19XRUIsMjQ1X1dFQiIsImNsa3VybGFmZiI6MSwiY2xrdXJsYWZmX3ByZ2lkIjo3MDM4OCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yNDVfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDEwMTU1MVx1MDAyNnByYz0xLjAwXHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0xXHUwMDI2Y2xrdXJsYWZmX3ByZ2lkPTcwMzg4XHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249Q0FcdTAwMjZ1bG9jX2NpdHk9Q2FscGVsbGFcdTAwMjZ1bG9jX3ppcGNvZGU9OTU0MThcdTAwMjZ1bG9jX2xhdD0zOS4yM1x1MDAyNnVsb2NfbG5nPS0xMjMuMjBcdTAwMjZ1cmw9YUhSMGNITTZMeTluYjNSdkxuZGhiRzFoY25RdVkyOXRMMk12TXpreU9EUTBMelUyTlRjd05pODVNemd6UDNabGFEMWhabVltYzI5MWNtTmxhV1E5YVcxd1h6QXdNREF4TVRFeE1qSXlNak16TXpNME5DWnpkV0pKWkRFOU5qaGxOVFU1TnpFMk1HRTFNakpqTnpSallUQmpOamN3Sm5OMVlrbGtNajE3VTFkT0xVeEZRVVJKUkgwbWMzVmlTV1F6UFRBd05EUTNNREF4TURFMU5URW1jM1ZpU1dRMFBYdFRWMDR0UTB4SlJIMG1kVDFvZEhSd2N5VXpZU1V5WmlVeVpuZDNkeTUzWVd4dFlYSjBMbU52YlNVeVptbHdKVEptVEhWdVkyaGhZbXhsY3kxVWRYSnJaWGt0WVc1a0xVTm9aV1JrWVhJdFEzSmhZMnRsY2kxVGRHRmphMlZ5Y3kxV1lXeDFaUzFNZFc1amFHRmliR1Z6TFRFdE9TMXZlaTFTWldaeWFXZGxjbUYwWldRdFVHeGhjM1JwWXkxVWNtRjVKVEptTmpnd01qTXdOamN3SlRObVptbHNkR1Z5Y3lVelpDVTFZaVUzWWlVeU1tbHVkR1Z1ZENVeU1pVXpZU1V5TW5KbGRHRnBiR1Z5SlRJeUpUSmpKVEl5ZG1Gc2RXVnpKVEl5SlROaEpUVmlKVEl5VjJGc2JXRnlkQ1V5TWlVMVpDVTNaQ1UxWkElM2QlM2RcdTAwMjZ2PTE3OTc2MjA2MDY1MDdcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdWQyRnNiV0Z5ZEM1amIyMHZhWEF2VEhWdVkyaGhZbXhsY3kxVWRYSnJaWGt0WVc1a0xVTm9aV1JrWVhJdFEzSmhZMnRsY2kxVGRHRmphMlZ5Y3kxV1lXeDFaUzFNZFc1amFHRmliR1Z6TFRFdE9TMXZlaTFTWldaeWFXZGxjbUYwWldRdFVHeGhjM1JwWXkxVWNtRjVMelk0TURJek1EWTNNRDltYVd4MFpYSnpQVnQ3SW1sdWRHVnVkQ0k2SW5KbGRHRnBiR1Z5SWl3aWRtRnNkV1Z6SWpwYklsZGhiRzFoY25RaVhYMWQiLCJsZWFkaWQiOiJlYWE2ZWE4NGM3ZGE0ZTZiODhhYTFmMzlmZjExYzI5YiIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDE1NTEtdHVya2V5LWNoZWRkYXItdmFsdWUtcGFjayIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMTU1MS10dXJrZXktY2hlZGRhci12YWx1ZS1wYWNrIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTgzN2VkMDE0YWFjNTIwYTQ4ZTU2Iiwic19pZCI6IjZiMjU4MzdlZDAxNGFhYzUyMGE0OGU1NiJ9
                  - generic [ref=e103]:
                    - generic [ref=e104]: Walmart
                    - img [ref=e105]
                - link "Amazon (opens in a new window)" [ref=e107] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDYwNjUwNyIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDE1NTEiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJlZmJiMTMwMi1iYzE4LTQ4MDUtYjgxZi01NDUwNDkxMWYxMDQiLCJzaWQiOiIyNjVfV0VCIiwicHJjIjoiMS4wMCIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTAxNTUxIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoxLjE3LCJhdmdkaXN0IjowLCJuYnJlcyI6NywibmJyZWZyZXQiOm51bGwsInNpZHMiOiIyNjVfV0VCLDIwNjVfV0VCLDIwODFfV0VCLDEyODhfV0VCLDIwOTJfV0VCLDI1N19XRUIsMjQ1X1dFQiIsImNsa3VybGFmZiI6MSwiY2xrdXJsYWZmX3ByZ2lkIjoxMjMsImNsa3VybHQiOjMsInVybCI6Imh0dHBzOi8vd3RiLWFwaS1odWIuc3dhdmVuLmNvbS93dGIvdjMvb3V0Ym91bmRfY2xpY2s/d3RiaWQ9NjhlNTU5NzE2MGE1MjJjNzRjYTBjNjcwXHUwMDI2bW9kdWxlPXd0Ylx1MDAyNnRvdWNocG9pbnQ9QVBJXHUwMDI2bGFuZz1cdTAwMjZzaWQ9MjY1X1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAxMDE1NTFcdTAwMjZwcmM9MS4wMFx1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MVx1MDAyNmNsa3VybGFmZl9wcmdpZD0xMjNcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1DQVx1MDAyNnVsb2NfY2l0eT1DYWxwZWxsYVx1MDAyNnVsb2NfemlwY29kZT05NTQxOFx1MDAyNnVsb2NfbGF0PTM5LjIzXHUwMDI2dWxvY19sbmc9LTEyMy4yMFx1MDAyNnVybD1hSFIwY0hNNkx5OTNkM2N1WVcxaGVtOXVMbU52YlM5a2NDOUNNRUpZVWxRMlExcE1QM1JoWnowbWRHZzlNV2R3Sm0wOVFWUldVRVJMU1V0WU1FUkZVZyUzZCUzZFx1MDAyNnY9MTc5NzYyMDYwNjUwN1x1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1WVcxaGVtOXVMbU52YlM5a2NDOUNNRUpZVWxRMlExcE1QM1JvUFRGbmNDWnRQVUZVVmxCRVMwbExXREJFUlZJJTNkIiwibGVhZGlkIjoiMjE2MDE0ZWE1MDQ3NDZiNTg5N2ZkOWJjNjQyM2Y0NTgiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMTAxNTUxLXR1cmtleS1jaGVkZGFyLXZhbHVlLXBhY2siLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDE1NTEtdHVya2V5LWNoZWRkYXItdmFsdWUtcGFjayIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU4MzdlZDAxNGFhYzUyMGE0OGU1NiIsInNfaWQiOiI2YjI1ODM3ZWQwMTRhYWM1MjBhNDhlNTYifQ==
                  - generic [ref=e109]:
                    - generic [ref=e110]: Amazon
                    - img [ref=e111]
                - link "Dollar General (opens in a new window)" [ref=e113] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDYwNjUwNyIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDE1NTEiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI1NDYxYTgwZS1kNDcwLTQ5ZTgtYTEzYy03ZTVhNzVjODA0NzIiLCJzaWQiOiIyMDY1X1dFQiIsInByYyI6IjEuMDAiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDEwMTU1MSIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6MS4xNywiYXZnZGlzdCI6MCwibmJyZXMiOjcsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDY1X1dFQiwyMDgxX1dFQiwxMjg4X1dFQiwyMDkyX1dFQiwyNTdfV0VCLDI0NV9XRUIiLCJjbGt1cmxhZmYiOjAsImNsa3VybGFmZl9wcmdpZCI6bnVsbCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yMDY1X1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAxMDE1NTFcdTAwMjZwcmM9MS4wMFx1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MFx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPUNBXHUwMDI2dWxvY19jaXR5PUNhbHBlbGxhXHUwMDI2dWxvY196aXBjb2RlPTk1NDE4XHUwMDI2dWxvY19sYXQ9MzkuMjNcdTAwMjZ1bG9jX2xuZz0tMTIzLjIwXHUwMDI2dXJsPWFIUjBjSE02THk5M2QzY3VaRzlzYkdGeVoyVnVaWEpoYkM1amIyMHZjQzlzZFc1amFHRmliR1Z6TFhSMWNtdGxlUzBtTFdOb1pXUmtZWEl0ZG1Gc2RXVXRjR0ZqYXkxdmVpMXdZV05yTHpRME56QXdNVEF4TlRVeFAzVjBiVjl6YjNWeVkyVTlhM0poWm5RcmFHVnBibm9tZFhSdFgyMWxaR2wxYlQxdGFXdHRZV3RmY21WbVpYSnlZV3dtZFhSdFgyTmhiWEJoYVdkdVBVeDFibU5vWVdKc1pYTXJMU3RCVUVrbWRYUnRYMk52Ym5SbGJuUTliSFZ1WTJoaFlteGxjdyUzZCUzZFx1MDAyNnY9MTc5NzYyMDYwNjUwN1x1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1Wkc5c2JHRnlaMlZ1WlhKaGJDNWpiMjB2Y0M5c2RXNWphR0ZpYkdWekxYUjFjbXRsZVMwbUxXTm9aV1JrWVhJdGRtRnNkV1V0Y0dGamF5MXZlaTF3WVdOckx6UTBOekF3TVRBeE5UVXgiLCJsZWFkaWQiOiJkMjU4MGI3MTk0MzI0NzVmYmU5ZmJkNTY1ZGUxODY3NyIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDE1NTEtdHVya2V5LWNoZWRkYXItdmFsdWUtcGFjayIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMTU1MS10dXJrZXktY2hlZGRhci12YWx1ZS1wYWNrIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTgzN2VkMDE0YWFjNTIwYTQ4ZTU2Iiwic19pZCI6IjZiMjU4MzdlZDAxNGFhYzUyMGE0OGU1NiJ9
                  - generic [ref=e115]:
                    - generic [ref=e116]: Dollar General
                    - img [ref=e117]
                - link "Food 4 Less (opens in a new window)" [ref=e119] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDYwNjUwOCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDE1NTEiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIxZTkyZmM0ZS01ZjAwLTRiZTYtOTE1Ny0yZmZiOTM4YTEyYWEiLCJzaWQiOiIyMDgxX1dFQiIsInByYyI6IjEuMjUiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDEwMTU1MSIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6MS4xNywiYXZnZGlzdCI6MCwibmJyZXMiOjcsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDY1X1dFQiwyMDgxX1dFQiwxMjg4X1dFQiwyMDkyX1dFQiwyNTdfV0VCLDI0NV9XRUIiLCJjbGt1cmxhZmYiOjAsImNsa3VybGFmZl9wcmdpZCI6bnVsbCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yMDgxX1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAxMDE1NTFcdTAwMjZwcmM9MS4yNVx1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MFx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPUNBXHUwMDI2dWxvY19jaXR5PUNhbHBlbGxhXHUwMDI2dWxvY196aXBjb2RlPTk1NDE4XHUwMDI2dWxvY19sYXQ9MzkuMjNcdTAwMjZ1bG9jX2xuZz0tMTIzLjIwXHUwMDI2dXJsPWFIUjBjSE02THk5M2QzY3VabTl2WkRSc1pYTnpMbU52YlM5d0wyeDFibU5vWVdKc1pYTXRkSFZ5YTJWNUxXTm9aV1JrWVhJdGRtRnNkV1V0Y0dGamF5MXdZV05yTHpBd01EUTBOekF3TVRBeE5UVSUyZmRYUnRYM052ZFhKalpUMXJjbUZtZEN0b1pXbHVlaVoxZEcxZmJXVmthWFZ0UFcxcGEyMWhhMTl5WldabGNuSmhiQ1oxZEcxZlkyRnRjR0ZwWjI0OVRIVnVZMmhoWW14bGN5c3RLMEZRU1NaMWRHMWZZMjl1ZEdWdWREMXNkVzVqYUdGaWJHVnpcdTAwMjZ2PTE3OTc2MjA2MDY1MDdcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdVptOXZaRFJzWlhOekxtTnZiUzl3TDJ4MWJtTm9ZV0pzWlhNdGRIVnlhMlY1TFdOb1pXUmtZWEl0ZG1Gc2RXVXRjR0ZqYXkxd1lXTnJMekF3TURRME56QXdNVEF4TlRVJTNkIiwibGVhZGlkIjoiNDg1YTI4MzdlYmI4NDRlYjgzZmIxNWU0N2MzNWIyN2UiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMTAxNTUxLXR1cmtleS1jaGVkZGFyLXZhbHVlLXBhY2siLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDE1NTEtdHVya2V5LWNoZWRkYXItdmFsdWUtcGFjayIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU4MzdlZDAxNGFhYzUyMGE0OGU1NiIsInNfaWQiOiI2YjI1ODM3ZWQwMTRhYWM1MjBhNDhlNTYifQ==
                  - generic [ref=e121]:
                    - generic [ref=e122]: Food 4 Less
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
                      - button "159 reviews with 5 stars." [ref=e204] [cursor=pointer]:
                        - paragraph [ref=e205]:
                          - text: 5 stars
                          - generic [ref=e206]: stars
                        - generic [ref=e209]:
                          - text: "159"
                          - generic [ref=e210]: 159 reviews with 5 stars.
                      - button "37 reviews with 4 stars." [ref=e211] [cursor=pointer]:
                        - paragraph [ref=e212]:
                          - text: 4 stars
                          - generic [ref=e213]: stars
                        - generic [ref=e216]:
                          - text: "37"
                          - generic [ref=e217]: 37 reviews with 4 stars.
                      - button "16 reviews with 3 stars." [ref=e218] [cursor=pointer]:
                        - paragraph [ref=e219]:
                          - text: 3 stars
                          - generic [ref=e220]: stars
                        - generic [ref=e223]:
                          - text: "16"
                          - generic [ref=e224]: 16 reviews with 3 stars.
                      - button "0 reviews with 2 stars." [ref=e225] [cursor=pointer]:
                        - paragraph [ref=e226]:
                          - text: 2 stars
                          - generic [ref=e227]: stars
                        - generic [ref=e229]:
                          - text: "0"
                          - generic [ref=e230]: 0 reviews with 2 stars.
                      - button "1 review with 1 star." [ref=e231] [cursor=pointer]:
                        - paragraph [ref=e232]:
                          - text: 1 star
                          - generic [ref=e233]: stars
                        - generic [ref=e236]:
                          - text: "1"
                          - generic [ref=e237]: 1 review with 1 star.
                - region "Overall Rating" [ref=e239]:
                  - heading "Overall Rating" [level=3] [ref=e240]
                  - generic [ref=e242]:
                    - generic [ref=e243]: "4.7"
                    - button "4.7 out of 5 stars. Read 213 reviews for Lunchables Turkey & Cheddar Value Pack, 1.9 oz Pack. This action will navigate to reviews." [ref=e244] [cursor=pointer]:
                      - generic [ref=e245]:
                        - generic [ref=e246]:
                          - img [ref=e247]
                          - img [ref=e249]
                          - img [ref=e251]
                          - img [ref=e253]
                          - img [ref=e255]
                        - text: 213 Reviews
            - generic [ref=e258]:
              - heading "Filter Reviews" [level=3] [ref=e259]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e262] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e264]
            - generic [ref=e269]:
              - status [ref=e270]
              - status [ref=e271]: 1 to 5 of 213 Reviews .
              - generic [ref=e272]:
                - generic [ref=e273]: 1 – 5 of 213 Reviews
                - generic [ref=e278]:
                  - generic [ref=e280]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e281] [cursor=pointer]:
                    - generic [ref=e283]: Most Recent
                  - img [ref=e285]
            - region "Reviews" [ref=e290]:
              - region "Always fresh. 1 out of 5 Reviews, Ratings 5 out of 5." [ref=e291]:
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
                      - heading "Always fresh" [level=3] [ref=e312]
                      - generic [ref=e314]:
                        - generic [ref=e316]:
                          - button "See RachelC profile." [disabled]: RachelC
                        - generic [ref=e318]: 29 days ago
                  - generic [ref=e321]: I love the size of these lunchables. They are always fresh and smell great when you open them. They are great for a quick snack. The package is durable enough to just throw in your lunch box .
              - region "Yummy snack!. 2 out of 5 Reviews, Ratings 5 out of 5." [ref=e322]:
                - generic [ref=e327]:
                  - generic [ref=e328]:
                    - img "5 out of 5 stars." [ref=e329]:
                      - generic [ref=e330]:
                        - img [ref=e331]
                        - img [ref=e333]
                        - img [ref=e335]
                        - img [ref=e337]
                        - img [ref=e339]
                      - generic [ref=e341]: 5 out of 5 stars.
                    - generic [ref=e342]:
                      - heading "Yummy snack!" [level=3] [ref=e343]
                      - generic [ref=e345]:
                        - generic [ref=e347]:
                          - button "See MM03 profile." [disabled]: MM03
                        - generic [ref=e349]: 29 days ago
                  - generic [ref=e352]: Great snack for busy days when there’s not time to grab a full meal. This snack is filling and tastes delicious! You can pair it with fresh fruit or veggies too!
              - region "Perfect snack for busy days, convenient packaging, and great for on-the-go lunches. 3 out of 5 Reviews, Ratings 5 out of 5." [ref=e353]:
                - generic [ref=e358]:
                  - generic [ref=e359]:
                    - img "5 out of 5 stars." [ref=e360]:
                      - generic [ref=e361]:
                        - img [ref=e362]
                        - img [ref=e364]
                        - img [ref=e366]
                        - img [ref=e368]
                        - img [ref=e370]
                      - generic [ref=e372]: 5 out of 5 stars.
                    - generic [ref=e373]:
                      - heading "Perfect snack for busy days, convenient packaging, and great for on-the-go lunches" [level=3] [ref=e374]
                      - generic [ref=e376]:
                        - generic [ref=e378]:
                          - button "See YajairaJ profile." [disabled]: YajairaJ
                        - generic [ref=e380]: 2 months ago
                  - generic [ref=e383]: Great opinion for a quit and easy snack. I love how convenient the packaging is and how can mix the cracker , turkeys and cheese to make you own little sandwich. It’s perfect for busy days, school lunch or snack on the go. Simple fun and easy and to enjoy !
              - region "Easy grab and go. 4 out of 5 Reviews, Ratings 5 out of 5." [ref=e384]:
                - generic [ref=e389]:
                  - generic [ref=e390]:
                    - img "5 out of 5 stars." [ref=e391]:
                      - generic [ref=e392]:
                        - img [ref=e393]
                        - img [ref=e395]
                        - img [ref=e397]
                        - img [ref=e399]
                        - img [ref=e401]
                      - generic [ref=e403]: 5 out of 5 stars.
                    - generic [ref=e404]:
                      - heading "Easy grab and go" [level=3] [ref=e405]
                      - generic [ref=e407]:
                        - generic [ref=e409]:
                          - button "See YvonneS profile." [disabled]: YvonneS
                        - button "Received Free Product" [ref=e411] [cursor=pointer]:
                          - generic [ref=e412]:
                            - img [ref=e414]
                            - text: Received Free Product
                        - generic [ref=e424]: 2 months ago
                  - generic [ref=e426]:
                    - generic [ref=e427]: This is such an easy and convenient choice for a quick on the go lunch. The packaging is small enough for my 3 year old to handle. My daughter was able to separate each ingredient herself, and assemble each little sandwich independently. Fits easily in a lunch bag. The turkey, cheese and cracker quality was good and didn't fall apart.
                    - list [ref=e428]:
                      - listitem [ref=e429]:
                        - button "5 out of 5 stars. Easy grab and go. Review photo 1. This action will open a modal dialog." [ref=e430] [cursor=pointer]:
                          - img "Review photo 1." [ref=e431]
                      - listitem [ref=e432]:
                        - button "5 out of 5 stars. Easy grab and go. Review photo 2. This action will open a modal dialog." [ref=e433] [cursor=pointer]:
                          - img "Review photo 2." [ref=e434]
                      - listitem [ref=e435]:
                        - button "5 out of 5 stars. Easy grab and go. Review photo 3. This action will open a modal dialog." [ref=e436] [cursor=pointer]:
                          - img "Review photo 3." [ref=e437]
                    - paragraph [ref=e440]:
                      - text: Originally posted on
                      - link "Lunchables Turkey & Cheddar Protein Pack, 3.2 oz Pack" [ref=e441] [cursor=pointer]:
                        - /url: https://www.kraftrecipes.com/00044700024553
              - region "Enjoyed it!. 5 out of 5 Reviews, Ratings 5 out of 5." [ref=e442]:
                - generic [ref=e447]:
                  - generic [ref=e448]:
                    - img "5 out of 5 stars." [ref=e449]:
                      - generic [ref=e450]:
                        - img [ref=e451]
                        - img [ref=e453]
                        - img [ref=e455]
                        - img [ref=e457]
                        - img [ref=e459]
                      - generic [ref=e461]: 5 out of 5 stars.
                    - generic [ref=e462]:
                      - heading "Enjoyed it!" [level=3] [ref=e463]
                      - generic [ref=e465]:
                        - generic [ref=e467]:
                          - button "See BrittneyS profile." [disabled]: BrittneyS
                        - button "Received Free Product" [ref=e469] [cursor=pointer]:
                          - generic [ref=e470]:
                            - img [ref=e472]
                            - text: Received Free Product
                        - generic [ref=e482]: 2 months ago
                  - generic [ref=e484]:
                    - generic [ref=e485]: I’m usually not a huge fan of turkey, but this was very flavorful and not dry at all. I wouldn’t eat it as lunch by itself, but it makes for a good snack or part of a lunch. Very nostalgic. Would purchase again.
                    - list [ref=e486]:
                      - listitem [ref=e487]:
                        - button "5 out of 5 stars. Enjoyed it!. Review photo 1. This action will open a modal dialog." [ref=e488] [cursor=pointer]:
                          - img "Review photo 1." [ref=e489]
                      - listitem [ref=e490]:
                        - button "5 out of 5 stars. Enjoyed it!. Review photo 2. This action will open a modal dialog." [ref=e491] [cursor=pointer]:
                          - img "Review photo 2." [ref=e492]
                      - listitem [ref=e493]:
                        - button "5 out of 5 stars. Enjoyed it!. Review photo 3. This action will open a modal dialog." [ref=e494] [cursor=pointer]:
                          - img "Review photo 3." [ref=e495]
                      - listitem [ref=e496]:
                        - button "5 out of 5 stars. Enjoyed it!. Review photo 4. This action will open a modal dialog." [ref=e497] [cursor=pointer]:
                          - img "Review photo 4." [ref=e498]
                    - paragraph [ref=e501]:
                      - text: Originally posted on
                      - link "Lunchables Turkey & Cheddar Protein Pack, 3.2 oz Pack" [ref=e502] [cursor=pointer]:
                        - /url: https://www.kraftrecipes.com/00044700024553
            - generic [ref=e503]:
              - status [ref=e504]
              - status [ref=e505]
              - generic [ref=e506]:
                - generic [ref=e507]: 1 – 5 of 213 Reviews
                - button "Previous Reviews" [disabled] [ref=e508]:
                  - generic [ref=e509]: Previous Reviews
                  - img [ref=e511]
                - button "Next Reviews" [ref=e517] [cursor=pointer]:
                  - generic [ref=e518]: Next Reviews
                  - img [ref=e520]
        - paragraph [ref=e526]:
          - time [ref=e527]: Updated August 18, 2026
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