# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700360002-ham-cheddar-with-vanilla-creme-cookies
- Location: tests/audits/asset-origin-audit.spec.ts:123:9

# Error details

```
Error: [ASSET ORIGIN] 46 asset(s) served from forbidden host(s) [*.cloudinary.com, *.allotta.io]:
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707769520/dxp-images/brands/Lunchables/Lunchables-Navbar/Lunchables_logo_1_tntdzk.png  (img[src], img[currentSrc], json-ld:image, json-ld:logo, json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_3840/v1/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/marketing-view-color-front_content-hub-13614080_9aec11596874452230661ad6e25040d9?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_640/v1/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/marketing-view-color-front_content-hub-13614080_9aec11596874452230661ad6e25040d9?_a=BAVMn6ID0  (img[currentSrc], img[srcset], network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_256/v1/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/marketing-view-color-front_content-hub-13614080_9aec11596874452230661ad6e25040d9?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_384/v1/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/marketing-view-color-front_content-hub-13614080_9aec11596874452230661ad6e25040d9?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_750/v1/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/marketing-view-color-front_content-hub-13614080_9aec11596874452230661ad6e25040d9?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_828/v1/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/marketing-view-color-front_content-hub-13614080_9aec11596874452230661ad6e25040d9?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_1080/v1/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/marketing-view-color-front_content-hub-13614080_9aec11596874452230661ad6e25040d9?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_1200/v1/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/marketing-view-color-front_content-hub-13614080_9aec11596874452230661ad6e25040d9?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_1920/v1/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/marketing-view-color-front_content-hub-13614080_9aec11596874452230661ad6e25040d9?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_2048/v1/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/marketing-view-color-front_content-hub-13614080_9aec11596874452230661ad6e25040d9?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_3840/v1/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/nutrition-fact-panel_content-hub-13614426_4ce15014c127f4c16dbc8c2ca2299ad7?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://cdn.allotta.io/image/upload/v1782108354/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/marketing-view-color-front_content-hub-13614080_9aec11596874452230661ad6e25040d9.png  (meta[og:image], meta[twitter:image], json-ld:image, json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707851466/dxp-images/brands/Lunchables/Lunchables-Navbar/06_lemftl.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707850563/dxp-images/brands/Lunchables/Lunchables-Navbar/11_wjc94g.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707850621/dxp-images/brands/Lunchables/Lunchables-Navbar/12_tycglj.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707850566/dxp-images/brands/Lunchables/Lunchables-Navbar/19_rwhx67.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711222468/Universal_Nav_jehlwh.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707850763/dxp-images/brands/Lunchables/Lunchables-Navbar/18_ydbsel.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707850766/dxp-images/brands/Lunchables/Lunchables-Navbar/17_zorus4.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707850769/dxp-images/brands/Lunchables/Lunchables-Navbar/08_gyij79.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707850787/dxp-images/brands/Lunchables/Lunchables-Navbar/07_qv2agi.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711221759/Universal_Nav_copy_mdsmj8.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711222467/34_zqd3yk.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1698167329/dxp-images/brands/Brands%20Homepage/Universal%20NavBar/06_1_pex46r.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711222467/33_lsda9u.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707851272/dxp-images/brands/Lunchables/Lunchables-Navbar/02_vdteg6.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711561315/28_cyrf3b.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711560854/universal_nav_i4ccq9.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711222658/29_xqpfpj.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711221759/universal_nav_trxxxi.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1711221761/universal_nav_copy_2_e1fmws.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1714511943/universal_nav_dtrrzh.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707852199/dxp-images/brands/Lunchables/Lunchables-Navbar/13_ncyi1g.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707859555/Filter_03_egcldo.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/v1782108151/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/nutrition-fact-panel_content-hub-13614426_4ce15014c127f4c16dbc8c2ca2299ad7.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1698431090/Lunchables_daal4d.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707860355/dxp-images/lunchables/Filter_09_io9etl.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707860180/Filter_08_fcitxr.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707860085/dxp-images/lunchables/Filter_07_l9rxis.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707859492/dxp-images/lunchables/Filter_02_afdrwl.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707859821/dxp-images/lunchables/Filter_04_cwc5qi.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707859920/Filter_05_xxpmxa.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707860025/dxp-images/lunchables/Filter_06_vxrlrn.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_828/v1/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/marketing-view-color-front_content-hub-13614080_9aec11596874452230661ad6e25040d9?_a=BAVMn6ID0  (network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/dxp-images/lunchables/products/00044700360002-ham--cheddar-with-vanilla-creme-cookies/marketing-view-color-front_content-hub-13614080_9aec11596874452230661ad6e25040d9?_a=BAVMn6ID0  (network:image)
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
              - link "Ham & Cheddar with Vanilla Creme Cookies" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700360002-ham-cheddar-with-vanilla-creme-cookies
                - paragraph [ref=e65]: Ham & Cheddar with Vanilla Creme Cookies
        - generic [ref=e66]:
          - img "Ham & Cheddar with Vanilla Creme Cookies" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Ham & Cheddar with Vanilla Creme Cookies" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.6 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.6"
                - button "Read 373 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (373)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 3.5 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - generic [ref=e100]:
                - link "Walmart (opens in a new window)" [ref=e101] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzcxMTU2ODE0MiIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjAwMDIiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIzZWJkNzFiYi0wZmUzLTQwMWQtOWQ0MS00NjMwOTk0YjUxZjQiLCJzaWQiOiIyNDVfV0VCIiwicHJjIjoiMS44NyIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMzYwMDAyIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjQ0LCJhdmdkaXN0Ijo4LjU3LCJuYnJlcyI6MTMsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDY1X1dFQiwyMTUzXzM1Nzk5NDIxLDIwNjZfV0VCLDEyODhfV0VCLDg0OV9XRUIsMTIzN19XRUIsMjU3X1dFQiwyNDVfV0VCLDI1N18yMjcyLDI1N18xMDA5LDI1N18xODc0LDI1N18yOTM4IiwiY2xrdXJsYWZmIjoxLCJjbGt1cmxhZmZfcHJnaWQiOjcwMzg4LCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTI0NV9XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMzYwMDAyXHUwMDI2cHJjPTEuODdcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTFcdTAwMjZjbGt1cmxhZmZfcHJnaWQ9NzAzODhcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1WQVx1MDAyNnVsb2NfY2l0eT1Bc2hidXJuXHUwMDI2dWxvY196aXBjb2RlPTIwMTQ5XHUwMDI2dWxvY19sYXQ9MzkuMDRcdTAwMjZ1bG9jX2xuZz0tNzcuNDlcdTAwMjZ1cmw9YUhSMGNITTZMeTluYjNSdkxuZGhiRzFoY25RdVkyOXRMMk12TXpreU9EUTBMelUyTlRjd05pODVNemd6UDNabGFEMWhabVltYzI5MWNtTmxhV1E5YVcxd1h6QXdNREF4TVRFeE1qSXlNak16TXpNME5DWnpkV0pKWkRFOU5qaGxOVFU1TnpFMk1HRTFNakpqTnpSallUQmpOamN3Sm5OMVlrbGtNajE3VTFkT0xVeEZRVVJKUkgwbWMzVmlTV1F6UFRBd05EUTNNREF6TmpBd01ESW1jM1ZpU1dRMFBYdFRWMDR0UTB4SlJIMG1kVDFvZEhSd2N5VXpZU1V5WmlVeVpuZDNkeTUzWVd4dFlYSjBMbU52YlNVeVptbHdKVEptVEhWdVkyaGhZbXhsY3kxSVlXMHRRMmhsWkdSaGNpMTNhWFJvTFZaaGJtbHNiR0V0UTNKbGJXVXRRMjl2YTJsbGN5MHpMVFV0YjNvdFVHRmpheVV5WmpFd016RXpNVGc0SlRObVptbHNkR1Z5Y3lVelpDVTFZaVV5TlRkQ0pUSXlhVzUwWlc1MEpUSXlKVE5oSlRJeWNtVjBZV2xzWlhJbE1qSWxNbU1sTWpKMllXeDFaWE1sTWpJbE0yRWxOV0lsTWpKWFlXeHRZWEowSlRJeUpUVmtKVEkxTjBRbE5XUSUzZFx1MDAyNnY9MTc5NzcxMTU2ODE0MFx1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1ZDJGc2JXRnlkQzVqYjIwdmFYQXZUSFZ1WTJoaFlteGxjeTFJWVcwdFEyaGxaR1JoY2kxM2FYUm9MVlpoYm1sc2JHRXRRM0psYldVdFEyOXZhMmxsY3kwekxUVXRiM290VUdGamF5OHhNRE14TXpFNE9EOW1hV3gwWlhKelBWc2xOMElpYVc1MFpXNTBJam9pY21WMFlXbHNaWElpTENKMllXeDFaWE1pT2xzaVYyRnNiV0Z5ZENKZEpUZEVYUSUzZCUzZCIsImxlYWRpZCI6ImY4NzIxNDAyNmNlMzQ3M2U5ZTE4YmFlNDVjYmNiYjVjIiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDM2MDAwMi1oYW0tY2hlZGRhci13aXRoLXZhbmlsbGEtY3JlbWUtY29va2llcyIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDM2MDAwMi1oYW0tY2hlZGRhci13aXRoLXZhbmlsbGEtY3JlbWUtY29va2llcyIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjZlNmQwNzc1YzcwNTljN2FjMzdmOCIsInNfaWQiOiI2YjI2ZTZkMDc3NWM3MDU5YzdhYzM3ZjgifQ==
                  - generic [ref=e103]:
                    - generic [ref=e104]: Walmart
                    - img [ref=e105]
                - link "Amazon (opens in a new window)" [ref=e107] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzcxMTU2ODE0MSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjAwMDIiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI5NDY4NTNhMS00YjVjLTRkNTEtODM5OC0zMzE0ZmExNDAyMGQiLCJzaWQiOiIyNjVfV0VCIiwicHJjIjoiMS44NyIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMzYwMDAyIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjQ0LCJhdmdkaXN0Ijo4LjU3LCJuYnJlcyI6MTMsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDY1X1dFQiwyMTUzXzM1Nzk5NDIxLDIwNjZfV0VCLDEyODhfV0VCLDg0OV9XRUIsMTIzN19XRUIsMjU3X1dFQiwyNDVfV0VCLDI1N18yMjcyLDI1N18xMDA5LDI1N18xODc0LDI1N18yOTM4IiwiY2xrdXJsYWZmIjoxLCJjbGt1cmxhZmZfcHJnaWQiOjEyMywiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yNjVfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDM2MDAwMlx1MDAyNnByYz0xLjg3XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0xXHUwMDI2Y2xrdXJsYWZmX3ByZ2lkPTEyM1x1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPVZBXHUwMDI2dWxvY19jaXR5PUFzaGJ1cm5cdTAwMjZ1bG9jX3ppcGNvZGU9MjAxNDlcdTAwMjZ1bG9jX2xhdD0zOS4wNFx1MDAyNnVsb2NfbG5nPS03Ny40OVx1MDAyNnVybD1hSFIwY0hNNkx5OTNkM2N1WVcxaGVtOXVMbU52YlM5a2NDOUNNREJEU2xRek0xWTRQM1JoWnowbWRHZzlNV2R3Sm5OdGFXUTlRVlJXVUVSTFNVdFlNRVJGVWclM2QlM2RcdTAwMjZ2PTE3OTc3MTE1NjgxNDBcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdVlXMWhlbTl1TG1OdmJTOWtjQzlDTURCRFNsUXpNMVk0UDNSb1BURm5jQ1p6Yldsa1BVRlVWbEJFUzBsTFdEQkVSVkklM2QiLCJsZWFkaWQiOiI5YWI5NWI1NzdmNzU0ZGYwOGU1NjkyNTVhOTYyMzlmYyIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAzNjAwMDItaGFtLWNoZWRkYXItd2l0aC12YW5pbGxhLWNyZW1lLWNvb2tpZXMiLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAzNjAwMDItaGFtLWNoZWRkYXItd2l0aC12YW5pbGxhLWNyZW1lLWNvb2tpZXMiLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI2ZTZkMDc3NWM3MDU5YzdhYzM3ZjgiLCJzX2lkIjoiNmIyNmU2ZDA3NzVjNzA1OWM3YWMzN2Y4In0=
                  - generic [ref=e109]:
                    - generic [ref=e110]: Amazon
                    - img [ref=e111]
                - link "Kroger (opens in a new window)" [ref=e113] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzcxMTU2ODE0MSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjAwMDIiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIzMzE4YzdiYy04ZmU1LTRiMWYtYmM4Ni0wMmI4NDc1ODI0MDMiLCJzaWQiOiI4NDlfV0VCIiwicHJjIjoiMS45OSIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMzYwMDAyIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjQ0LCJhdmdkaXN0Ijo4LjU3LCJuYnJlcyI6MTMsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDY1X1dFQiwyMTUzXzM1Nzk5NDIxLDIwNjZfV0VCLDEyODhfV0VCLDg0OV9XRUIsMTIzN19XRUIsMjU3X1dFQiwyNDVfV0VCLDI1N18yMjcyLDI1N18xMDA5LDI1N18xODc0LDI1N18yOTM4IiwiY2xrdXJsYWZmIjoxLCJjbGt1cmxhZmZfcHJnaWQiOjcxNTgxODYxLCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTg0OV9XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMzYwMDAyXHUwMDI2cHJjPTEuOTlcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTFcdTAwMjZjbGt1cmxhZmZfcHJnaWQ9NzE1ODE4NjFcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1WQVx1MDAyNnVsb2NfY2l0eT1Bc2hidXJuXHUwMDI2dWxvY196aXBjb2RlPTIwMTQ5XHUwMDI2dWxvY19sYXQ9MzkuMDRcdTAwMjZ1bG9jX2xuZz0tNzcuNDlcdTAwMjZ1cmw9YUhSMGNITTZMeTluYnk1emEybHRjbVZ6YjNWeVkyVnpMbU52YlQ5cFpEMDRPREF4TTFneE5UUXdPVGcwSm5oelBURW1kWEpzUFdoMGRIQnpKVE5oSlRKbUpUSm1kM2QzTG10eWIyZGxjaTVqYjIwbE1tWndKVEptYkhWdVkyaGhZbXhsY3kxb1lXMHRZMmhsWkdSaGNpMWphR1ZsYzJVdFkzSmhZMnRsY2kxemRHRmphMlZ5Y3kxM2FYUm9MWFpoYm1sc2JHRXRZM0psYldVdFkyOXZhMmxsY3kxemJtRmpheTFyYVhRbE1tWXdNREEwTkRjd01ETTJNREF3Sm5oamRYTjBQWHRUVjA0dFEweEpSSDAlM2RcdTAwMjZ2PTE3OTc3MTE1NjgxNDBcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdWEzSnZaMlZ5TG1OdmJTOXdMMngxYm1Ob1lXSnNaWE10YUdGdExXTm9aV1JrWVhJdFkyaGxaWE5sTFdOeVlXTnJaWEl0YzNSaFkydGxjbk10ZDJsMGFDMTJZVzVwYkd4aExXTnlaVzFsTFdOdmIydHBaWE10YzI1aFkyc3RhMmwwTHpBd01EUTBOekF3TXpZd01EQSUzZCIsImxlYWRpZCI6IjMzMGMyZTg3NTFjNzQwZWQ5YzAzOWI1NDQzNzcwNGI5IiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDM2MDAwMi1oYW0tY2hlZGRhci13aXRoLXZhbmlsbGEtY3JlbWUtY29va2llcyIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDM2MDAwMi1oYW0tY2hlZGRhci13aXRoLXZhbmlsbGEtY3JlbWUtY29va2llcyIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjZlNmQwNzc1YzcwNTljN2FjMzdmOCIsInNfaWQiOiI2YjI2ZTZkMDc3NWM3MDU5YzdhYzM3ZjgifQ==
                  - generic [ref=e115]:
                    - generic [ref=e116]: Kroger
                    - img [ref=e117]
                - link "DoorDash (opens in a new window)" [ref=e119] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzcxMTU2ODE0MSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjAwMDIiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIxMmZiOTQzZS1lNGFiLTRjMzYtOGEwMy0yYzYxMjg4ZDRjM2QiLCJzaWQiOiIyMTUzXzM1Nzk5NDIxIiwicHJjIjoiMy45OSIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMzYwMDAyIiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjoyLjQ0LCJhdmdkaXN0Ijo4LjU3LCJuYnJlcyI6MTMsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDY1X1dFQiwyMTUzXzM1Nzk5NDIxLDIwNjZfV0VCLDEyODhfV0VCLDg0OV9XRUIsMTIzN19XRUIsMjU3X1dFQiwyNDVfV0VCLDI1N18yMjcyLDI1N18xMDA5LDI1N18xODc0LDI1N18yOTM4IiwiY2xrdXJsYWZmIjoxLCJjbGt1cmxhZmZfcHJnaWQiOjcxNTcyNTUzLCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTIxNTNfMzU3OTk0MjFcdTAwMjZhdnBpZD0wMDQ0NzAwMzYwMDAyXHUwMDI2cHJjPTMuOTlcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTFcdTAwMjZjbGt1cmxhZmZfcHJnaWQ9NzE1NzI1NTNcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1WQVx1MDAyNnVsb2NfY2l0eT1Bc2hidXJuXHUwMDI2dWxvY196aXBjb2RlPTIwMTQ5XHUwMDI2dWxvY19sYXQ9MzkuMDRcdTAwMjZ1bG9jX2xuZz0tNzcuNDlcdTAwMjZ1cmw9YUhSMGNITTZMeTkzZDNjdVpHOXZjbVJoYzJndVkyOXRMM0J5YjJSMVkzUXZNREF3TkRRM01EQXpOakF3TUQ5dGJXTnNhV1E5ZTFOWFRpMURURWxFZlh3Mk9HVTFOVGszTVRZd1lUVXlNbU0zTkdOaE1HTTJOekFtWW5WemFXNWxjM05mYVdROU1UTXdNelUwTVRRbWJYTmZhV1E5TURBd05EUTNNREF6TmpBd01DWjFkRzFmYzI5MWNtTmxQVWR2YjJkc1pTWjFkRzFmYldWa2FYVnRQVkJNUVNaMWRHMWZZMkZ0Y0dGcFoyNDliM0puWVc1cFkxOXdjbTlrZFdOMFgyeHBjM1JwYm1jbVpHUmZjMmxqUFhWeWNHTmZNMkZsWldSaU5qWXRaR1l5T0MwME1XRXdMVGhtTXpndE5tVTVaRE0yWmpobE1qZzRKblYwYlY5emIzVnlZMlU5VFdsclRXRnJKblYwYlY5dFpXUnBkVzA5VFdsclRXRnJKblYwYlY5allXMXdZV2xuYmoxRFdGOVZVMTlRUVY5SlMxOUpTMTlPVmxSZlExVlRXRmhZWDE5RFVsTlRRMVJmSzAxcGEwMWhhMTlHWldWa1x1MDAyNnY9MTc5NzcxMTU2ODE0MFx1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1Wkc5dmNtUmhjMmd1WTI5dEwzQnliMlIxWTNRdk1EQXdORFEzTURBek5qQXdNRDlpZFhOcGJtVnpjMTlwWkQweE16QXpOVFF4TkNadGMxOXBaRDB3TURBME5EY3dNRE0yTURBd0puVjBiVjl6YjNWeVkyVTlSMjl2WjJ4bEpuVjBiVjl0WldScGRXMDlVRXhCSm5WMGJWOWpZVzF3WVdsbmJqMXZjbWRoYm1salgzQnliMlIxWTNSZmJHbHpkR2x1Wnlaa1pGOXphV005ZFhKd1kxOHpZV1ZsWkdJMk5pMWtaakk0TFRReFlUQXRPR1l6T0MwMlpUbGtNelptT0dVeU9EZ21kWFJ0WDNOdmRYSmpaVDFOYVd0TllXc21kWFJ0WDIxbFpHbDFiVDFOYVd0TllXc21kWFJ0WDJOaGJYQmhhV2R1UFVOWVgxVlRYMUJCWDBsTFgwbExYMDVXVkY5RFZWTllXRmhmWDBOU1UxTkRWRjhyVFdsclRXRnJYMFpsWldRJTNkIiwibGVhZGlkIjoiODM1MjZjOTk0YjVjNDAyZmI5NmYwMTA1ZGM1OTA0OWMiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMzYwMDAyLWhhbS1jaGVkZGFyLXdpdGgtdmFuaWxsYS1jcmVtZS1jb29raWVzIiwic191cmwiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMzYwMDAyLWhhbS1jaGVkZGFyLXdpdGgtdmFuaWxsYS1jcmVtZS1jb29raWVzIiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNmU2ZDA3NzVjNzA1OWM3YWMzN2Y4Iiwic19pZCI6IjZiMjZlNmQwNzc1YzcwNTljN2FjMzdmOCJ9
                  - generic [ref=e121]:
                    - generic [ref=e122]: DoorDash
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
                      - button "283 reviews with 5 stars." [ref=e204] [cursor=pointer]:
                        - paragraph [ref=e205]:
                          - text: 5 stars
                          - generic [ref=e206]: stars
                        - generic [ref=e209]:
                          - text: "283"
                          - generic [ref=e210]: 283 reviews with 5 stars.
                      - button "59 reviews with 4 stars." [ref=e211] [cursor=pointer]:
                        - paragraph [ref=e212]:
                          - text: 4 stars
                          - generic [ref=e213]: stars
                        - generic [ref=e216]:
                          - text: "59"
                          - generic [ref=e217]: 59 reviews with 4 stars.
                      - button "23 reviews with 3 stars." [ref=e218] [cursor=pointer]:
                        - paragraph [ref=e219]:
                          - text: 3 stars
                          - generic [ref=e220]: stars
                        - generic [ref=e223]:
                          - text: "23"
                          - generic [ref=e224]: 23 reviews with 3 stars.
                      - button "5 reviews with 2 stars." [ref=e225] [cursor=pointer]:
                        - paragraph [ref=e226]:
                          - text: 2 stars
                          - generic [ref=e227]: stars
                        - generic [ref=e230]:
                          - text: "5"
                          - generic [ref=e231]: 5 reviews with 2 stars.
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
                    - generic [ref=e244]: "4.6"
                    - button "4.6 out of 5 stars. Read 373 reviews for Lunchables Ham & Cheddar with Vanilla Creme Cookies, 3.5 oz Pack. This action will navigate to reviews." [ref=e245] [cursor=pointer]:
                      - generic [ref=e246]:
                        - generic [ref=e247]:
                          - img [ref=e248]
                          - img [ref=e250]
                          - img [ref=e252]
                          - img [ref=e254]
                          - img [ref=e256]
                        - text: 373 Reviews
            - generic [ref=e259]:
              - heading "Filter Reviews" [level=3] [ref=e260]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e263] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e265]
            - generic [ref=e270]:
              - status [ref=e271]
              - status [ref=e272]: 1 to 5 of 373 Reviews .
              - generic [ref=e273]:
                - generic [ref=e274]: 1 – 5 of 373 Reviews
                - generic [ref=e279]:
                  - generic [ref=e281]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e282] [cursor=pointer]:
                    - generic [ref=e284]: Most Recent
                  - img [ref=e286]
            - region "Reviews" [ref=e291]:
              - region "Easy calorie counting. 1 out of 5 Reviews, Ratings 5 out of 5." [ref=e292]:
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
                      - heading "Easy calorie counting" [level=3] [ref=e313]
                      - generic [ref=e315]:
                        - generic [ref=e317]:
                          - button "See VeronicaD profile." [disabled]: VeronicaD
                        - generic [ref=e319]: a day ago
                  - generic [ref=e321]:
                    - generic [ref=e322]: I use Lunchables as an easy way to keep track of my calories, and ham and cheddar is my favorite. The ham is always fresh, with good flavor. The cheese is sharp and never dry. One of the best things about Lunchables is the convenience. I can keep some in my fridge, so I always have something ready to eat on busy days. I work from home, so my schedule can be very unpredictable, and I do not always have time to prepare a cooked meal. Plus, with all of that time sitting, I really need to watch those calories. This has proven to be a yummy solution, and even includes dessert!
                    - paragraph [ref=e325]:
                      - text: Originally posted on
                      - link "Lunchables Ham & Cheddar with Vanilla Creme Cookies, 5 ct Pack, 3.5 oz Trays" [ref=e326] [cursor=pointer]:
                        - /url: https://www.kraftrecipes.com/00044700103050
              - region "Tasty. 2 out of 5 Reviews, Ratings 5 out of 5." [ref=e327]:
                - generic [ref=e332]:
                  - generic [ref=e333]:
                    - img "5 out of 5 stars." [ref=e334]:
                      - generic [ref=e335]:
                        - img [ref=e336]
                        - img [ref=e338]
                        - img [ref=e340]
                        - img [ref=e342]
                        - img [ref=e344]
                      - generic [ref=e346]: 5 out of 5 stars.
                    - generic [ref=e347]:
                      - heading "Tasty" [level=3] [ref=e348]
                      - generic [ref=e350]:
                        - generic [ref=e352]:
                          - button "See MeganM profile." [disabled]: MeganM
                        - button "Received Free Product" [ref=e354] [cursor=pointer]:
                          - generic [ref=e355]:
                            - img [ref=e357]
                            - text: Received Free Product
                        - generic [ref=e367]: 16 days ago
                  - generic [ref=e370]: Great snack, just the right amount to hold me over till my next meal, convenient too. The price was pretty good and the cookies are yummy. I would buy these again.
              - region "Taste and convenience is amazing. 3 out of 5 Reviews, Ratings 5 out of 5." [ref=e371]:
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
                      - heading "Taste and convenience is amazing" [level=3] [ref=e392]
                      - generic [ref=e394]:
                        - generic [ref=e396]:
                          - button "See NaiyaC profile." [disabled]: NaiyaC
                        - generic [ref=e398]: 16 days ago
                  - generic [ref=e400]:
                    - generic [ref=e401]: Let me tell you how convenient it is to have these in my fridge! If you’re in a hurry or need a small snack these are for you and your family!! So easy, taste absolutely delicious!!
                    - paragraph [ref=e404]:
                      - text: Originally posted on
                      - link "Lunchables Ham & Cheddar with Vanilla Creme Cookies, 5 ct Pack, 3.5 oz Trays" [ref=e405] [cursor=pointer]:
                        - /url: https://www.kraftrecipes.com/00044700103050
              - region "Great for school. 4 out of 5 Reviews, Ratings 5 out of 5." [ref=e406]:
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
                      - heading "Great for school" [level=3] [ref=e427]
                      - generic [ref=e429]:
                        - generic [ref=e431]:
                          - button "See GeliM profile." [disabled]: GeliM
                        - generic [ref=e433]: 18 days ago
                  - generic [ref=e435]:
                    - generic [ref=e436]: These are so simple and convenient when you don't know what to pack up for your picky kiddos. The packaging is light and doesn't take up the whole lunch box.
                    - paragraph [ref=e439]:
                      - text: Originally posted on
                      - link "Lunchables Ham & Cheddar with Vanilla Creme Cookies, 5 ct Pack, 3.5 oz Trays" [ref=e440] [cursor=pointer]:
                        - /url: https://www.kraftrecipes.com/00044700103050
              - region "Easy quick lunch!. 5 out of 5 Reviews, Ratings 5 out of 5." [ref=e441]:
                - generic [ref=e446]:
                  - generic [ref=e447]:
                    - img "5 out of 5 stars." [ref=e448]:
                      - generic [ref=e449]:
                        - img [ref=e450]
                        - img [ref=e452]
                        - img [ref=e454]
                        - img [ref=e456]
                        - img [ref=e458]
                      - generic [ref=e460]: 5 out of 5 stars.
                    - generic [ref=e461]:
                      - heading "Easy quick lunch!" [level=3] [ref=e462]
                      - generic [ref=e464]:
                        - generic [ref=e466]:
                          - button "See JuliaR profile." [disabled]: JuliaR
                        - generic [ref=e468]: 18 days ago
                  - generic [ref=e471]: Perfect for easy quick lunch! Easy to pack with fruit or veggies for kids lunchbox or on the go lunch! Size is perfect for a lunch box with room for ice pack!
            - generic [ref=e472]:
              - status [ref=e473]
              - status [ref=e474]
              - generic [ref=e475]:
                - generic [ref=e476]: 1 – 5 of 373 Reviews
                - button "Previous Reviews" [disabled] [ref=e477]:
                  - generic [ref=e478]: Previous Reviews
                  - img [ref=e480]
                - button "Next Reviews" [ref=e486] [cursor=pointer]:
                  - generic [ref=e487]: Next Reviews
                  - img [ref=e489]
        - paragraph [ref=e495]:
          - time [ref=e496]: Updated September 08, 2026
    - contentinfo [ref=e497]:
      - generic [ref=e498]:
        - generic [ref=e499]:
          - generic [ref=e500]:
            - heading "Lunchables" [level=2] [ref=e501]
            - list [ref=e502]:
              - listitem [ref=e503]:
                - link "Home" [ref=e505] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e506]: Home
              - listitem [ref=e507]:
                - link "Kids Site" [ref=e509] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e510]: Kids Site
              - listitem [ref=e511]:
                - link "Parents Site" [ref=e513] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e514]: Parents Site
              - listitem [ref=e515]:
                - link "Contact Us (opens in a new window)" [ref=e517] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e518]: Contact Us
                  - img [ref=e519]
              - listitem [ref=e521]:
                - link "FAQ" [ref=e523] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e524]: FAQ
              - listitem [ref=e525]:
                - link "Product Locator (opens in a new window)" [ref=e527] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e528]: Product Locator
                  - img [ref=e529]
              - listitem [ref=e531]:
                - link "Join TasteVIP (opens in a new window)" [ref=e533] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e534]: Join TasteVIP
                  - img [ref=e535]
          - generic [ref=e537]:
            - heading "Our Products" [level=2] [ref=e538]
            - list [ref=e539]:
              - listitem [ref=e540]:
                - link "Products Hub" [ref=e542] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e543]: Products Hub
              - listitem [ref=e544]:
                - link "Dunkables" [ref=e546] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e547]: Dunkables
              - listitem [ref=e548]:
                - link "Grilled Cheesies" [ref=e550] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e551]: Grilled Cheesies
          - generic [ref=e552]:
            - heading "Our Company" [level=2] [ref=e553]
            - list [ref=e554]:
              - listitem [ref=e555]:
                - link "Corporate (opens in a new window)" [ref=e557] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e558]: Corporate
                  - img [ref=e559]
        - generic [ref=e562]:
          - heading "Follow Us" [level=2] [ref=e564]
          - list [ref=e565]:
            - listitem [ref=e566]:
              - link "TikTok (opens in a new window)" [ref=e567] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e568]
            - listitem [ref=e570]:
              - link "Instagram (opens in a new window)" [ref=e571] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e572]
            - listitem [ref=e576]:
              - link "Youtube (opens in a new window)" [ref=e577] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e578]
      - separator [ref=e581]
      - generic [ref=e582]:
        - paragraph [ref=e583]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e584]:
          - link "Terms and Conditions (opens in a new window)" [ref=e586] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e587]: Terms and Conditions
            - img [ref=e588]
          - link "Privacy Notice (opens in a new window)" [ref=e592] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e593]: Privacy Notice
            - img [ref=e594]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e598] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e599]: Do Not Sell or Share my Personal Information
            - img [ref=e600]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e604] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e605]: Limit the Use of My Sensitive Personal Information
            - img [ref=e606]
  - alert [ref=e608]
  - generic [ref=e609] [cursor=pointer]:
    - button "Cookies Settings" [ref=e611]
    - text: Cookies Settings
```

