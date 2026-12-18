# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa
- Location: tests/audits/asset-origin-audit.spec.ts:125:9

# Error details

```
Error: [ASSET ORIGIN] 13 asset(s) not served from [res.cloudinary.com, cdn.allotta.io]:
  - https://trk2-wtb.swaven.com/px.png?action=btn&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616301802&lang=en&opscode=9663&area=clientdom&pageid=4bfe97e8-0de8-426a-80e0-ed6b43da53ba&iid=76410e6014594b5792455fa10d26340e&reqpid=0044700104262%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1089&flush=1&s_ts=1797616300143&s_id=b2cb5d39-6294-48b6-8d5a-f89d1337efd6&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=btn_visible&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616302459&lang=en&opscode=9663&area=clientdom&pageid=4bfe97e8-0de8-426a-80e0-ed6b43da53ba&iid=76410e6014594b5792455fa10d26340e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=1745&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616300143&s_id=b2cb5d39-6294-48b6-8d5a-f89d1337efd6&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa  (network:image)
  - https://trk2-wtb.swaven.com/px.png?action=pv&wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616301028&lang=en&opscode=9663&area=main&pageid=4bfe97e8-0de8-426a-80e0-ed6b43da53ba&iid=76410e6014594b5792455fa10d26340e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=314&flush=1&s_ts=1797616300143&s_id=b2cb5d39-6294-48b6-8d5a-f89d1337efd6&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa  (network:image)
  - https://di.rlcdn.com/api/segment?pid=711905&pdata=Brand%3DLunchables  (network:image)
  - https://di.rlcdn.com/api/segment?pdata=Brand%3DLunchables&pid=711905&redirect=1  (network:image)
  - https://c.clarity.ms/c.gif  (network:image)
  - https://c.bing.com/c.gif?ctsa=mr&CtsSyncId=1A8434426CF04E7CB20A841A8E1F3043&RedC=c.clarity.ms&MXFR=10A9925717EA66E03DCE8A6413EA683A  (network:image)
  - https://c.clarity.ms/c.gif?ctsa=mr&CtsSyncId=1A8434426CF04E7CB20A841A8E1F3043&MUID=0EAC915AB6E16B9D2BD98969B7946A3D  (network:image)
  - https://eu-west-1-wtb-tag-api.swaven.com/app/65cf8f80c9b8a30e571b94c8/track/view_page?v=1797616300456&rfr=&url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa&url_pathname=%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa&pageId=4bfe97e8-0de8-426a-80e0-ed6b43da53ba&dnt=true&_utests=null&dntDefault=true&locale=en&countries=%5B%22US%22%2C%22CA%22%5D&geoCountry=US&country=en&s_id=b2cb5d39-6294-48b6-8d5a-f89d1337efd6&s_ts=1797616300143&s_referrer=null&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa&flush=1  (network:image)
  - https://trace.swaven.com/log/initMetrics?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616301029&lang=en&opscode=9663&area=main&pageid=4bfe97e8-0de8-426a-80e0-ed6b43da53ba&iid=76410e6014594b5792455fa10d26340e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&loadTime=252&cpus=4&intersectionObs=1&perf_appInit=187&memory=16&perf_conf=5&perf_ifr=60&perf_loader=64&perf_switch=1&perf_mount=40&perf_template=52&log=1&ts=316&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616300143&s_id=b2cb5d39-6294-48b6-8d5a-f89d1337efd6&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa  (network:image)
  - https://trace.swaven.com/log/btn_visible?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616302459&lang=en&opscode=9663&area=clientdom&pageid=4bfe97e8-0de8-426a-80e0-ed6b43da53ba&iid=76410e6014594b5792455fa10d26340e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&ts=1745&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&flush=1&s_ts=1797616300143&s_id=b2cb5d39-6294-48b6-8d5a-f89d1337efd6&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa  (network:image)
  - https://trace.swaven.com/log/btn?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616301802&lang=en&opscode=9663&area=clientdom&pageid=4bfe97e8-0de8-426a-80e0-ed6b43da53ba&iid=76410e6014594b5792455fa10d26340e&reqpid=0044700104262%3A1%2C2&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&idx=1%2C2&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=1089&flush=1&s_ts=1797616300143&s_id=b2cb5d39-6294-48b6-8d5a-f89d1337efd6&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa  (network:image)
  - https://trace.swaven.com/log/pv?wtbid=65cf902e4ecec20e5545bdb3&fmt=awe&module=wtb&type=awe&v=1797616301028&lang=en&opscode=9663&area=main&pageid=4bfe97e8-0de8-426a-80e0-ed6b43da53ba&iid=76410e6014594b5792455fa10d26340e&reqpid=&ct_context=US&geocountry=US&touchpoint=ST&dpr=0&test=0&template=default%2F_heinz&trkOrigin=daco&tzOffset=0&vue=3.5.46&appid=65cf8f80c9b8a30e571b94c8&auto=1&build=28a1e39&buildName=std&setupVersion=2&safeframe=0&ts=314&flush=1&s_ts=1797616300143&s_id=b2cb5d39-6294-48b6-8d5a-f89d1337efd6&s_url=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa&rfr2=https%3A%2F%2Fwww.lunchables.com%2Fparents%2Fproducts%2F00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa  (network:image)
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
              - link "Spicy Nachos with Chili Lime Flavored Tortilla Chips, Cheese Dip & Salsa" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700104262-spicy-nachos-with-chili-lime-flavored-tortilla-chips-cheese-dip-salsa
                - paragraph [ref=e65]: Spicy Nachos with Chili Lime Flavored Tortilla Chips, Cheese Dip & Salsa
        - generic [ref=e66]:
          - img "Spicy Nachos with Chili Lime Flavored Tortilla Chips, Cheese Dip & Salsa" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Spicy Nachos with Chili Lime Flavored Tortilla Chips, Cheese Dip & Salsa" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.4 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.4"
                - button "Read 775 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (775)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 4.4 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - generic [ref=e100]:
                - link "Walmart (opens in a new window)" [ref=e101] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjMwMDQ3NCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDQyNjIiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJiMzJmMWYyOC1mNmIzLTRmZWEtYmUzZC0xOTE0YmY2YzM5NzUiLCJzaWQiOiIyNDVfV0VCIiwicHJjIjoiMS44NyIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTA0MjYyIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjM0LCJhdmdkaXN0IjoxMS4wOCwibmJyZXMiOjMxLCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjIwODFfV0VCLDI2Nl9XRUIsODQ5X1dFQiwyMDg3X1dFQiwxMjI3X1dFQiwyMjIxXzEzMDA2NzE2LTZjOTktNThlMi05NGFkLWE3YmM4ZWQyNjRmNSwyNDVfV0VCLDIwODdfNTMxMDA1MDMsMjA4N181MzEwMDUwOCwyMDg3XzUzMTAwNTEyLDIwODdfNTMxMDA1MzQsMjA4N181MzEwMDUyNywyMDg3XzUzMTAwNTE2LDIwODdfNTMxMDA1MjAsMjA4N181MzEwMDUzOCwyMDg3XzUzMTAwNTM5LDIwODdfNTMxMDA1MDQsMjA4MV96enctMjIyQDVwdy02N2otOTR2LDIwODdfNTMxMDA1MTUsMjA4MV8yMjMtMjIyQDVwdy02N3ItbmR2LDIwODdfNTMxMDA1MjIsMjA4MV96enctMjIyQDVwdy02ZDgta3B2LDIwODdfNTMxMDA1MDcsMjA4N181MzEwMDUzMSwyMDgxXzIyMy0yMjJANXB3LTZkOS10ZDksMjA4N181MzEwMDUxMCwyMDgxX3p6dy0yMjNANXB3LTZweS10NWYsMjA4N181MzEwMDUzMCwyMDg3XzUzMTAwNTI1LDIwODdfNTMxMDA1MjgsMjA4N181MzEwMDUxNyIsImNsa3VybGFmZiI6MSwiY2xrdXJsYWZmX3ByZ2lkIjo3MDM4OCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yNDVfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDEwNDI2Mlx1MDAyNnByYz0xLjg3XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0xXHUwMDI2Y2xrdXJsYWZmX3ByZ2lkPTcwMzg4XHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249SUxcdTAwMjZ1bG9jX2NpdHk9Q2hpY2Fnb1x1MDAyNnVsb2NfemlwY29kZT02MDYwMlx1MDAyNnVsb2NfbGF0PTQxLjg4XHUwMDI2dWxvY19sbmc9LTg3LjYzXHUwMDI2dXJsPWFIUjBjSE02THk5bmIzUnZMbmRoYkcxaGNuUXVZMjl0TDJNdk16a3lPRFEwTHpVMk5UY3dOaTg1TXpnelAzWmxhRDFoWm1ZbWMyOTFjbU5sYVdROWFXMXdYekF3TURBeE1URXhNakl5TWpNek16TTBOQ1p6ZFdKSlpERTlOamhsTlRVNU56RTJNR0UxTWpKak56UmpZVEJqTmpjd0puTjFZa2xrTWoxN1UxZE9MVXhGUVVSSlJIMG1jM1ZpU1dRelBUQXdORFEzTURBeE1EUXlOakltYzNWaVNXUTBQWHRUVjA0dFEweEpSSDBtZFQxb2RIUndjeVV6WVNVeVppVXlabmQzZHk1M1lXeHRZWEowTG1OdmJTVXlabWx3SlRKbVRIVnVZMmhoWW14bGN5MVRjR2xqZVMxT1lXTm9iM010ZDJsMGFDMURhR2xzYVMxTWFXMWxMVVpzWVhadmNtVmtMVlJ2Y25ScGJHeGhMVU5vYVhCekxVTm9aV1Z6WlMxRWFYQXRVMkZzYzJFdFUyNWhZMnN0UzJsMExUUXROQzF2ZWkxVWNtRjVKVEptTlRVeE1qTTJPREExTmlVelptWnBiSFJsY25NbE0yUWxOV0lsTWpVM1FpVXlNbWx1ZEdWdWRDVXlNaVV6WVNVeU1uSmxkR0ZwYkdWeUpUSXlKVEpqSlRJeWRtRnNkV1Z6SlRJeUpUTmhKVFZpSlRJeVYyRnNiV0Z5ZENVeU1pVTFaQ1V5TlRkRUpUVmtcdTAwMjZ2PTE3OTc2MTYzMDA0NzRcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdWQyRnNiV0Z5ZEM1amIyMHZhWEF2VEhWdVkyaGhZbXhsY3kxVGNHbGplUzFPWVdOb2IzTXRkMmwwYUMxRGFHbHNhUzFNYVcxbExVWnNZWFp2Y21Wa0xWUnZjblJwYkd4aExVTm9hWEJ6TFVOb1pXVnpaUzFFYVhBdFUyRnNjMkV0VTI1aFkyc3RTMmwwTFRRdE5DMXZlaTFVY21GNUx6VTFNVEl6Tmpnd05UWSUyZlptbHNkR1Z5Y3oxYkpUZENJbWx1ZEdWdWRDSTZJbkpsZEdGcGJHVnlJaXdpZG1Gc2RXVnpJanBiSWxkaGJHMWhjblFpWFNVM1JGMCUzZCIsImxlYWRpZCI6ImNjYzg0Y2FlNTVjYzQ5ODlhYWUyM2JmNmM3YjE5NDc0IiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwNDI2Mi1zcGljeS1uYWNob3Mtd2l0aC1jaGlsaS1saW1lLWZsYXZvcmVkLXRvcnRpbGxhLWNoaXBzLWNoZWVzZS1kaXAtc2Fsc2EiLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDQyNjItc3BpY3ktbmFjaG9zLXdpdGgtY2hpbGktbGltZS1mbGF2b3JlZC10b3J0aWxsYS1jaGlwcy1jaGVlc2UtZGlwLXNhbHNhIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTcyYWMzYTU3MDk4M2Q2NmZmOWJhIiwic19pZCI6IjZiMjU3MmFjM2E1NzA5ODNkNjZmZjliYSJ9
                  - generic [ref=e103]:
                    - generic [ref=e104]: Walmart
                    - img [ref=e105]
                - link "Kroger (opens in a new window)" [ref=e107] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjMwMDQ3NCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDQyNjIiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJmOTY1MmQ0YS1mNzk3LTRkOWQtYTE0Mi04NGQxYjgyZjE5NzYiLCJzaWQiOiI4NDlfV0VCIiwicHJjIjoiMi4xOSIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTA0MjYyIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjM0LCJhdmdkaXN0IjoxMS4wOCwibmJyZXMiOjMxLCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjIwODFfV0VCLDI2Nl9XRUIsODQ5X1dFQiwyMDg3X1dFQiwxMjI3X1dFQiwyMjIxXzEzMDA2NzE2LTZjOTktNThlMi05NGFkLWE3YmM4ZWQyNjRmNSwyNDVfV0VCLDIwODdfNTMxMDA1MDMsMjA4N181MzEwMDUwOCwyMDg3XzUzMTAwNTEyLDIwODdfNTMxMDA1MzQsMjA4N181MzEwMDUyNywyMDg3XzUzMTAwNTE2LDIwODdfNTMxMDA1MjAsMjA4N181MzEwMDUzOCwyMDg3XzUzMTAwNTM5LDIwODdfNTMxMDA1MDQsMjA4MV96enctMjIyQDVwdy02N2otOTR2LDIwODdfNTMxMDA1MTUsMjA4MV8yMjMtMjIyQDVwdy02N3ItbmR2LDIwODdfNTMxMDA1MjIsMjA4MV96enctMjIyQDVwdy02ZDgta3B2LDIwODdfNTMxMDA1MDcsMjA4N181MzEwMDUzMSwyMDgxXzIyMy0yMjJANXB3LTZkOS10ZDksMjA4N181MzEwMDUxMCwyMDgxX3p6dy0yMjNANXB3LTZweS10NWYsMjA4N181MzEwMDUzMCwyMDg3XzUzMTAwNTI1LDIwODdfNTMxMDA1MjgsMjA4N181MzEwMDUxNyIsImNsa3VybGFmZiI6MSwiY2xrdXJsYWZmX3ByZ2lkIjo3MTU4MTg2MSwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD04NDlfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDEwNDI2Mlx1MDAyNnByYz0yLjE5XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0xXHUwMDI2Y2xrdXJsYWZmX3ByZ2lkPTcxNTgxODYxXHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249SUxcdTAwMjZ1bG9jX2NpdHk9Q2hpY2Fnb1x1MDAyNnVsb2NfemlwY29kZT02MDYwMlx1MDAyNnVsb2NfbGF0PTQxLjg4XHUwMDI2dWxvY19sbmc9LTg3LjYzXHUwMDI2dXJsPWFIUjBjSE02THk5bmJ5NXphMmx0Y21WemIzVnlZMlZ6TG1OdmJUOXBaRDA0T0RBeE0xZ3hOVFF3T1RnMEpuaHpQVEVtZFhKc1BXaDBkSEJ6SlROaEpUSm1KVEptZDNkM0xtdHliMmRsY2k1amIyMGxNbVp3SlRKbWJIVnVZMmhoWW14bGN5MXpjR2xqZVMxdVlXTm9iM010ZDJsMGFDMWphR2xzYVMxc2FXMWxMV1pzWVhadmNtVmtMWFJ2Y25ScGJHeGhMV05vYVhCekxXTm9aV1Z6WlMxa2FYQXRjMkZzYzJFdGNHRmpheVV5WmpBd01EUTBOekF3TVRBME1qWW1lR04xYzNROWUxTlhUaTFEVEVsRWZRJTNkJTNkXHUwMDI2dj0xNzk3NjE2MzAwNDc0XHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VhM0p2WjJWeUxtTnZiUzl3TDJ4MWJtTm9ZV0pzWlhNdGMzQnBZM2t0Ym1GamFHOXpMWGRwZEdndFkyaHBiR2t0YkdsdFpTMW1iR0YyYjNKbFpDMTBiM0owYVd4c1lTMWphR2x3Y3kxamFHVmxjMlV0Wkdsd0xYTmhiSE5oTFhCaFkyc3ZNREF3TkRRM01EQXhNRFF5TmclM2QlM2QiLCJsZWFkaWQiOiIwNmUzODkzYjExZDg0MjM2ODcxZTVmZmE4N2E4MzgwZCIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDQyNjItc3BpY3ktbmFjaG9zLXdpdGgtY2hpbGktbGltZS1mbGF2b3JlZC10b3J0aWxsYS1jaGlwcy1jaGVlc2UtZGlwLXNhbHNhIiwic191cmwiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMTA0MjYyLXNwaWN5LW5hY2hvcy13aXRoLWNoaWxpLWxpbWUtZmxhdm9yZWQtdG9ydGlsbGEtY2hpcHMtY2hlZXNlLWRpcC1zYWxzYSIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjU3MmFjM2E1NzA5ODNkNjZmZjliYSIsInNfaWQiOiI2YjI1NzJhYzNhNTcwOTgzZDY2ZmY5YmEifQ==
                  - generic [ref=e109]:
                    - generic [ref=e110]: Kroger
                    - img [ref=e111]
                - link "Food 4 Less (opens in a new window)" [ref=e113] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjMwMDQ3NCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDQyNjIiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI3NjI1YTNiMy1jMjZkLTRiNDQtYmM3Yy00NmI0ZmM3OWQyZGQiLCJzaWQiOiIyMDgxX1dFQiIsInByYyI6IjIuMzkiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDEwNDI2MiIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6Mi4zNCwiYXZnZGlzdCI6MTEuMDgsIm5icmVzIjozMSwibmJyZWZyZXQiOm51bGwsInNpZHMiOiIyMDgxX1dFQiwyNjZfV0VCLDg0OV9XRUIsMjA4N19XRUIsMTIyN19XRUIsMjIyMV8xMzAwNjcxNi02Yzk5LTU4ZTItOTRhZC1hN2JjOGVkMjY0ZjUsMjQ1X1dFQiwyMDg3XzUzMTAwNTAzLDIwODdfNTMxMDA1MDgsMjA4N181MzEwMDUxMiwyMDg3XzUzMTAwNTM0LDIwODdfNTMxMDA1MjcsMjA4N181MzEwMDUxNiwyMDg3XzUzMTAwNTIwLDIwODdfNTMxMDA1MzgsMjA4N181MzEwMDUzOSwyMDg3XzUzMTAwNTA0LDIwODFfenp3LTIyMkA1cHctNjdqLTk0diwyMDg3XzUzMTAwNTE1LDIwODFfMjIzLTIyMkA1cHctNjdyLW5kdiwyMDg3XzUzMTAwNTIyLDIwODFfenp3LTIyMkA1cHctNmQ4LWtwdiwyMDg3XzUzMTAwNTA3LDIwODdfNTMxMDA1MzEsMjA4MV8yMjMtMjIyQDVwdy02ZDktdGQ5LDIwODdfNTMxMDA1MTAsMjA4MV96enctMjIzQDVwdy02cHktdDVmLDIwODdfNTMxMDA1MzAsMjA4N181MzEwMDUyNSwyMDg3XzUzMTAwNTI4LDIwODdfNTMxMDA1MTciLCJjbGt1cmxhZmYiOjAsImNsa3VybGFmZl9wcmdpZCI6bnVsbCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yMDgxX1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAxMDQyNjJcdTAwMjZwcmM9Mi4zOVx1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MFx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPUlMXHUwMDI2dWxvY19jaXR5PUNoaWNhZ29cdTAwMjZ1bG9jX3ppcGNvZGU9NjA2MDJcdTAwMjZ1bG9jX2xhdD00MS44OFx1MDAyNnVsb2NfbG5nPS04Ny42M1x1MDAyNnVybD1hSFIwY0hNNkx5OTNkM2N1Wm05dlpEUnNaWE56TG1OdmJTOXdMMngxYm1Ob1lXSnNaWE10YzNCcFkza3RibUZqYUc5ekxYZHBkR2d0WTJocGJHa3RiR2x0WlMxbWJHRjJiM0psWkMxMGIzSjBhV3hzWVMxamFHbHdjeTFqYUdWbGMyVXRaR2x3TFhOaGJITmhMWEJoWTJzdk1EQXdORFEzTURBeE1EUXlOajkxZEcxZmMyOTFjbU5sUFd0eVlXWjBLMmhsYVc1NkpuVjBiVjl0WldScGRXMDliV2xyYldGclgzSmxabVZ5Y21Gc0puVjBiVjlqWVcxd1lXbG5iajFNZFc1amFHRmliR1Z6S3kwclFWQkpKblYwYlY5amIyNTBaVzUwUFd4MWJtTm9ZV0pzWlhNJTNkXHUwMDI2dj0xNzk3NjE2MzAwNDc0XHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VabTl2WkRSc1pYTnpMbU52YlM5d0wyeDFibU5vWVdKc1pYTXRjM0JwWTNrdGJtRmphRzl6TFhkcGRHZ3RZMmhwYkdrdGJHbHRaUzFtYkdGMmIzSmxaQzEwYjNKMGFXeHNZUzFqYUdsd2N5MWphR1ZsYzJVdFpHbHdMWE5oYkhOaExYQmhZMnN2TURBd05EUTNNREF4TURReU5nJTNkJTNkIiwibGVhZGlkIjoiNDU4YTAyNjk4MGExNDJhOTg5ZWEzNDMxZTgwY2ZkNTMiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMTA0MjYyLXNwaWN5LW5hY2hvcy13aXRoLWNoaWxpLWxpbWUtZmxhdm9yZWQtdG9ydGlsbGEtY2hpcHMtY2hlZXNlLWRpcC1zYWxzYSIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwNDI2Mi1zcGljeS1uYWNob3Mtd2l0aC1jaGlsaS1saW1lLWZsYXZvcmVkLXRvcnRpbGxhLWNoaXBzLWNoZWVzZS1kaXAtc2Fsc2EiLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI1NzJhYzNhNTcwOTgzZDY2ZmY5YmEiLCJzX2lkIjoiNmIyNTcyYWMzYTU3MDk4M2Q2NmZmOWJhIn0=
                  - generic [ref=e115]:
                    - generic [ref=e116]: Food 4 Less
                    - img [ref=e117]
                - link "Hy-Vee (opens in a new window)" [ref=e119] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzYxNjMwMDQ3NCIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDQyNjIiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIxNTBmMTVkMi1mMDcwLTQ0YTEtYjQzZi1iYjVhNjJkZjg5ZWEiLCJzaWQiOiIyNjZfV0VCIiwicHJjIjoiMS45OSIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTA0MjYyIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjM0LCJhdmdkaXN0IjoxMS4wOCwibmJyZXMiOjMxLCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjIwODFfV0VCLDI2Nl9XRUIsODQ5X1dFQiwyMDg3X1dFQiwxMjI3X1dFQiwyMjIxXzEzMDA2NzE2LTZjOTktNThlMi05NGFkLWE3YmM4ZWQyNjRmNSwyNDVfV0VCLDIwODdfNTMxMDA1MDMsMjA4N181MzEwMDUwOCwyMDg3XzUzMTAwNTEyLDIwODdfNTMxMDA1MzQsMjA4N181MzEwMDUyNywyMDg3XzUzMTAwNTE2LDIwODdfNTMxMDA1MjAsMjA4N181MzEwMDUzOCwyMDg3XzUzMTAwNTM5LDIwODdfNTMxMDA1MDQsMjA4MV96enctMjIyQDVwdy02N2otOTR2LDIwODdfNTMxMDA1MTUsMjA4MV8yMjMtMjIyQDVwdy02N3ItbmR2LDIwODdfNTMxMDA1MjIsMjA4MV96enctMjIyQDVwdy02ZDgta3B2LDIwODdfNTMxMDA1MDcsMjA4N181MzEwMDUzMSwyMDgxXzIyMy0yMjJANXB3LTZkOS10ZDksMjA4N181MzEwMDUxMCwyMDgxX3p6dy0yMjNANXB3LTZweS10NWYsMjA4N181MzEwMDUzMCwyMDg3XzUzMTAwNTI1LDIwODdfNTMxMDA1MjgsMjA4N181MzEwMDUxNyIsImNsa3VybGFmZiI6MCwiY2xrdXJsYWZmX3ByZ2lkIjpudWxsLCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTI2Nl9XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMTA0MjYyXHUwMDI2cHJjPTEuOTlcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTBcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1JTFx1MDAyNnVsb2NfY2l0eT1DaGljYWdvXHUwMDI2dWxvY196aXBjb2RlPTYwNjAyXHUwMDI2dWxvY19sYXQ9NDEuODhcdTAwMjZ1bG9jX2xuZz0tODcuNjNcdTAwMjZ1cmw9YUhSMGNITTZMeTkzZDNjdWFIa3RkbVZsTG1OdmJTOWhhWE5zWlhNdGIyNXNhVzVsTDNBdk16azROelExTWo5MWRHMWZjMjkxY21ObFBXdHlZV1owSzJobGFXNTZKblYwYlY5dFpXUnBkVzA5YldscmJXRnJYM0psWm1WeWNtRnNKblYwYlY5allXMXdZV2xuYmoxTWRXNWphR0ZpYkdWekt5MHJRVkJKSm5WMGJWOWpiMjUwWlc1MFBXeDFibU5vWVdKc1pYTSUzZFx1MDAyNnY9MTc5NzYxNjMwMDQ3NFx1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1YUhrdGRtVmxMbU52YlM5aGFYTnNaWE10YjI1c2FXNWxMM0F2TXprNE56UTFNZyUzZCUzZCIsImxlYWRpZCI6IjAwY2ViNGViZjRmMzQzZjc4ZDUxNzI5ZTVhN2U2MmU0IiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwNDI2Mi1zcGljeS1uYWNob3Mtd2l0aC1jaGlsaS1saW1lLWZsYXZvcmVkLXRvcnRpbGxhLWNoaXBzLWNoZWVzZS1kaXAtc2Fsc2EiLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDQyNjItc3BpY3ktbmFjaG9zLXdpdGgtY2hpbGktbGltZS1mbGF2b3JlZC10b3J0aWxsYS1jaGlwcy1jaGVlc2UtZGlwLXNhbHNhIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNTcyYWMzYTU3MDk4M2Q2NmZmOWJhIiwic19pZCI6IjZiMjU3MmFjM2E1NzA5ODNkNjZmZjliYSJ9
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
                      - button "428 reviews with 5 stars." [ref=e204] [cursor=pointer]:
                        - paragraph [ref=e205]:
                          - text: 5 stars
                          - generic [ref=e206]: stars
                        - generic [ref=e209]:
                          - text: "428"
                          - generic [ref=e210]: 428 reviews with 5 stars.
                      - button "226 reviews with 4 stars." [ref=e211] [cursor=pointer]:
                        - paragraph [ref=e212]:
                          - text: 4 stars
                          - generic [ref=e213]: stars
                        - generic [ref=e216]:
                          - text: "226"
                          - generic [ref=e217]: 226 reviews with 4 stars.
                      - button "96 reviews with 3 stars." [ref=e218] [cursor=pointer]:
                        - paragraph [ref=e219]:
                          - text: 3 stars
                          - generic [ref=e220]: stars
                        - generic [ref=e223]:
                          - text: "96"
                          - generic [ref=e224]: 96 reviews with 3 stars.
                      - button "22 reviews with 2 stars." [ref=e225] [cursor=pointer]:
                        - paragraph [ref=e226]:
                          - text: 2 stars
                          - generic [ref=e227]: stars
                        - generic [ref=e230]:
                          - text: "22"
                          - generic [ref=e231]: 22 reviews with 2 stars.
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
                    - generic [ref=e244]: "4.4"
                    - button "4.4 out of 5 stars. Read 775 reviews for Lunchables Spicy Nachos with Chili Lime Flavored Tortilla Chips, Cheese Dip & Salsa, 4.4 oz Pack. This action will navigate to reviews." [ref=e245] [cursor=pointer]:
                      - generic [ref=e246]:
                        - generic [ref=e247]:
                          - img [ref=e248]
                          - img [ref=e250]
                          - img [ref=e252]
                          - img [ref=e254]
                          - img [ref=e256]
                        - text: 775 Reviews
            - generic [ref=e259]:
              - heading "Filter Reviews" [level=3] [ref=e260]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e263] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e265]
            - generic [ref=e270]:
              - status [ref=e271]
              - status [ref=e272]: 1 to 5 of 775 Reviews .
              - generic [ref=e273]:
                - generic [ref=e274]: 1 – 5 of 775 Reviews
                - generic [ref=e279]:
                  - generic [ref=e281]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e282] [cursor=pointer]:
                    - generic [ref=e284]: Most Recent
                  - img [ref=e286]
            - region "Reviews" [ref=e291]:
              - region "Spicy!. 1 out of 5 Reviews, Ratings 3 out of 5." [ref=e292]:
                - generic [ref=e297]:
                  - generic [ref=e298]:
                    - img "3 out of 5 stars." [ref=e299]:
                      - generic [ref=e300]:
                        - img [ref=e301]
                        - img [ref=e303]
                        - img [ref=e305]
                        - img [ref=e307]
                        - img [ref=e309]
                      - generic [ref=e311]: 3 out of 5 stars.
                    - generic [ref=e312]:
                      - heading "Spicy!" [level=3] [ref=e313]
                      - generic [ref=e315]:
                        - generic [ref=e317]:
                          - button "See LacyC profile." [disabled]: LacyC
                        - generic [ref=e319]: 4 months ago
                  - generic [ref=e322]: I would give this a 7 out of 10! Pretty good taste wise! Does have some spice so not ideal for children who do not like spicy foods! Overall, a yummy, quick snack!
              - region "Not for me. 2 out of 5 Reviews, Ratings 2 out of 5." [ref=e323]:
                - generic [ref=e328]:
                  - generic [ref=e329]:
                    - img "2 out of 5 stars." [ref=e330]:
                      - generic [ref=e331]:
                        - img [ref=e332]
                        - img [ref=e334]
                        - img [ref=e336]
                        - img [ref=e338]
                        - img [ref=e340]
                      - generic [ref=e342]: 2 out of 5 stars.
                    - generic [ref=e343]:
                      - heading "Not for me" [level=3] [ref=e344]
                      - generic [ref=e346]:
                        - generic [ref=e348]:
                          - button "See MarianaR profile." [disabled]: MarianaR
                        - generic [ref=e350]: 5 months ago
                  - generic [ref=e353]: I’m not a really person who likes to eat from little lunch boxes, process food, but to be honest, I don’t really like the flour and the texture I don’t think this is a healthy option as well. I will definitely pass on it.
              - region "Tasty. 3 out of 5 Reviews, Ratings 4 out of 5." [ref=e354]:
                - generic [ref=e359]:
                  - generic [ref=e360]:
                    - img "4 out of 5 stars." [ref=e361]:
                      - generic [ref=e362]:
                        - img [ref=e363]
                        - img [ref=e365]
                        - img [ref=e367]
                        - img [ref=e369]
                        - img [ref=e371]
                      - generic [ref=e373]: 4 out of 5 stars.
                    - generic [ref=e374]:
                      - heading "Tasty" [level=3] [ref=e375]
                      - generic [ref=e377]:
                        - generic [ref=e379]:
                          - button "See RonV profile." [disabled]: RonV
                        - generic [ref=e381]: 7 months ago
                  - generic [ref=e383]:
                    - generic [ref=e384]: I got this a quick snack. The kit comes with chips, queso and salsa. The chips has a bit of seasoning that gave it a mild heat. The queso and salsa was a good combo.
                    - list [ref=e385]:
                      - listitem [ref=e386]:
                        - button "4 out of 5 stars. Tasty. Review photo 1. This action will open a modal dialog." [ref=e387] [cursor=pointer]:
                          - img "Review photo 1." [ref=e388]
                      - listitem [ref=e389]:
                        - button "4 out of 5 stars. Tasty. Review photo 2. This action will open a modal dialog." [ref=e390] [cursor=pointer]:
                          - img "Review photo 2." [ref=e391]
              - region "Everything I love about nachos!. 4 out of 5 Reviews, Ratings 5 out of 5." [ref=e392]:
                - generic [ref=e397]:
                  - generic [ref=e398]:
                    - img "5 out of 5 stars." [ref=e399]:
                      - generic [ref=e400]:
                        - img [ref=e401]
                        - img [ref=e403]
                        - img [ref=e405]
                        - img [ref=e407]
                        - img [ref=e409]
                      - generic [ref=e411]: 5 out of 5 stars.
                    - generic [ref=e412]:
                      - heading "Everything I love about nachos!" [level=3] [ref=e413]
                      - generic [ref=e415]:
                        - generic [ref=e417]:
                          - button "See susang5051 profile." [disabled]: susang5051
                        - button "INCENTIVIZED, Received Free Product" [ref=e419] [cursor=pointer]:
                          - generic [ref=e420]:
                            - paragraph [ref=e422]: INCENTIVIZED
                            - text: Received Free Product
                        - generic [ref=e424]: a year ago
                  - generic [ref=e427]: Spicy flavor. Crunchy chips. Gooey sauce. This lunchables is the perfect portion of nachos (definitely on the generous side) and a delicious treat!
              - region "Great spicy flavor, the right amount of spice!. 5 out of 5 Reviews, Ratings 5 out of 5." [ref=e428]:
                - generic [ref=e433]:
                  - generic [ref=e434]:
                    - img "5 out of 5 stars." [ref=e435]:
                      - generic [ref=e436]:
                        - img [ref=e437]
                        - img [ref=e439]
                        - img [ref=e441]
                        - img [ref=e443]
                        - img [ref=e445]
                      - generic [ref=e447]: 5 out of 5 stars.
                    - generic [ref=e448]:
                      - heading "Great spicy flavor, the right amount of spice!" [level=3] [ref=e449]
                      - generic [ref=e451]:
                        - generic [ref=e453]:
                          - button "See beccag4972 profile." [disabled]: beccag4972
                        - button "INCENTIVIZED, Received Free Product" [ref=e455] [cursor=pointer]:
                          - generic [ref=e456]:
                            - paragraph [ref=e458]: INCENTIVIZED
                            - text: Received Free Product
                        - generic [ref=e460]: a year ago
                  - generic [ref=e463]: My boys and I all tried the Spicy Nachos Lunchables. We love the regular Nachos Mansion so we were excited to try this new spicy version. We all loved it! We will buy again because we enjoyed the seasoning.
            - generic [ref=e464]:
              - status [ref=e465]
              - status [ref=e466]
              - generic [ref=e467]:
                - generic [ref=e468]: 1 – 5 of 775 Reviews
                - button "Previous Reviews" [disabled] [ref=e469]:
                  - generic [ref=e470]: Previous Reviews
                  - img [ref=e472]
                - button "Next Reviews" [ref=e478] [cursor=pointer]:
                  - generic [ref=e479]: Next Reviews
                  - img [ref=e481]
        - paragraph [ref=e487]:
          - time [ref=e488]: Updated November 02, 2026
    - contentinfo [ref=e489]:
      - generic [ref=e490]:
        - generic [ref=e491]:
          - generic [ref=e492]:
            - heading "Lunchables" [level=2] [ref=e493]
            - list [ref=e494]:
              - listitem [ref=e495]:
                - link "Home" [ref=e497] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e498]: Home
              - listitem [ref=e499]:
                - link "Kids Site" [ref=e501] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e502]: Kids Site
              - listitem [ref=e503]:
                - link "Parents Site" [ref=e505] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e506]: Parents Site
              - listitem [ref=e507]:
                - link "Contact Us (opens in a new window)" [ref=e509] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e510]: Contact Us
                  - img [ref=e511]
              - listitem [ref=e513]:
                - link "FAQ" [ref=e515] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e516]: FAQ
              - listitem [ref=e517]:
                - link "Product Locator (opens in a new window)" [ref=e519] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e520]: Product Locator
                  - img [ref=e521]
              - listitem [ref=e523]:
                - link "Join TasteVIP (opens in a new window)" [ref=e525] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e526]: Join TasteVIP
                  - img [ref=e527]
          - generic [ref=e529]:
            - heading "Our Products" [level=2] [ref=e530]
            - list [ref=e531]:
              - listitem [ref=e532]:
                - link "Products Hub" [ref=e534] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e535]: Products Hub
              - listitem [ref=e536]:
                - link "Dunkables" [ref=e538] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e539]: Dunkables
              - listitem [ref=e540]:
                - link "Grilled Cheesies" [ref=e542] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e543]: Grilled Cheesies
          - generic [ref=e544]:
            - heading "Our Company" [level=2] [ref=e545]
            - list [ref=e546]:
              - listitem [ref=e547]:
                - link "Corporate (opens in a new window)" [ref=e549] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e550]: Corporate
                  - img [ref=e551]
        - generic [ref=e554]:
          - heading "Follow Us" [level=2] [ref=e556]
          - list [ref=e557]:
            - listitem [ref=e558]:
              - link "TikTok (opens in a new window)" [ref=e559] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e560]
            - listitem [ref=e562]:
              - link "Instagram (opens in a new window)" [ref=e563] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e564]
            - listitem [ref=e568]:
              - link "Youtube (opens in a new window)" [ref=e569] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e570]
      - separator [ref=e573]
      - generic [ref=e574]:
        - paragraph [ref=e575]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e576]:
          - link "Terms and Conditions (opens in a new window)" [ref=e578] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e579]: Terms and Conditions
            - img [ref=e580]
          - link "Privacy Notice (opens in a new window)" [ref=e584] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e585]: Privacy Notice
            - img [ref=e586]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e590] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e591]: Do Not Sell or Share my Personal Information
            - img [ref=e592]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e596] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e597]: Limit the Use of My Sensitive Personal Information
            - img [ref=e598]
  - alert [ref=e600]
  - generic [ref=e601] [cursor=pointer]:
    - button "Cookies Settings" [ref=e603]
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