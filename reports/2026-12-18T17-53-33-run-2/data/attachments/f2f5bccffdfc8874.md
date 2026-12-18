# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616282931&lang=en&opscode=9663&area=clientdom&pageid=9525599c-7134-469b-b567-e2f0aee36e57&iid=e6ff78b500c747dcac62a446faea94e7&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2469&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616280363&s_id=224f53ce-eb72-487c-a037-19d4234f8440&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616281043&lang=en&opscode=9663&area=main&pageid=9525599c-7134-469b-b567-e2f0aee36e57&iid=e6ff78b500c747dcac62a446faea94e7&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=581&flush=1&s_ts=1797616280363&s_id=224f53ce-eb72-487c-a037-19d4234f8440&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616281668&lang=en&opscode=9663&area=clientdom&pageid=9525599c-7134-469b-b567-e2f0aee36e57&iid=e6ff78b500c747dcac62a446faea94e7&reqpid=0044700075456%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1206&flush=1&s_ts=1797616280363&s_id=224f53ce-eb72-487c-a037-19d4234f8440&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=B0BD77D42A684FF6A169B4000E9DCDA9&RedC=c.clarity.ms&MXFR=1C176589BBCF6DE7163F7DBABFCF6369  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=B0BD77D42A684FF6A169B4000E9DCDA9&MUID=39E59D3336226FA2394E850037796E08  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616281043&lang=en&opscode=9663&area=main&pageid=9525599c-7134-469b-b567-e2f0aee36e57&iid=e6ff78b500c747dcac62a446faea94e7&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=581&flush=1&s_ts=1797616280363&s_id=224f53ce-eb72-487c-a037-19d4234f8440&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616282931&lang=en&opscode=9663&area=clientdom&pageid=9525599c-7134-469b-b567-e2f0aee36e57&iid=e6ff78b500c747dcac62a446faea94e7&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=2469&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616280363&s_id=224f53ce-eb72-487c-a037-19d4234f8440&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616281046&lang=en&opscode=9663&area=main&pageid=9525599c-7134-469b-b567-e2f0aee36e57&iid=e6ff78b500c747dcac62a446faea94e7&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=426&cpus=4&intersectionObs=1&perf_appInit=271&memory=16&perf_conf=4&perf_ifr=141&perf_loader=144&perf_switch=11&perf_mount=55&perf_template=18&log=1&ts=584&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616280363&s_id=224f53ce-eb72-487c-a037-19d4234f8440&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616281668&lang=en&opscode=9663&area=clientdom&pageid=9525599c-7134-469b-b567-e2f0aee36e57&iid=e6ff78b500c747dcac62a446faea94e7&reqpid=0044700075456%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1206&flush=1&s_ts=1797616280363&s_id=224f53ce-eb72-487c-a037-19d4234f8440&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797616280398&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack&url_pathname=%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack&pageId=9525599c-7134-469b-b567-e2f0aee36e57&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=224f53ce-eb72-487c-a037-19d4234f8440&s_ts=1797616280363&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack&flush=1  (network:image)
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
              - link "Ham & Cheddar with Vanilla Creme Cookies and Turkey & American with Chocolate Creme Cookies Variety Pack" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700075456-ham-cheddar-with-vanilla-creme-cookies-and-turkey-american-with-chocolate-creme-cookies-variety-pack
                - paragraph [ref=e65]: Ham & Cheddar with Vanilla Creme Cookies and Turkey & American with Chocolate Creme Cookies Variety Pack
        - generic [ref=e66]:
          - img "Ham & Cheddar with Vanilla Creme Cookies and Turkey & American with Chocolate Creme Cookies Variety Pack" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Ham & Cheddar with Vanilla Creme Cookies and Turkey & American with Chocolate Creme Cookies Variety Pack" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.8 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.8"
                - button "Read 37 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (37)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 20.1 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - generic [ref=e100]:
                - link "Instacart (opens in a new window)" [ref=e101] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjI4MDQwMCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAwNzU0NTYiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI1YmU4ZTc3YS04NWZlLTQ0ZTUtYTA5NS01Mzg0YTBlYjg3MDAiLCJzaWQiOiIxMjg4X1dFQiIsInByYyI6IjEwLjExIiwicHJjX2N1cnJlbmN5IjoiVVNEIiwiZGlzdCI6IjAuMDAiLCJkbHYiOiJIRCIsInF0IjoxLCJpc19idW5kbGUiOm51bGwsImF2cGlkcyI6bnVsbCwiYXZfYXB1aWRzIjpudWxsLCJhdnBpZCI6IjAwNDQ3MDAwNzU0NTYiLCJhdl9hcHVpZCI6bnVsbCwiYXZncGMiOjkuOTQsImF2Z2Rpc3QiOjAsIm5icmVzIjoyLCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjEyODhfV0VCLDIyMjFfMDU5YTBlZjAtZWQ4YS01NmM1LThhMjYtZWNjNTdmM2VmZmQ1IiwiY2xrdXJsYWZmIjoxLCJjbGt1cmxhZmZfcHJnaWQiOjEwMDk1OCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0xMjg4X1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAwNzU0NTZcdTAwMjZwcmM9MTAuMTFcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTFcdTAwMjZjbGt1cmxhZmZfcHJnaWQ9MTAwOTU4XHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249SUxcdTAwMjZ1bG9jX2NpdHk9Q2hpY2Fnb1x1MDAyNnVsb2NfemlwY29kZT02MDYwMlx1MDAyNnVsb2NfbGF0PTQxLjg4XHUwMDI2dWxvY19sbmc9LTg3LjYzXHUwMDI2dXJsPWFIUjBjSE02THk5cGJuTjBZV05oY25RdWIyeHZhWGxpTG01bGRDODNiVEV3V1djJTJmYzNWaVNXUXhQVFk0WlRVMU9UY3hOakJoTlRJeVl6YzBZMkV3WXpZM01DWnpkV0pKWkRJOWUxTlhUaTFNUlVGRVNVUjlKbk4xWWtsa016MHdNRFEwTnpBd01EYzFORFUySm5OMVlrbGtORDE3VTFkT0xVTk1TVVI5Sm5VOWFIUjBjSE1sTTJFbE1tWWxNbVozZDNjdWFXNXpkR0ZqWVhKMExtTnZiU1V5Wm5OMGIzSmxKVEptY0hKdlpIVmpkSE1sTW1ZeU56SXlNelUzXHUwMDI2dj0xNzk3NjE2MjgwNDAwXHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VhVzV6ZEdGallYSjBMbU52YlM5emRHOXlaUzl3Y205a2RXTjBjeTh5TnpJeU16VTMiLCJsZWFkaWQiOiIwZmE5ZTU0OGYzYTQ0OTAxYmJlNmM1NmIyODY0ZmMyMSIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAwNzU0NTYtaGFtLWNoZWRkYXItd2l0aC12YW5pbGxhLWNyZW1lLWNvb2tpZXMtYW5kLXR1cmtleS1hbWVyaWNhbi13aXRoLWNob2NvbGF0ZS1jcmVtZS1jb29raWVzLXZhcmlldHktcGFjayIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDA3NTQ1Ni1oYW0tY2hlZGRhci13aXRoLXZhbmlsbGEtY3JlbWUtY29va2llcy1hbmQtdHVya2V5LWFtZXJpY2FuLXdpdGgtY2hvY29sYXRlLWNyZW1lLWNvb2tpZXMtdmFyaWV0eS1wYWNrIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTcyOTgzYTU3MDk4M2Q2NmZmOTc0Iiwic19pZCI6IjZiMjU3Mjk4M2E1NzA5ODNkNjZmZjk3NCJ9
                  - generic [ref=e103]:
                    - generic [ref=e104]: Instacart
                    - img [ref=e105]
                - link "Uber Eats (opens in a new window)" [ref=e107] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjI4MDQwMCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAwNzU0NTYiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI4MWRmMDRiYS1mZGI2LTQ3NTUtODRlMC1kNjA0NWRkNTA5ODYiLCJzaWQiOiIyMjIxXzA1OWEwZWYwLWVkOGEtNTZjNS04YTI2LWVjYzU3ZjNlZmZkNSIsInByYyI6IjkuNzgiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDA3NTQ1NiIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6OS45NCwiYXZnZGlzdCI6MCwibmJyZXMiOjIsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMTI4OF9XRUIsMjIyMV8wNTlhMGVmMC1lZDhhLTU2YzUtOGEyNi1lY2M1N2YzZWZmZDUiLCJjbGt1cmxhZmYiOjAsImNsa3VybGFmZl9wcmdpZCI6bnVsbCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yMjIxXzA1OWEwZWYwLWVkOGEtNTZjNS04YTI2LWVjYzU3ZjNlZmZkNVx1MDAyNmF2cGlkPTAwNDQ3MDAwNzU0NTZcdTAwMjZwcmM9OS43OFx1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MFx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPUlMXHUwMDI2dWxvY19jaXR5PUNoaWNhZ29cdTAwMjZ1bG9jX3ppcGNvZGU9NjA2MDJcdTAwMjZ1bG9jX2xhdD00MS44OFx1MDAyNnVsb2NfbG5nPS04Ny42M1x1MDAyNnVybD1hSFIwY0hNNkx5OTNkM2N1ZFdKbGNtVmhkSE11WTI5dEwzQnliMlIxWTNRdllpOWxNbU0zT0RJMVpTMDBNR1prTFRWaVlqWXRPV0kxTmkxaE9ERmtNRGhsWW1WallqYyUyZmRYUnRYM052ZFhKalpUMXJjbUZtZEN0b1pXbHVlaVoxZEcxZmJXVmthWFZ0UFcxcGEyMWhhMTl5WldabGNuSmhiQ1oxZEcxZlkyRnRjR0ZwWjI0OVRIVnVZMmhoWW14bGN5c3RLMEZRU1NaMWRHMWZZMjl1ZEdWdWREMXNkVzVqYUdGaWJHVnpcdTAwMjZ2PTE3OTc2MTYyODA0MDBcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdWRXSmxjbVZoZEhNdVkyOXRMM0J5YjJSMVkzUXZZaTlsTW1NM09ESTFaUzAwTUdaa0xUVmlZall0T1dJMU5pMWhPREZrTURobFltVmpZamMlM2QiLCJsZWFkaWQiOiJiNzU2MGNlODY4MWM0MjE3OTI1OWFhOGQ1YzkxZDAxNSIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAwNzU0NTYtaGFtLWNoZWRkYXItd2l0aC12YW5pbGxhLWNyZW1lLWNvb2tpZXMtYW5kLXR1cmtleS1hbWVyaWNhbi13aXRoLWNob2NvbGF0ZS1jcmVtZS1jb29raWVzLXZhcmlldHktcGFjayIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDA3NTQ1Ni1oYW0tY2hlZGRhci13aXRoLXZhbmlsbGEtY3JlbWUtY29va2llcy1hbmQtdHVya2V5LWFtZXJpY2FuLXdpdGgtY2hvY29sYXRlLWNyZW1lLWNvb2tpZXMtdmFyaWV0eS1wYWNrIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTcyOTgzYTU3MDk4M2Q2NmZmOTc0Iiwic19pZCI6IjZiMjU3Mjk4M2E1NzA5ODNkNjZmZjk3NCJ9
                  - generic [ref=e109]:
                    - generic [ref=e110]: Uber Eats
                    - img [ref=e111]
              - button "See All Stores" [ref=e114] [cursor=pointer]:
                - generic [ref=e115]:
                  - generic [ref=e116]: See All Stores
                  - img [ref=e117]
            - separator [ref=e121]
            - generic [ref=e122]:
              - heading "Product Information" [level=3] [ref=e123]
              - generic [ref=e125]:
                - heading "Product Benefits" [level=4] [ref=e126]:
                  - button "Product Benefits" [ref=e127] [cursor=pointer]:
                    - generic [ref=e128]: Product Benefits
                    - img [ref=e130]
                - separator [ref=e133]
                - heading "Description" [level=4] [ref=e134]:
                  - button "Description" [ref=e135] [cursor=pointer]:
                    - generic [ref=e136]: Description
                    - img [ref=e138]
                - separator [ref=e141]
                - heading "Nutritional Facts" [level=4] [ref=e142]:
                  - button "Nutritional Facts" [ref=e143] [cursor=pointer]:
                    - generic [ref=e144]: Nutritional Facts
                    - img [ref=e146]
                - separator [ref=e149]
                - heading "Ingredients" [level=4] [ref=e150]:
                  - button "Ingredients" [ref=e151] [cursor=pointer]:
                    - generic [ref=e152]: Ingredients
                    - img [ref=e154]
                - separator [ref=e157]
                - heading "Allergen Info" [level=4] [ref=e158]:
                  - button "Allergen Info" [ref=e159] [cursor=pointer]:
                    - generic [ref=e160]: Allergen Info
                    - img [ref=e162]
                - separator [ref=e165]
                - heading "How to Use" [level=4] [ref=e166]:
                  - button "How to Use" [ref=e167] [cursor=pointer]:
                    - generic [ref=e168]: How to Use
                    - img [ref=e170]
            - generic:
              - generic:
                - button "Buy Online":
                  - generic:
                    - generic: Buy Online
                    - generic:
                      - img
        - generic [ref=e175]:
          - alert [ref=e176]
          - generic [ref=e177]:
            - heading "Customer Reviews" [level=2] [ref=e179]
            - generic [ref=e180]:
              - button "Bazaarvoice Authentic Reviews" [ref=e183] [cursor=pointer]:
                - img "The trustmark icon that reveals a popup describing BV authenticity" [ref=e184]
              - generic [ref=e185]:
                - generic [ref=e187]:
                  - heading "Rating Snapshot" [level=3] [ref=e188]
                  - generic [ref=e189]:
                    - generic [ref=e190]: Select a row below to filter reviews.
                    - group "Rating Snapshot" [ref=e191]:
                      - button "30 reviews with 5 stars." [ref=e192] [cursor=pointer]:
                        - paragraph [ref=e193]:
                          - text: 5 stars
                          - generic [ref=e194]: stars
                        - generic [ref=e197]:
                          - text: "30"
                          - generic [ref=e198]: 30 reviews with 5 stars.
                      - button "7 reviews with 4 stars." [ref=e199] [cursor=pointer]:
                        - paragraph [ref=e200]:
                          - text: 4 stars
                          - generic [ref=e201]: stars
                        - generic [ref=e204]:
                          - text: "7"
                          - generic [ref=e205]: 7 reviews with 4 stars.
                      - button "0 reviews with 3 stars." [ref=e206] [cursor=pointer]:
                        - paragraph [ref=e207]:
                          - text: 3 stars
                          - generic [ref=e208]: stars
                        - generic [ref=e210]:
                          - text: "0"
                          - generic [ref=e211]: 0 reviews with 3 stars.
                      - button "0 reviews with 2 stars." [ref=e212] [cursor=pointer]:
                        - paragraph [ref=e213]:
                          - text: 2 stars
                          - generic [ref=e214]: stars
                        - generic [ref=e216]:
                          - text: "0"
                          - generic [ref=e217]: 0 reviews with 2 stars.
                      - button "0 reviews with 1 star." [ref=e218] [cursor=pointer]:
                        - paragraph [ref=e219]:
                          - text: 1 star
                          - generic [ref=e220]: stars
                        - generic [ref=e222]:
                          - text: "0"
                          - generic [ref=e223]: 0 reviews with 1 star.
                - region "Overall Rating" [ref=e225]:
                  - heading "Overall Rating" [level=3] [ref=e226]
                  - generic [ref=e228]:
                    - generic [ref=e229]: "4.8"
                    - button "4.8 out of 5 stars. Read 37 reviews for Lunchables Ham & Cheddar with Vanilla Creme Cookies and Turkey & American with Chocolate Creme Cookies Variety Pack, 6 ct Pack. This action will navigate to reviews." [ref=e230] [cursor=pointer]:
                      - generic [ref=e231]:
                        - generic [ref=e232]:
                          - img [ref=e233]
                          - img [ref=e235]
                          - img [ref=e237]
                          - img [ref=e239]
                          - img [ref=e241]
                        - text: 37 Reviews
            - generic [ref=e244]:
              - heading "Filter Reviews" [level=3] [ref=e245]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e248] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e250]
            - generic [ref=e255]:
              - status [ref=e256]
              - status [ref=e257]: 1 to 5 of 37 Reviews .
              - generic [ref=e258]:
                - generic [ref=e259]: 1 – 5 of 37 Reviews
                - generic [ref=e264]:
                  - generic [ref=e266]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e267] [cursor=pointer]:
                    - generic [ref=e269]: Most Recent
                  - img [ref=e271]
            - region "Reviews" [ref=e276]:
              - region "Convenience and nostalgia.. 1 out of 5 Reviews, Ratings 5 out of 5." [ref=e277]:
                - generic [ref=e282]:
                  - generic [ref=e283]:
                    - img "5 out of 5 stars." [ref=e284]:
                      - generic [ref=e285]:
                        - img [ref=e286]
                        - img [ref=e288]
                        - img [ref=e290]
                        - img [ref=e292]
                        - img [ref=e294]
                      - generic [ref=e296]: 5 out of 5 stars.
                    - generic [ref=e297]:
                      - heading "Convenience and nostalgia." [level=3] [ref=e298]
                      - generic [ref=e300]:
                        - generic [ref=e302]:
                          - button "See SarahH profile." [disabled]: SarahH
                        - generic [ref=e304]: 29 days ago
                  - generic [ref=e307]: Lunchables, the quintessential pack lunch that everyone remembers fondly from elementary school. Super convenient—you can never go wrong (plus two for one?!)—and it comes with dessert!
              - region "Love. 2 out of 5 Reviews, Ratings 5 out of 5." [ref=e308]:
                - generic [ref=e313]:
                  - generic [ref=e314]:
                    - img "5 out of 5 stars." [ref=e315]:
                      - generic [ref=e316]:
                        - img [ref=e317]
                        - img [ref=e319]
                        - img [ref=e321]
                        - img [ref=e323]
                        - img [ref=e325]
                      - generic [ref=e327]: 5 out of 5 stars.
                    - generic [ref=e328]:
                      - heading "Love" [level=3] [ref=e329]
                      - generic [ref=e331]:
                        - generic [ref=e333]:
                          - button "See KariE profile." [disabled]: KariE
                        - generic [ref=e335]: 3 months ago
                  - generic [ref=e338]: Come on! Who doesn’t love lunchables! This forever will be my go to for a quick snack whether on the go, at work, or simply just while watching tv!!
              - region "Convenientand good tasty. 3 out of 5 Reviews, Ratings 5 out of 5." [ref=e339]:
                - generic [ref=e344]:
                  - generic [ref=e345]:
                    - img "5 out of 5 stars." [ref=e346]:
                      - generic [ref=e347]:
                        - img [ref=e348]
                        - img [ref=e350]
                        - img [ref=e352]
                        - img [ref=e354]
                        - img [ref=e356]
                      - generic [ref=e358]: 5 out of 5 stars.
                    - generic [ref=e359]:
                      - heading "Convenientand good tasty" [level=3] [ref=e360]
                      - generic [ref=e362]:
                        - generic [ref=e364]:
                          - button "See ThuyVanB profile." [disabled]: ThuyVanB
                        - generic [ref=e366]: 4 months ago
                  - generic [ref=e368]:
                    - generic [ref=e369]: Convenient and good tasty. I always have at less one in my backpack when I go out. My daughter also love it for lunch outside. I thi ks everyone love it because it’s taste
                    - list [ref=e370]:
                      - listitem [ref=e371]:
                        - button "5 out of 5 stars. Convenientand good tasty. Review photo 1. This action will open a modal dialog." [ref=e372] [cursor=pointer]:
                          - img "Review photo 1." [ref=e373]
              - region "They are easy and pretty good!. 4 out of 5 Reviews, Ratings 5 out of 5." [ref=e374]:
                - generic [ref=e379]:
                  - generic [ref=e380]:
                    - img "5 out of 5 stars." [ref=e381]:
                      - generic [ref=e382]:
                        - img [ref=e383]
                        - img [ref=e385]
                        - img [ref=e387]
                        - img [ref=e389]
                        - img [ref=e391]
                      - generic [ref=e393]: 5 out of 5 stars.
                    - generic [ref=e394]:
                      - heading "They are easy and pretty good!" [level=3] [ref=e395]
                      - generic [ref=e397]:
                        - generic [ref=e399]:
                          - button "See ZynthiaM profile." [disabled]: ZynthiaM
                        - generic [ref=e401]: 4 months ago
                  - generic [ref=e404]: I love lunchables. Very easy very simple. Easy to grab for the kids and great snack. You can just put it in the fridge till you want to eat them or have them as lunch. I’ve never had a problem with there packaging everything stays in place.
              - region "Quick, easy on the go!. 5 out of 5 Reviews, Ratings 5 out of 5." [ref=e405]:
                - generic [ref=e410]:
                  - generic [ref=e411]:
                    - img "5 out of 5 stars." [ref=e412]:
                      - generic [ref=e413]:
                        - img [ref=e414]
                        - img [ref=e416]
                        - img [ref=e418]
                        - img [ref=e420]
                        - img [ref=e422]
                      - generic [ref=e424]: 5 out of 5 stars.
                    - generic [ref=e425]:
                      - heading "Quick, easy on the go!" [level=3] [ref=e426]
                      - generic [ref=e428]:
                        - generic [ref=e430]:
                          - button "See JenniferD profile." [disabled]: JenniferD
                        - generic [ref=e432]: 6 months ago
                  - generic [ref=e435]: Lunchables offer a truly convenient solution for busy schedules. Their quick and easy preparation makes them an ideal choice for a satisfying meal on the go. The delightful taste further enhances the overall enjoyment of these portable snacks. Furthermore, their excellent storability ensures freshness for extended periods. These products are a testament to thoughtful design for modern lifestyles.
            - generic [ref=e436]:
              - status [ref=e437]
              - status [ref=e438]
              - generic [ref=e439]:
                - generic [ref=e440]: 1 – 5 of 37 Reviews
                - button "Previous Reviews" [disabled] [ref=e441]:
                  - generic [ref=e442]: Previous Reviews
                  - img [ref=e444]
                - button "Next Reviews" [ref=e450] [cursor=pointer]:
                  - generic [ref=e451]: Next Reviews
                  - img [ref=e453]
        - paragraph [ref=e459]:
          - time [ref=e460]: Updated November 14, 2026
    - contentinfo [ref=e461]:
      - generic [ref=e462]:
        - generic [ref=e463]:
          - generic [ref=e464]:
            - heading "Lunchables" [level=2] [ref=e465]
            - list [ref=e466]:
              - listitem [ref=e467]:
                - link "Home" [ref=e469] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e470]: Home
              - listitem [ref=e471]:
                - link "Kids Site" [ref=e473] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e474]: Kids Site
              - listitem [ref=e475]:
                - link "Parents Site" [ref=e477] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e478]: Parents Site
              - listitem [ref=e479]:
                - link "Contact Us (opens in a new window)" [ref=e481] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e482]: Contact Us
                  - img [ref=e483]
              - listitem [ref=e485]:
                - link "FAQ" [ref=e487] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e488]: FAQ
              - listitem [ref=e489]:
                - link "Product Locator (opens in a new window)" [ref=e491] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e492]: Product Locator
                  - img [ref=e493]
              - listitem [ref=e495]:
                - link "Join TasteVIP (opens in a new window)" [ref=e497] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e498]: Join TasteVIP
                  - img [ref=e499]
          - generic [ref=e501]:
            - heading "Our Products" [level=2] [ref=e502]
            - list [ref=e503]:
              - listitem [ref=e504]:
                - link "Products Hub" [ref=e506] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e507]: Products Hub
              - listitem [ref=e508]:
                - link "Dunkables" [ref=e510] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e511]: Dunkables
              - listitem [ref=e512]:
                - link "Grilled Cheesies" [ref=e514] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e515]: Grilled Cheesies
          - generic [ref=e516]:
            - heading "Our Company" [level=2] [ref=e517]
            - list [ref=e518]:
              - listitem [ref=e519]:
                - link "Corporate (opens in a new window)" [ref=e521] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e522]: Corporate
                  - img [ref=e523]
        - generic [ref=e526]:
          - heading "Follow Us" [level=2] [ref=e528]
          - list [ref=e529]:
            - listitem [ref=e530]:
              - link "TikTok (opens in a new window)" [ref=e531] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e532]
            - listitem [ref=e534]:
              - link "Instagram (opens in a new window)" [ref=e535] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e536]
            - listitem [ref=e540]:
              - link "Youtube (opens in a new window)" [ref=e541] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e542]
      - separator [ref=e545]
      - generic [ref=e546]:
        - paragraph [ref=e547]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e548]:
          - link "Terms and Conditions (opens in a new window)" [ref=e550] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e551]: Terms and Conditions
            - img [ref=e552]
          - link "Privacy Notice (opens in a new window)" [ref=e556] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e557]: Privacy Notice
            - img [ref=e558]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e562] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e563]: Do Not Sell or Share my Personal Information
            - img [ref=e564]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e568] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e569]: Limit the Use of My Sensitive Personal Information
            - img [ref=e570]
  - alert [ref=e572]
  - generic [ref=e573] [cursor=pointer]:
    - button "Cookies Settings" [ref=e575]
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