# Test source

```ts
  61  |   if (!hasUrls && !hasSitemap) {
  62  |     throw new Error('asset-origin.config.json must define "urls" (non-empty array), "sitemap" (string), or both.');
  63  |   }
  64  |   if (!Array.isArray(cfg.forbiddenHosts) || cfg.forbiddenHosts.length === 0) {
  65  |     throw new Error('asset-origin.config.json must define a non-empty "forbiddenHosts" array.');
  66  |   }
  67  |   return cfg;
  68  | }
  69  | 
  70  | const PAGE_TIMEOUT_MS = 30_000;
  71  | 
  72  | /** Scrolls in steps so lazy-loaded assets attach and request before collecting. */
  73  | async function triggerLazyLoading(page: Page): Promise<void> {
  74  |   await page.evaluate(async () => {
  75  |     const step = window.innerHeight;
  76  |     for (let y = 0; y < document.body.scrollHeight; y += step) {
  77  |       window.scrollTo(0, y);
  78  |       await new Promise((r) => setTimeout(r, 250));
  79  |     }
  80  |     window.scrollTo(0, 0);
  81  |   });
  82  |   await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  83  | }
  84  | 
  85  | /**
  86  |  * Playwright needs the test list synchronously, so a sitemap is resolved once in
  87  |  * the main process (scripts/resolve-sitemap.mjs) and shared with the workers via
  88  |  * an env var — workers re-load this file and must not re-fetch it.
  89  |  */
  90  | function resolveUrls(cfg: AssetOriginConfig): string[] {
  91  |   let urls: string[] = [...(cfg.urls ?? [])];
  92  |   if (cfg.sitemap?.trim()) {
  93  |     let fromSitemap: string[];
  94  |     if (process.env.ASSET_ORIGIN_SITEMAP_URLS) {
  95  |       fromSitemap = JSON.parse(process.env.ASSET_ORIGIN_SITEMAP_URLS);
  96  |     } else {
  97  |       console.log(`[sitemap] Resolving ${cfg.sitemap}…`);
  98  |       const out = execFileSync('node', [path.resolve(process.cwd(), 'scripts', 'resolve-sitemap.mjs'), cfg.sitemap.trim()], {
  99  |         encoding: 'utf8',
  100 |         maxBuffer: 256 * 1024 * 1024,
  101 |         stdio: ['ignore', 'pipe', 'inherit'],
  102 |       });
  103 |       fromSitemap = JSON.parse(out);
  104 |       if (fromSitemap.length === 0) throw new Error(`No page URLs found in sitemap ${cfg.sitemap}`);
  105 |       process.env.ASSET_ORIGIN_SITEMAP_URLS = JSON.stringify(fromSitemap);
  106 |     }
  107 |     // Explicit urls first, then the sitemap's pages.
  108 |     urls = [...urls, ...fromSitemap];
  109 |   }
  110 |   urls = [...new Set(urls.map((u) => u.trim()).filter(Boolean))];
  111 |   if (cfg.maxUrls && cfg.maxUrls > 0) urls = urls.slice(0, cfg.maxUrls);
  112 |   return urls;
  113 | }
  114 | 
  115 | const config = loadConfig();
  116 | const forbidden = parseForbiddenHosts(config.forbiddenHosts);
  117 | const urls = resolveUrls(config);
  118 | 
  119 | test.describe('Asset origin', () => {
  120 |   test.describe.configure({ timeout: 120_000 });
  121 | 
  122 |   for (const url of urls) {
  123 |     test(url, async ({ page }, testInfo) => {
  124 |       testInfo.annotations.push(
  125 |         { type: 'asset-origin-url', description: url },
  126 |         { type: 'asset-origin-forbidden-hosts', description: JSON.stringify(config.forbiddenHosts) },
  127 |       );
  128 | 
  129 |       const capture = startNetworkCapture(page);
  130 |       let result: PageAuditResult;
  131 |       try {
  132 |         await page.goto(url, { waitUntil: 'domcontentloaded', timeout: PAGE_TIMEOUT_MS });
  133 |         await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  134 |         await triggerLazyLoading(page);
  135 | 
  136 |         const found = [...(await collectStaticAssets(page)), ...capture.stop()];
  137 |         const { checked, failed, passed } = gradeAssets(found, forbidden);
  138 |         result = { url, status: failed.length ? 'failed' : 'passed', assetsChecked: checked, failedAssets: failed, passedAssets: passed };
  139 |       } catch (err) {
  140 |         capture.stop();
  141 |         result = { url, status: 'error', assetsChecked: 0, failedAssets: [], passedAssets: [], error: (err as Error).message.split('\n')[0] };
  142 |       }
  143 | 
  144 |       await testInfo.attach('asset-origin-result', { body: JSON.stringify(result), contentType: 'application/json' });
  145 |       if (result.failedAssets.length > 0) {
  146 |         await testInfo.attach('failed-assets', {
  147 |           body: result.failedAssets.map((a) => `${a.url}\n    ${a.kind} — ${a.sources.join(', ')}`).join('\n'),
  148 |           contentType: 'text/plain',
  149 |         });
  150 |       }
  151 | 
  152 |       // The prefixes and the "outcome" annotation let you tell the two failure kinds apart:
  153 |       //   Playwright report search: annot:outcome=asset-failure | annot:outcome=page-error
  154 |       //   Allure: categories in scripts/generate-allure-with-history.mjs match the prefixes.
  155 |       if (result.status === 'error') {
  156 |         testInfo.annotations.push({ type: 'outcome', description: 'page-error' });
  157 |         throw new Error(`[PAGE ERROR] Could not check page: ${result.error}`);
  158 |       }
  159 |       if (result.status === 'failed') {
  160 |         testInfo.annotations.push({ type: 'outcome', description: 'asset-failure' });
> 161 |         throw new Error(
      |               ^ Error: [ASSET ORIGIN] 46 asset(s) served from forbidden host(s) [*.cloudinary.com, *.allotta.io]:
  162 |           `[ASSET ORIGIN] ${result.failedAssets.length} asset(s) served from forbidden host(s) [${config.forbiddenHosts.join(', ')}]:\n` +
  163 |             result.failedAssets.map((a) => `  - ${a.url}  (${a.sources.join(', ')})`).join('\n'),
  164 |         );
  165 |       }
  166 |     });
  167 |   }
  168 | });
  169 | 
```