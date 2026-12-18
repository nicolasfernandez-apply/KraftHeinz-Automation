# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700360354-nachos-with-cheese-dip-and-salsa
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620579513&lang=en&opscode=9663&area=main&pageid=6253c8ab-dfdc-48cd-9c6d-c8607e37b5dd&iid=124d108677d34d949e3806d6b0777d82&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1052&flush=1&s_ts=1797620578352&s_id=b7681021-28d2-4ce4-bc46-bd73ac542f84&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620579832&lang=en&opscode=9663&area=clientdom&pageid=6253c8ab-dfdc-48cd-9c6d-c8607e37b5dd&iid=124d108677d34d949e3806d6b0777d82&reqpid=0044700360354%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1371&flush=1&s_ts=1797620578352&s_id=b7681021-28d2-4ce4-bc46-bd73ac542f84&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620580709&lang=en&opscode=9663&area=clientdom&pageid=6253c8ab-dfdc-48cd-9c6d-c8607e37b5dd&iid=124d108677d34d949e3806d6b0777d82&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2248&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620578352&s_id=b7681021-28d2-4ce4-bc46-bd73ac542f84&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=38534A796C124572A170A3B548C5D217&RedC=c.clarity.ms&MXFR=062DC2B942716E4337CDDA8A467160C3  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620580709&lang=en&opscode=9663&area=clientdom&pageid=6253c8ab-dfdc-48cd-9c6d-c8607e37b5dd&iid=124d108677d34d949e3806d6b0777d82&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2248&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620578352&s_id=b7681021-28d2-4ce4-bc46-bd73ac542f84&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620579516&lang=en&opscode=9663&area=main&pageid=6253c8ab-dfdc-48cd-9c6d-c8607e37b5dd&iid=124d108677d34d949e3806d6b0777d82&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=728&cpus=4&intersectionObs=1&perf_appInit=404&memory=16&perf_conf=19&perf_ifr=229&perf_loader=232&perf_switch=92&perf_mount=86&perf_template=33&log=1&ts=1055&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797620578352&s_id=b7681021-28d2-4ce4-bc46-bd73ac542f84&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620579513&lang=en&opscode=9663&area=main&pageid=6253c8ab-dfdc-48cd-9c6d-c8607e37b5dd&iid=124d108677d34d949e3806d6b0777d82&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1052&flush=1&s_ts=1797620578352&s_id=b7681021-28d2-4ce4-bc46-bd73ac542f84&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797620579832&lang=en&opscode=9663&area=clientdom&pageid=6253c8ab-dfdc-48cd-9c6d-c8607e37b5dd&iid=124d108677d34d949e3806d6b0777d82&reqpid=0044700360354%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1371&flush=1&s_ts=1797620578352&s_id=b7681021-28d2-4ce4-bc46-bd73ac542f84&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=38534A796C124572A170A3B548C5D217&MUID=07539F167B3F65B1012A87257AAC648F  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797620578588&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa&url_pathname=%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa&pageId=6253c8ab-dfdc-48cd-9c6d-c8607e37b5dd&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=b7681021-28d2-4ce4-bc46-bd73ac542f84&s_ts=1797620578352&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700360354-nachos-with-cheese-dip-and-salsa&flush=1  (network:image)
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
              - link "Nachos with Cheese Dip and Salsa" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700360354-nachos-with-cheese-dip-and-salsa
                - paragraph [ref=e65]: Nachos with Cheese Dip and Salsa
        - generic [ref=e66]:
          - img "Nachos with Cheese Dip and Salsa" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Nachos with Cheese Dip and Salsa" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.6 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.6"
                - button "Read 623 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (623)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 4.4 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - generic [ref=e100]:
                - link "Walmart (opens in a new window)" [ref=e101] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDU3ODM2OCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjAzNTQiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJlMDRmYWE3OS04MzFjLTQzMWMtODAyYi1kYTY5MDE1YWVlMDMiLCJzaWQiOiIyNDVfV0VCIiwicHJjIjoiMS44NyIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMzYwMzU0IiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjM5LCJhdmdkaXN0IjowLCJuYnJlcyI6OCwibmJyZWZyZXQiOm51bGwsInNpZHMiOiIyNjVfV0VCLDIwNjVfV0VCLDIwODFfV0VCLDEyODhfV0VCLDIyNThfV0VCLDIwOTJfV0VCLDI1N19XRUIsMjQ1X1dFQiIsImNsa3VybGFmZiI6MSwiY2xrdXJsYWZmX3ByZ2lkIjo3MDM4OCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yNDVfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDM2MDM1NFx1MDAyNnByYz0xLjg3XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0xXHUwMDI2Y2xrdXJsYWZmX3ByZ2lkPTcwMzg4XHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249Q0FcdTAwMjZ1bG9jX2NpdHk9Q2FscGVsbGFcdTAwMjZ1bG9jX3ppcGNvZGU9OTU0MThcdTAwMjZ1bG9jX2xhdD0zOS4yM1x1MDAyNnVsb2NfbG5nPS0xMjMuMjBcdTAwMjZ1cmw9YUhSMGNITTZMeTluYjNSdkxuZGhiRzFoY25RdVkyOXRMMk12TXpreU9EUTBMelUyTlRjd05pODVNemd6UDNabGFEMWhabVltYzI5MWNtTmxhV1E5YVcxd1h6QXdNREF4TVRFeE1qSXlNak16TXpNME5DWnpkV0pKWkRFOU5qaGxOVFU1TnpFMk1HRTFNakpqTnpSallUQmpOamN3Sm5OMVlrbGtNajE3VTFkT0xVeEZRVVJKUkgwbWMzVmlTV1F6UFRBd05EUTNNREF6TmpBek5UUW1jM1ZpU1dRMFBYdFRWMDR0UTB4SlJIMG1kVDFvZEhSd2N5VXpZU1V5WmlVeVpuZDNkeTUzWVd4dFlYSjBMbU52YlNVeVptbHdKVEptVEhWdVkyaGhZbXhsY3kxT1lXTm9iM010UTJobFpYTmxMVVJwY0MxVFlXeHpZUzFMYVdSekxVeDFibU5vTFZOdVlXTnJMVFF0TkMxdmVpMVVjbUY1SlRKbU1UQTBOVEl5T1RRbE0yWm1hV3gwWlhKekpUTmtKVFZpSlRJMU4wSWxNakpwYm5SbGJuUWxNaklsTTJFbE1qSnlaWFJoYVd4bGNpVXlNaVV5WXlVeU1uWmhiSFZsY3lVeU1pVXpZU1UxWWlVeU1sZGhiRzFoY25RbE1qSWxOV1FsTWpVM1JDVTFaQSUzZCUzZFx1MDAyNnY9MTc5NzYyMDU3ODM2NVx1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1ZDJGc2JXRnlkQzVqYjIwdmFYQXZUSFZ1WTJoaFlteGxjeTFPWVdOb2IzTXRRMmhsWlhObExVUnBjQzFUWVd4ellTMUxhV1J6TFV4MWJtTm9MVk51WVdOckxUUXROQzF2ZWkxVWNtRjVMekV3TkRVeU1qazBQMlpwYkhSbGNuTTlXeVUzUWlKcGJuUmxiblFpT2lKeVpYUmhhV3hsY2lJc0luWmhiSFZsY3lJNld5SlhZV3h0WVhKMElsMGxOMFJkIiwibGVhZGlkIjoiNzhhOWE5ZDgxNWQzNDZjMDgwMWRkM2QzYWNmOGMwMTQiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMzYwMzU0LW5hY2hvcy13aXRoLWNoZWVzZS1kaXAtYW5kLXNhbHNhIiwic191cmwiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMzYwMzU0LW5hY2hvcy13aXRoLWNoZWVzZS1kaXAtYW5kLXNhbHNhIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTgzNjI3MDEwYjA4YWFiOTdmZjY3Iiwic19pZCI6IjZiMjU4MzYyNzAxMGIwOGFhYjk3ZmY2NyJ9
                  - generic [ref=e103]:
                    - generic [ref=e104]: Walmart
                    - img [ref=e105]
                - link "Amazon (opens in a new window)" [ref=e107] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDU3ODM2NyIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjAzNTQiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIxMTZiZjFlYy1kMmE4LTQ4YjktODIwNC02YzJjZmRiYzEyMmYiLCJzaWQiOiIyNjVfV0VCIiwicHJjIjoiMS44NyIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMzYwMzU0IiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjM5LCJhdmdkaXN0IjowLCJuYnJlcyI6OCwibmJyZWZyZXQiOm51bGwsInNpZHMiOiIyNjVfV0VCLDIwNjVfV0VCLDIwODFfV0VCLDEyODhfV0VCLDIyNThfV0VCLDIwOTJfV0VCLDI1N19XRUIsMjQ1X1dFQiIsImNsa3VybGFmZiI6MSwiY2xrdXJsYWZmX3ByZ2lkIjoxMjMsImNsa3VybHQiOjMsInVybCI6Imh0dHBzOi8vd3RiLWFwaS1odWIuc3dhdmVuLmNvbS93dGIvdjMvb3V0Ym91bmRfY2xpY2s/d3RiaWQ9NjhlNTU5NzE2MGE1MjJjNzRjYTBjNjcwXHUwMDI2bW9kdWxlPXd0Ylx1MDAyNnRvdWNocG9pbnQ9QVBJXHUwMDI2bGFuZz1cdTAwMjZzaWQ9MjY1X1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAzNjAzNTRcdTAwMjZwcmM9MS44N1x1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MVx1MDAyNmNsa3VybGFmZl9wcmdpZD0xMjNcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1DQVx1MDAyNnVsb2NfY2l0eT1DYWxwZWxsYVx1MDAyNnVsb2NfemlwY29kZT05NTQxOFx1MDAyNnVsb2NfbGF0PTM5LjIzXHUwMDI2dWxvY19sbmc9LTEyMy4yMFx1MDAyNnVybD1hSFIwY0hNNkx5OTNkM2N1WVcxaGVtOXVMbU52YlM5a2NDOUNNREF4TWxNMFdEQkRQM1JoWnowbWRHZzlNV2R3Sm0wOVFWUldVRVJMU1V0WU1FUkZVZyUzZCUzZFx1MDAyNnY9MTc5NzYyMDU3ODM2NVx1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1WVcxaGVtOXVMbU52YlM5a2NDOUNNREF4TWxNMFdEQkRQM1JvUFRGbmNDWnRQVUZVVmxCRVMwbExXREJFUlZJJTNkIiwibGVhZGlkIjoiN2EyMGMyODIyMmE4NDhlZGFkNDIxMzFmOTk0ODRlMGEiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMzYwMzU0LW5hY2hvcy13aXRoLWNoZWVzZS1kaXAtYW5kLXNhbHNhIiwic191cmwiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMzYwMzU0LW5hY2hvcy13aXRoLWNoZWVzZS1kaXAtYW5kLXNhbHNhIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTgzNjI3MDEwYjA4YWFiOTdmZjY3Iiwic19pZCI6IjZiMjU4MzYyNzAxMGIwOGFhYjk3ZmY2NyJ9
                  - generic [ref=e109]:
                    - generic [ref=e110]: Amazon
                    - img [ref=e111]
                - link "Dollar General (opens in a new window)" [ref=e113] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDU3ODM2NyIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjAzNTQiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI3N2NmMDg3NC04ODQzLTRmNDItYTAyNC0yMjAyZjUxNmUxNDEiLCJzaWQiOiIyMDY1X1dFQiIsInByYyI6IjIuNjUiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDM2MDM1NCIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6Mi4zOSwiYXZnZGlzdCI6MCwibmJyZXMiOjgsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDY1X1dFQiwyMDgxX1dFQiwxMjg4X1dFQiwyMjU4X1dFQiwyMDkyX1dFQiwyNTdfV0VCLDI0NV9XRUIiLCJjbGt1cmxhZmYiOjAsImNsa3VybGFmZl9wcmdpZCI6bnVsbCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yMDY1X1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAzNjAzNTRcdTAwMjZwcmM9Mi42NVx1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MFx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPUNBXHUwMDI2dWxvY19jaXR5PUNhbHBlbGxhXHUwMDI2dWxvY196aXBjb2RlPTk1NDE4XHUwMDI2dWxvY19sYXQ9MzkuMjNcdTAwMjZ1bG9jX2xuZz0tMTIzLjIwXHUwMDI2dXJsPWFIUjBjSE02THk5M2QzY3VaRzlzYkdGeVoyVnVaWEpoYkM1amIyMHZjQzlzZFc1amFHRmliR1Z6TFc1aFkyaHZjeTEzYVhSb0xXTm9aV1Z6WlMxa2FYQXRZVzVrTFhOaGJITmhMVzk2TFhCaFkyc3ZORFEzTURBek5qQXpOVFElMmZkWFJ0WDNOdmRYSmpaVDFyY21GbWRDdG9aV2x1ZWlaMWRHMWZiV1ZrYVhWdFBXMXBhMjFoYTE5eVpXWmxjbkpoYkNaMWRHMWZZMkZ0Y0dGcFoyNDlUSFZ1WTJoaFlteGxjeXN0SzBGUVNTWjFkRzFmWTI5dWRHVnVkRDFzZFc1amFHRmliR1Z6XHUwMDI2dj0xNzk3NjIwNTc4MzY1XHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VaRzlzYkdGeVoyVnVaWEpoYkM1amIyMHZjQzlzZFc1amFHRmliR1Z6TFc1aFkyaHZjeTEzYVhSb0xXTm9aV1Z6WlMxa2FYQXRZVzVrTFhOaGJITmhMVzk2TFhCaFkyc3ZORFEzTURBek5qQXpOVFElM2QiLCJsZWFkaWQiOiJkN2ZkYjFmYTg3YmQ0YjJlYjE4YjEwNjk5OGY2ZTcwMiIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAzNjAzNTQtbmFjaG9zLXdpdGgtY2hlZXNlLWRpcC1hbmQtc2Fsc2EiLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAzNjAzNTQtbmFjaG9zLXdpdGgtY2hlZXNlLWRpcC1hbmQtc2Fsc2EiLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI1ODM2MjcwMTBiMDhhYWI5N2ZmNjciLCJzX2lkIjoiNmIyNTgzNjI3MDEwYjA4YWFiOTdmZjY3In0=
                  - generic [ref=e115]:
                    - generic [ref=e116]: Dollar General
                    - img [ref=e117]
                - link "Food 4 Less (opens in a new window)" [ref=e119] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYyMDU3ODM2OCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjAzNTQiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJjNWNiM2U5Ny1kODNkLTQwNjQtODJlYy0wMmIxMmY4MzQ0MjIiLCJzaWQiOiIyMDgxX1dFQiIsInByYyI6IjIuMjkiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDM2MDM1NCIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6Mi4zOSwiYXZnZGlzdCI6MCwibmJyZXMiOjgsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDY1X1dFQiwyMDgxX1dFQiwxMjg4X1dFQiwyMjU4X1dFQiwyMDkyX1dFQiwyNTdfV0VCLDI0NV9XRUIiLCJjbGt1cmxhZmYiOjAsImNsa3VybGFmZl9wcmdpZCI6bnVsbCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yMDgxX1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAzNjAzNTRcdTAwMjZwcmM9Mi4yOVx1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MFx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPUNBXHUwMDI2dWxvY19jaXR5PUNhbHBlbGxhXHUwMDI2dWxvY196aXBjb2RlPTk1NDE4XHUwMDI2dWxvY19sYXQ9MzkuMjNcdTAwMjZ1bG9jX2xuZz0tMTIzLjIwXHUwMDI2dXJsPWFIUjBjSE02THk5M2QzY3VabTl2WkRSc1pYTnpMbU52YlM5d0wyeDFibU5vWVdKc1pYTXRibUZqYUc5ekxYZHBkR2d0WTJobFpYTmxMV1JwY0MxaGJtUXRjMkZzYzJFdGNHRmpheTh3TURBME5EY3dNRE0yTURNMVAzVjBiVjl6YjNWeVkyVTlhM0poWm5RcmFHVnBibm9tZFhSdFgyMWxaR2wxYlQxdGFXdHRZV3RmY21WbVpYSnlZV3dtZFhSdFgyTmhiWEJoYVdkdVBVeDFibU5vWVdKc1pYTXJMU3RCVUVrbWRYUnRYMk52Ym5SbGJuUTliSFZ1WTJoaFlteGxjdyUzZCUzZFx1MDAyNnY9MTc5NzYyMDU3ODM2NVx1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1Wm05dlpEUnNaWE56TG1OdmJTOXdMMngxYm1Ob1lXSnNaWE10Ym1GamFHOXpMWGRwZEdndFkyaGxaWE5sTFdScGNDMWhibVF0YzJGc2MyRXRjR0ZqYXk4d01EQTBORGN3TURNMk1ETTEiLCJsZWFkaWQiOiIzMDhhMWVjMjcyNTA0ODg1YWY3YmRkOGM1MzFiZjJlOCIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAzNjAzNTQtbmFjaG9zLXdpdGgtY2hlZXNlLWRpcC1hbmQtc2Fsc2EiLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAzNjAzNTQtbmFjaG9zLXdpdGgtY2hlZXNlLWRpcC1hbmQtc2Fsc2EiLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI1ODM2MjcwMTBiMDhhYWI5N2ZmNjciLCJzX2lkIjoiNmIyNTgzNjI3MDEwYjA4YWFiOTdmZjY3In0=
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
                      - button "463 reviews with 5 stars." [ref=e204] [cursor=pointer]:
                        - paragraph [ref=e205]:
                          - text: 5 stars
                          - generic [ref=e206]: stars
                        - generic [ref=e209]:
                          - text: "463"
                          - generic [ref=e210]: 463 reviews with 5 stars.
                      - button "101 reviews with 4 stars." [ref=e211] [cursor=pointer]:
                        - paragraph [ref=e212]:
                          - text: 4 stars
                          - generic [ref=e213]: stars
                        - generic [ref=e216]:
                          - text: "101"
                          - generic [ref=e217]: 101 reviews with 4 stars.
                      - button "42 reviews with 3 stars." [ref=e218] [cursor=pointer]:
                        - paragraph [ref=e219]:
                          - text: 3 stars
                          - generic [ref=e220]: stars
                        - generic [ref=e223]:
                          - text: "42"
                          - generic [ref=e224]: 42 reviews with 3 stars.
                      - button "15 reviews with 2 stars." [ref=e225] [cursor=pointer]:
                        - paragraph [ref=e226]:
                          - text: 2 stars
                          - generic [ref=e227]: stars
                        - generic [ref=e230]:
                          - text: "15"
                          - generic [ref=e231]: 15 reviews with 2 stars.
                      - button "2 reviews with 1 star." [ref=e232] [cursor=pointer]:
                        - paragraph [ref=e233]:
                          - text: 1 star
                          - generic [ref=e234]: stars
                        - generic [ref=e237]:
                          - text: "2"
                          - generic [ref=e238]: 2 reviews with 1 star.
                - region "Overall Rating" [ref=e240]:
                  - heading "Overall Rating" [level=3] [ref=e241]
                  - generic [ref=e243]:
                    - generic [ref=e244]: "4.6"
                    - button "4.6 out of 5 stars. Read 623 reviews for Lunchables Nachos with Cheese Dip and Salsa, 4.4 oz Pack. This action will navigate to reviews." [ref=e245] [cursor=pointer]:
                      - generic [ref=e246]:
                        - generic [ref=e247]:
                          - img [ref=e248]
                          - img [ref=e250]
                          - img [ref=e252]
                          - img [ref=e254]
                          - img [ref=e256]
                        - text: 623 Reviews
            - generic [ref=e259]:
              - heading "Filter Reviews" [level=3] [ref=e260]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e263] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e265]
            - generic [ref=e270]:
              - status [ref=e271]
              - status [ref=e272]: 1 to 5 of 623 Reviews .
              - generic [ref=e273]:
                - generic [ref=e274]: 1 – 5 of 623 Reviews
                - generic [ref=e279]:
                  - generic [ref=e281]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e282] [cursor=pointer]:
                    - generic [ref=e284]: Most Recent
                  - img [ref=e286]
            - region "Reviews" [ref=e291]:
              - region "Love these!. 1 out of 5 Reviews, Ratings 5 out of 5." [ref=e292]:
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
                      - heading "Love these!" [level=3] [ref=e313]
                      - generic [ref=e315]:
                        - generic [ref=e317]:
                          - button "See ShawntiaraM profile." [disabled]: ShawntiaraM
                        - button "Received Free Product" [ref=e319] [cursor=pointer]:
                          - generic [ref=e320]:
                            - img [ref=e322]
                            - text: Received Free Product
                        - generic [ref=e332]: 20 days ago
                  - generic [ref=e334]:
                    - generic [ref=e335]: This lunchable is a nice snack to have for in between meals. It is the perfect size. It was fresh, not stale or old. I personally prefer it too be not too cold. The cheese is my favorite dip out of it and the salsa. I wish the cheese was bit bigger, otherwise it is great. I’ve loved these lunchables since grade school.
                    - list [ref=e336]:
                      - listitem [ref=e337]:
                        - button "5 out of 5 stars. Love these!. Review photo 1. This action will open a modal dialog." [ref=e338] [cursor=pointer]:
                          - img "Review photo 1." [ref=e339]
              - region "Great quick snack. 2 out of 5 Reviews, Ratings 5 out of 5." [ref=e340]:
                - generic [ref=e345]:
                  - generic [ref=e346]:
                    - img "5 out of 5 stars." [ref=e347]:
                      - generic [ref=e348]:
                        - img [ref=e349]
                        - img [ref=e351]
                        - img [ref=e353]
                        - img [ref=e355]
                        - img [ref=e357]
                      - generic [ref=e359]: 5 out of 5 stars.
                    - generic [ref=e360]:
                      - heading "Great quick snack" [level=3] [ref=e361]
                      - generic [ref=e363]:
                        - generic [ref=e365]:
                          - button "See RoksanaM profile." [disabled]: RoksanaM
                        - generic [ref=e367]: a month ago
                  - generic [ref=e370]: Nachos! This is a fun twist on regular lunchables. It’s different but delicious nonetheless . If you’re craving a quick snack grab this box you won’t regret it.
              - region "Yummy. 3 out of 5 Reviews, Ratings 5 out of 5." [ref=e371]:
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
                      - heading "Yummy" [level=3] [ref=e392]
                      - generic [ref=e394]:
                        - generic [ref=e396]:
                          - button "See KimberlyI profile." [disabled]: KimberlyI
                        - button "Received Free Product" [ref=e398] [cursor=pointer]:
                          - generic [ref=e399]:
                            - img [ref=e401]
                            - text: Received Free Product
                        - generic [ref=e411]: a month ago
                  - generic [ref=e413]:
                    - generic [ref=e414]: The nacho lunchables have always been my favorite and now my toddler loves them too. We usually share a pack together and he always asks for nachos when we're at the store. Nice little childhood thing to share with my kid lol
                    - list [ref=e415]:
                      - listitem [ref=e416]:
                        - button "5 out of 5 stars. Yummy. Review photo 1. This action will open a modal dialog." [ref=e417] [cursor=pointer]:
                          - img "Review photo 1." [ref=e418]
                      - listitem [ref=e419]:
                        - button "5 out of 5 stars. Yummy. Review photo 2. This action will open a modal dialog." [ref=e420] [cursor=pointer]:
                          - img "Review photo 2." [ref=e421]
              - region "Favorite. 4 out of 5 Reviews, Ratings 5 out of 5." [ref=e422]:
                - generic [ref=e427]:
                  - generic [ref=e428]:
                    - img "5 out of 5 stars." [ref=e429]:
                      - generic [ref=e430]:
                        - img [ref=e431]
                        - img [ref=e433]
                        - img [ref=e435]
                        - img [ref=e437]
                        - img [ref=e439]
                      - generic [ref=e441]: 5 out of 5 stars.
                    - generic [ref=e442]:
                      - heading "Favorite" [level=3] [ref=e443]
                      - generic [ref=e445]:
                        - generic [ref=e447]:
                          - button "See PaigeS profile." [disabled]: PaigeS
                        - button "Received Free Product" [ref=e449] [cursor=pointer]:
                          - generic [ref=e450]:
                            - img [ref=e452]
                            - text: Received Free Product
                        - generic [ref=e462]: 2 months ago
                  - generic [ref=e464]:
                    - generic [ref=e465]: This is my go to lunchable when I need to grab a quick snack or quick lunch! Perfectly balance of salty and “spicy”. Super easy to store even when you buy multiple because they stack easily!
                    - list [ref=e466]:
                      - listitem [ref=e467]:
                        - button "5 out of 5 stars. Favorite. Review photo 1. This action will open a modal dialog." [ref=e468] [cursor=pointer]:
                          - img "Review photo 1." [ref=e469]
                      - listitem [ref=e470]:
                        - button "5 out of 5 stars. Favorite. Review photo 2. This action will open a modal dialog." [ref=e471] [cursor=pointer]:
                          - img "Review photo 2." [ref=e472]
              - region "The best nachos!. 5 out of 5 Reviews, Ratings 5 out of 5." [ref=e473]:
                - generic [ref=e478]:
                  - generic [ref=e479]:
                    - img "5 out of 5 stars." [ref=e480]:
                      - generic [ref=e481]:
                        - img [ref=e482]
                        - img [ref=e484]
                        - img [ref=e486]
                        - img [ref=e488]
                        - img [ref=e490]
                      - generic [ref=e492]: 5 out of 5 stars.
                    - generic [ref=e493]:
                      - heading "The best nachos!" [level=3] [ref=e494]
                      - generic [ref=e496]:
                        - generic [ref=e498]:
                          - button "See GabreyelleL profile." [disabled]: GabreyelleL
                        - generic [ref=e500]: 3 months ago
                  - generic [ref=e503]: My family loves these. We stock these every week. We warm them up so that the salsa, chips and cheese are warm! Can be ate cold so also easy for on the go! So convenient!
            - generic [ref=e504]:
              - status [ref=e505]
              - status [ref=e506]
              - generic [ref=e507]:
                - generic [ref=e508]: 1 – 5 of 623 Reviews
                - button "Previous Reviews" [disabled] [ref=e509]:
                  - generic [ref=e510]: Previous Reviews
                  - img [ref=e512]
                - button "Next Reviews" [ref=e518] [cursor=pointer]:
                  - generic [ref=e519]: Next Reviews
                  - img [ref=e521]
        - paragraph [ref=e527]:
          - time [ref=e528]: Updated October 15, 2026
    - contentinfo [ref=e529]:
      - generic [ref=e530]:
        - generic [ref=e531]:
          - generic [ref=e532]:
            - heading "Lunchables" [level=2] [ref=e533]
            - list [ref=e534]:
              - listitem [ref=e535]:
                - link "Home" [ref=e537] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e538]: Home
              - listitem [ref=e539]:
                - link "Kids Site" [ref=e541] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e542]: Kids Site
              - listitem [ref=e543]:
                - link "Parents Site" [ref=e545] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e546]: Parents Site
              - listitem [ref=e547]:
                - link "Contact Us (opens in a new window)" [ref=e549] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e550]: Contact Us
                  - img [ref=e551]
              - listitem [ref=e553]:
                - link "FAQ" [ref=e555] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e556]: FAQ
              - listitem [ref=e557]:
                - link "Product Locator (opens in a new window)" [ref=e559] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e560]: Product Locator
                  - img [ref=e561]
              - listitem [ref=e563]:
                - link "Join TasteVIP (opens in a new window)" [ref=e565] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e566]: Join TasteVIP
                  - img [ref=e567]
          - generic [ref=e569]:
            - heading "Our Products" [level=2] [ref=e570]
            - list [ref=e571]:
              - listitem [ref=e572]:
                - link "Products Hub" [ref=e574] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e575]: Products Hub
              - listitem [ref=e576]:
                - link "Dunkables" [ref=e578] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e579]: Dunkables
              - listitem [ref=e580]:
                - link "Grilled Cheesies" [ref=e582] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e583]: Grilled Cheesies
          - generic [ref=e584]:
            - heading "Our Company" [level=2] [ref=e585]
            - list [ref=e586]:
              - listitem [ref=e587]:
                - link "Corporate (opens in a new window)" [ref=e589] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e590]: Corporate
                  - img [ref=e591]
        - generic [ref=e594]:
          - heading "Follow Us" [level=2] [ref=e596]
          - list [ref=e597]:
            - listitem [ref=e598]:
              - link "TikTok (opens in a new window)" [ref=e599] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e600]
            - listitem [ref=e602]:
              - link "Instagram (opens in a new window)" [ref=e603] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e604]
            - listitem [ref=e608]:
              - link "Youtube (opens in a new window)" [ref=e609] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e610]
      - separator [ref=e613]
      - generic [ref=e614]:
        - paragraph [ref=e615]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e616]:
          - link "Terms and Conditions (opens in a new window)" [ref=e618] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e619]: Terms and Conditions
            - img [ref=e620]
          - link "Privacy Notice (opens in a new window)" [ref=e624] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e625]: Privacy Notice
            - img [ref=e626]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e630] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e631]: Do Not Sell or Share my Personal Information
            - img [ref=e632]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e636] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e637]: Limit the Use of My Sensitive Personal Information
            - img [ref=e638]
  - alert [ref=e640]
  - generic [ref=e641] [cursor=pointer]:
    - button "Cookies Settings" [ref=e643]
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