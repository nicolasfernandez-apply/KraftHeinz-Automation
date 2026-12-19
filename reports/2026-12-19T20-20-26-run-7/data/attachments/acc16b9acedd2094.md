# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit
- Location: tests/audits/asset-origin-audit.spec.ts:123:9

# Error details

```
Error: [ASSET ORIGIN] 46 asset(s) served from forbidden host(s) [*.cloudinary.com, *.allotta.io]:
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707769520/dxp-images/brands/Lunchables/Lunchables-Navbar/Lunchables_logo_1_tntdzk.png  (img[src], img[currentSrc], json-ld:image, json-ld:logo, json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_3840/v1/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/marketing-view-color-front_content-hub-13807909_407fab6e181c69d97cbfe77a7621123c?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_640/v1/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/marketing-view-color-front_content-hub-13807909_407fab6e181c69d97cbfe77a7621123c?_a=BAVMn6ID0  (img[currentSrc], img[srcset], network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_256/v1/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/marketing-view-color-front_content-hub-13807909_407fab6e181c69d97cbfe77a7621123c?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_384/v1/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/marketing-view-color-front_content-hub-13807909_407fab6e181c69d97cbfe77a7621123c?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_750/v1/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/marketing-view-color-front_content-hub-13807909_407fab6e181c69d97cbfe77a7621123c?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_828/v1/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/marketing-view-color-front_content-hub-13807909_407fab6e181c69d97cbfe77a7621123c?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_1080/v1/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/marketing-view-color-front_content-hub-13807909_407fab6e181c69d97cbfe77a7621123c?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_1200/v1/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/marketing-view-color-front_content-hub-13807909_407fab6e181c69d97cbfe77a7621123c?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_1920/v1/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/marketing-view-color-front_content-hub-13807909_407fab6e181c69d97cbfe77a7621123c?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_2048/v1/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/marketing-view-color-front_content-hub-13807909_407fab6e181c69d97cbfe77a7621123c?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_3840/v1/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/nutrition-fact-panel_content-hub-13808132_278331818c3b38de0ce286031a11e6cd?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://cdn.allotta.io/image/upload/v1782164691/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/marketing-view-color-front_content-hub-13807909_407fab6e181c69d97cbfe77a7621123c.png  (meta[og:image], meta[twitter:image], json-ld:image, json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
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
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707860180/Filter_08_fcitxr.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/v1782164710/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/nutrition-fact-panel_content-hub-13808132_278331818c3b38de0ce286031a11e6cd.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1698431090/Lunchables_daal4d.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707859555/Filter_03_egcldo.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707860355/dxp-images/lunchables/Filter_09_io9etl.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707860085/dxp-images/lunchables/Filter_07_l9rxis.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707859492/dxp-images/lunchables/Filter_02_afdrwl.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707859821/dxp-images/lunchables/Filter_04_cwc5qi.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707859920/Filter_05_xxpmxa.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707860025/dxp-images/lunchables/Filter_06_vxrlrn.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/marketing-view-color-front_content-hub-13807909_407fab6e181c69d97cbfe77a7621123c?_a=BAVMn6ID0  (network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_828/v1/dxp-images/lunchables/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit/marketing-view-color-front_content-hub-13807909_407fab6e181c69d97cbfe77a7621123c?_a=BAVMn6ID0  (network:image)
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
              - link "Uploaded Deep Dish Pizza with Pepperoni Snack Kit" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700102954-uploaded-deep-dish-pizza-with-pepperoni-snack-kit
                - paragraph [ref=e65]: Uploaded Deep Dish Pizza with Pepperoni Snack Kit
        - generic [ref=e66]:
          - img "Uploaded Deep Dish Pizza with Pepperoni Snack Kit" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Uploaded Deep Dish Pizza with Pepperoni Snack Kit" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.7 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.7"
                - button "Read 46 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (46)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 15.12 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - generic [ref=e100]:
                - link "Amazon (opens in a new window)" [ref=e101] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzcxMTU4MTI2NSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDI5NTQiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJlZTk3YzUxYS0zY2Y4LTQzZGYtYTg1ZC02YzFiM2ZhNTc3NmQiLCJzaWQiOiIyNjVfV0VCIiwicHJjIjoiNC42MiIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTAyOTU0IiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjo1LjIsImF2Z2Rpc3QiOjguNTcsIm5icmVzIjo5LCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjI2NV9XRUIsMjA2NV9XRUIsMTI4OF9XRUIsODQ5X1dFQiwxMjMxX1dFQiwyNTdfMjI3MiwyNTdfMTAwOSwyNTdfMTg3NCwyNTdfMjkzOCIsImNsa3VybGFmZiI6MSwiY2xrdXJsYWZmX3ByZ2lkIjoxMjMsImNsa3VybHQiOjMsInVybCI6Imh0dHBzOi8vd3RiLWFwaS1odWIuc3dhdmVuLmNvbS93dGIvdjMvb3V0Ym91bmRfY2xpY2s/d3RiaWQ9NjhlNTU5NzE2MGE1MjJjNzRjYTBjNjcwXHUwMDI2bW9kdWxlPXd0Ylx1MDAyNnRvdWNocG9pbnQ9QVBJXHUwMDI2bGFuZz1cdTAwMjZzaWQ9MjY1X1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAxMDI5NTRcdTAwMjZwcmM9NC42Mlx1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MVx1MDAyNmNsa3VybGFmZl9wcmdpZD0xMjNcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1WQVx1MDAyNnVsb2NfY2l0eT1Bc2hidXJuXHUwMDI2dWxvY196aXBjb2RlPTIwMTQ5XHUwMDI2dWxvY19sYXQ9MzkuMDRcdTAwMjZ1bG9jX2xuZz0tNzcuNDlcdTAwMjZ1cmw9YUhSMGNITTZMeTkzZDNjdVlXMWhlbTl1TG1OdmJTOWtjQzlDTUVKR1FreFdXRTB6UDNSaFp6MG1kR2c5TVdkd0puTnRhV1E5UVZSV1VFUkxTVXRZTUVSRlVnJTNkJTNkXHUwMDI2dj0xNzk3NzExNTgxMjY0XHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VZVzFoZW05dUxtTnZiUzlrY0M5Q01FSkdRa3hXV0UwelAzUm9QVEZuY0NaemJXbGtQVUZVVmxCRVMwbExXREJFUlZJJTNkIiwibGVhZGlkIjoiZjkzNTkyOWY0Y2RlNGU5YjhlN2ZjMDIxZDkxZjY3Y2QiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMTAyOTU0LXVwbG9hZGVkLWRlZXAtZGlzaC1waXp6YS13aXRoLXBlcHBlcm9uaS1zbmFjay1raXQiLCJzX3VybCI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDI5NTQtdXBsb2FkZWQtZGVlcC1kaXNoLXBpenphLXdpdGgtcGVwcGVyb25pLXNuYWNrLWtpdCIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjZlNmRkZDM2NWMxMDU1NWNiNDk4YiIsInNfaWQiOiI2YjI2ZTZkZGQzNjVjMTA1NTVjYjQ5OGIifQ==
                  - generic [ref=e103]:
                    - generic [ref=e104]: Amazon
                    - img [ref=e105]
                - link "Kroger (opens in a new window)" [ref=e107] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzcxMTU4MTI2NSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDI5NTQiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIxZTk5MjNjOC1iZTBjLTQ5N2YtYTFiMy1jY2I5MDE0MDkxN2QiLCJzaWQiOiI4NDlfV0VCIiwicHJjIjoiNS40OSIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMTAyOTU0IiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjo1LjIsImF2Z2Rpc3QiOjguNTcsIm5icmVzIjo5LCJuYnJlZnJldCI6bnVsbCwic2lkcyI6IjI2NV9XRUIsMjA2NV9XRUIsMTI4OF9XRUIsODQ5X1dFQiwxMjMxX1dFQiwyNTdfMjI3MiwyNTdfMTAwOSwyNTdfMTg3NCwyNTdfMjkzOCIsImNsa3VybGFmZiI6MSwiY2xrdXJsYWZmX3ByZ2lkIjo3MTU4MTg2MSwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD04NDlfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDEwMjk1NFx1MDAyNnByYz01LjQ5XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0xXHUwMDI2Y2xrdXJsYWZmX3ByZ2lkPTcxNTgxODYxXHUwMDI2dWxvY19jb3VudHJ5PVVTXHUwMDI2dWxvY19yZWdpb249VkFcdTAwMjZ1bG9jX2NpdHk9QXNoYnVyblx1MDAyNnVsb2NfemlwY29kZT0yMDE0OVx1MDAyNnVsb2NfbGF0PTM5LjA0XHUwMDI2dWxvY19sbmc9LTc3LjQ5XHUwMDI2dXJsPWFIUjBjSE02THk5bmJ5NXphMmx0Y21WemIzVnlZMlZ6TG1OdmJUOXBaRDA0T0RBeE0xZ3hOVFF3T1RnMEpuaHpQVEVtZFhKc1BXaDBkSEJ6SlROaEpUSm1KVEptZDNkM0xtdHliMmRsY2k1amIyMGxNbVp3SlRKbWJIVnVZMmhoWW14bGN5MTFjR3h2WVdSbFpDMXdaWEJ3WlhKdmJta3RaR1ZsY0Mxa2FYTm9MWEJwZW5waExXdHBaSE10YkhWdVkyZ3RiV1ZoYkMxcmFYUWxNbVl3TURBME5EY3dNREV3TWprMUpuaGpkWE4wUFh0VFYwNHRRMHhKUkgwJTNkXHUwMDI2dj0xNzk3NzExNTgxMjY0XHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VhM0p2WjJWeUxtTnZiUzl3TDJ4MWJtTm9ZV0pzWlhNdGRYQnNiMkZrWldRdGNHVndjR1Z5YjI1cExXUmxaWEF0WkdsemFDMXdhWHA2WVMxcmFXUnpMV3gxYm1Ob0xXMWxZV3d0YTJsMEx6QXdNRFEwTnpBd01UQXlPVFUlM2QiLCJsZWFkaWQiOiJkNWY0YjBmMmVlZmI0ZDNjOGVhOTc5NDE3MTNkNGRlMCIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDI5NTQtdXBsb2FkZWQtZGVlcC1kaXNoLXBpenphLXdpdGgtcGVwcGVyb25pLXNuYWNrLWtpdCIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMjk1NC11cGxvYWRlZC1kZWVwLWRpc2gtcGl6emEtd2l0aC1wZXBwZXJvbmktc25hY2sta2l0Iiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNmU2ZGRkMzY1YzEwNTU1Y2I0OThiIiwic19pZCI6IjZiMjZlNmRkZDM2NWMxMDU1NWNiNDk4YiJ9
                  - generic [ref=e109]:
                    - generic [ref=e110]: Kroger
                    - img [ref=e111]
                - link "Dollar General (opens in a new window)" [ref=e113] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzcxMTU4MTI2NSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDI5NTQiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIwNjYxODgxMi04M2M4LTQ2NjgtYWE5ZS05MjdmOTE2YjI0OTIiLCJzaWQiOiIyMDY1X1dFQiIsInByYyI6IjQuOTUiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDEwMjk1NCIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6NS4yLCJhdmdkaXN0Ijo4LjU3LCJuYnJlcyI6OSwibmJyZWZyZXQiOm51bGwsInNpZHMiOiIyNjVfV0VCLDIwNjVfV0VCLDEyODhfV0VCLDg0OV9XRUIsMTIzMV9XRUIsMjU3XzIyNzIsMjU3XzEwMDksMjU3XzE4NzQsMjU3XzI5MzgiLCJjbGt1cmxhZmYiOjAsImNsa3VybGFmZl9wcmdpZCI6bnVsbCwiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yMDY1X1dFQlx1MDAyNmF2cGlkPTAwNDQ3MDAxMDI5NTRcdTAwMjZwcmM9NC45NVx1MDAyNnByY19jdXJyZW5jeT1VU0RcdTAwMjZjbGt1cmx0PTNcdTAwMjZjbGt1cmxhZmY9MFx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPVZBXHUwMDI2dWxvY19jaXR5PUFzaGJ1cm5cdTAwMjZ1bG9jX3ppcGNvZGU9MjAxNDlcdTAwMjZ1bG9jX2xhdD0zOS4wNFx1MDAyNnVsb2NfbG5nPS03Ny40OVx1MDAyNnVybD1hSFIwY0hNNkx5OTNkM2N1Wkc5c2JHRnlaMlZ1WlhKaGJDNWpiMjB2Y0M5c2RXNWphR0ZpYkdWekxYVndiRzloWkdWa0xXUmxaWEF0WkdsemFDMXdhWHA2WVMxM2FYUm9MWEJsY0hCbGNtOXVhUzF6Ym1GamF5MXJhWFF0YjNvdFltOTRMelEwTnpBd01UQXlPVFUwUDNWMGJWOXpiM1Z5WTJVOWEzSmhablFyYUdWcGJub21kWFJ0WDIxbFpHbDFiVDF0YVd0dFlXdGZjbVZtWlhKeVlXd21kWFJ0WDJOaGJYQmhhV2R1UFV4MWJtTm9ZV0pzWlhNckxTdEJVRWttZFhSdFgyTnZiblJsYm5ROWJIVnVZMmhoWW14bGN3JTNkJTNkXHUwMDI2dj0xNzk3NzExNTgxMjY0XHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VaRzlzYkdGeVoyVnVaWEpoYkM1amIyMHZjQzlzZFc1amFHRmliR1Z6TFhWd2JHOWhaR1ZrTFdSbFpYQXRaR2x6YUMxd2FYcDZZUzEzYVhSb0xYQmxjSEJsY205dWFTMXpibUZqYXkxcmFYUXRiM290WW05NEx6UTBOekF3TVRBeU9UVTAiLCJsZWFkaWQiOiI1YTNiNWU4ODBiNGY0NGU3YmI1YTBjM2QzN2FkYmRiNSIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAxMDI5NTQtdXBsb2FkZWQtZGVlcC1kaXNoLXBpenphLXdpdGgtcGVwcGVyb25pLXNuYWNrLWtpdCIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMjk1NC11cGxvYWRlZC1kZWVwLWRpc2gtcGl6emEtd2l0aC1wZXBwZXJvbmktc25hY2sta2l0Iiwib3V0Ym91bmQiOjEsInhfcHVycG9zZSI6bnVsbCwiaWlkIjoiNmIyNmU2ZGRkMzY1YzEwNTU1Y2I0OThiIiwic19pZCI6IjZiMjZlNmRkZDM2NWMxMDU1NWNiNDk4YiJ9
                  - generic [ref=e115]:
                    - generic [ref=e116]: Dollar General
                    - img [ref=e117]
                - link "Instacart (opens in a new window)" [ref=e119] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzcxMTU4MTI2NSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAxMDI5NTQiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI1NmU3YTBjMy0yZmFlLTQ4NzItYWE3Mi02OTcxZDZmNmQ0MjIiLCJzaWQiOiIxMjg4X1dFQiIsInByYyI6IjUuOTkiLCJwcmNfY3VycmVuY3kiOiJVU0QiLCJkaXN0IjoiMC4wMCIsImRsdiI6IkhEIiwicXQiOjEsImlzX2J1bmRsZSI6bnVsbCwiYXZwaWRzIjpudWxsLCJhdl9hcHVpZHMiOm51bGwsImF2cGlkIjoiMDA0NDcwMDEwMjk1NCIsImF2X2FwdWlkIjpudWxsLCJhdmdwYyI6NS4yLCJhdmdkaXN0Ijo4LjU3LCJuYnJlcyI6OSwibmJyZWZyZXQiOm51bGwsInNpZHMiOiIyNjVfV0VCLDIwNjVfV0VCLDEyODhfV0VCLDg0OV9XRUIsMTIzMV9XRUIsMjU3XzIyNzIsMjU3XzEwMDksMjU3XzE4NzQsMjU3XzI5MzgiLCJjbGt1cmxhZmYiOjEsImNsa3VybGFmZl9wcmdpZCI6MTAwOTU4LCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTEyODhfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDEwMjk1NFx1MDAyNnByYz01Ljk5XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0xXHUwMDI2Y2xrdXJsYWZmX3ByZ2lkPTEwMDk1OFx1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPVZBXHUwMDI2dWxvY19jaXR5PUFzaGJ1cm5cdTAwMjZ1bG9jX3ppcGNvZGU9MjAxNDlcdTAwMjZ1bG9jX2xhdD0zOS4wNFx1MDAyNnVsb2NfbG5nPS03Ny40OVx1MDAyNnVybD1hSFIwY0hNNkx5OXBibk4wWVdOaGNuUXViMnh2YVhsaUxtNWxkQzgzYlRFd1dXYyUyZmMzVmlTV1F4UFRZNFpUVTFPVGN4TmpCaE5USXlZemMwWTJFd1l6WTNNQ1p6ZFdKSlpESTllMU5YVGkxTVJVRkVTVVI5Sm5OMVlrbGtNejB3TURRME56QXdNVEF5T1RVMEpuTjFZa2xrTkQxN1UxZE9MVU5NU1VSOUpuVTlhSFIwY0hNbE0yRWxNbVlsTW1aM2QzY3VhVzV6ZEdGallYSjBMbU52YlNVeVpuTjBiM0psSlRKbWNISnZaSFZqZEhNbE1tWXlOemM1T1RJek1nJTNkJTNkXHUwMDI2dj0xNzk3NzExNTgxMjY0XHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VhVzV6ZEdGallYSjBMbU52YlM5emRHOXlaUzl3Y205a2RXTjBjeTh5TnpjNU9USXpNZyUzZCUzZCIsImxlYWRpZCI6ImM2ZTlhYTAyMTAwNzQyY2JhMmVmMjMwN2I2OGU0ZWE3IiwicmZyIjpudWxsLCJyZnIyIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDEwMjk1NC11cGxvYWRlZC1kZWVwLWRpc2gtcGl6emEtd2l0aC1wZXBwZXJvbmktc25hY2sta2l0Iiwic191cmwiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMTAyOTU0LXVwbG9hZGVkLWRlZXAtZGlzaC1waXp6YS13aXRoLXBlcHBlcm9uaS1zbmFjay1raXQiLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI2ZTZkZGQzNjVjMTA1NTVjYjQ5OGIiLCJzX2lkIjoiNmIyNmU2ZGRkMzY1YzEwNTU1Y2I0OThiIn0=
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
                      - button "33 reviews with 5 stars." [ref=e213] [cursor=pointer]:
                        - paragraph [ref=e214]:
                          - text: 5 stars
                          - generic [ref=e215]: stars
                        - generic [ref=e218]:
                          - text: "33"
                          - generic [ref=e219]: 33 reviews with 5 stars.
                      - button "10 reviews with 4 stars." [ref=e220] [cursor=pointer]:
                        - paragraph [ref=e221]:
                          - text: 4 stars
                          - generic [ref=e222]: stars
                        - generic [ref=e225]:
                          - text: "10"
                          - generic [ref=e226]: 10 reviews with 4 stars.
                      - button "3 reviews with 3 stars." [ref=e227] [cursor=pointer]:
                        - paragraph [ref=e228]:
                          - text: 3 stars
                          - generic [ref=e229]: stars
                        - generic [ref=e232]:
                          - text: "3"
                          - generic [ref=e233]: 3 reviews with 3 stars.
                      - button "0 reviews with 2 stars." [ref=e234] [cursor=pointer]:
                        - paragraph [ref=e235]:
                          - text: 2 stars
                          - generic [ref=e236]: stars
                        - generic [ref=e238]:
                          - text: "0"
                          - generic [ref=e239]: 0 reviews with 2 stars.
                      - button "0 reviews with 1 star." [ref=e240] [cursor=pointer]:
                        - paragraph [ref=e241]:
                          - text: 1 star
                          - generic [ref=e242]: stars
                        - generic [ref=e244]:
                          - text: "0"
                          - generic [ref=e245]: 0 reviews with 1 star.
                - region "Overall Rating" [ref=e247]:
                  - heading "Overall Rating" [level=3] [ref=e248]
                  - generic [ref=e250]:
                    - generic [ref=e251]: "4.7"
                    - button "4.7 out of 5 stars. Read 46 reviews for Lunchables Uploaded Deep Dish Pizza with Pepperoni Snack Kit, 15.12 oz Box. This action will navigate to reviews." [ref=e252] [cursor=pointer]:
                      - generic [ref=e253]:
                        - generic [ref=e254]:
                          - img [ref=e255]
                          - img [ref=e257]
                          - img [ref=e259]
                          - img [ref=e261]
                          - img [ref=e263]
                        - text: 46 Reviews
            - generic [ref=e266]:
              - heading "Filter Reviews" [level=3] [ref=e267]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e270] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e272]
            - generic [ref=e277]:
              - status [ref=e278]
              - status [ref=e279]: 1 to 5 of 46 Reviews .
              - generic [ref=e280]:
                - generic [ref=e281]: 1 – 5 of 46 Reviews
                - generic [ref=e286]:
                  - generic [ref=e288]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e289] [cursor=pointer]:
                    - generic [ref=e291]: Most Recent
                  - img [ref=e293]
            - region "Reviews" [ref=e298]:
              - region "Size is great. 1 out of 5 Reviews, Ratings 5 out of 5." [ref=e299]:
                - generic [ref=e304]:
                  - generic [ref=e305]:
                    - img "5 out of 5 stars." [ref=e306]:
                      - generic [ref=e307]:
                        - img [ref=e308]
                        - img [ref=e310]
                        - img [ref=e312]
                        - img [ref=e314]
                        - img [ref=e316]
                      - generic [ref=e318]: 5 out of 5 stars.
                    - generic [ref=e319]:
                      - heading "Size is great" [level=3] [ref=e320]
                      - generic [ref=e322]:
                        - generic [ref=e324]:
                          - button "See MalloryF profile." [disabled]: MalloryF
                        - button "Received Free Product" [ref=e326] [cursor=pointer]:
                          - generic [ref=e327]:
                            - img [ref=e329]
                            - text: Received Free Product
                        - generic [ref=e339]: 13 days ago
                  - generic [ref=e341]:
                    - generic [ref=e342]: As an adult I sometimes wonder through the store looking for a quick snack. Typically I get a smaller Lunchables but this one caught my eye. The crusts were deep, there was cheese for days. I didn't have to cook it. It was definitely an easy, filling quick lunch. I am sure my kids will be excited when they open their lunch boxes and see the big Lunchables
                    - list [ref=e343]:
                      - listitem [ref=e344]:
                        - button "5 out of 5 stars. Size is great. Review photo 1. This action will open a modal dialog." [ref=e345] [cursor=pointer]:
                          - img "Review photo 1." [ref=e346]
              - region "Easy lunch. 2 out of 5 Reviews, Ratings 5 out of 5." [ref=e347]:
                - generic [ref=e352]:
                  - generic [ref=e353]:
                    - img "5 out of 5 stars." [ref=e354]:
                      - generic [ref=e355]:
                        - img [ref=e356]
                        - img [ref=e358]
                        - img [ref=e360]
                        - img [ref=e362]
                        - img [ref=e364]
                      - generic [ref=e366]: 5 out of 5 stars.
                    - generic [ref=e367]:
                      - heading "Easy lunch" [level=3] [ref=e368]
                      - generic [ref=e370]:
                        - generic [ref=e372]:
                          - button "See AmyH profile." [disabled]: AmyH
                        - button "Received Free Product" [ref=e374] [cursor=pointer]:
                          - generic [ref=e375]:
                            - img [ref=e377]
                            - text: Received Free Product
                        - generic [ref=e387]: a month ago
                  - generic [ref=e389]:
                    - generic [ref=e390]: This is the perfect little lunch kit. My daughter really enjoyed getting to make her own pizza. She liked everything that came in the kit. We added a small bowl of fruit to make it a complete meal.
                    - list [ref=e391]:
                      - listitem [ref=e392]:
                        - button "5 out of 5 stars. Easy lunch. Review photo 1. This action will open a modal dialog." [ref=e393] [cursor=pointer]:
                          - img "Review photo 1." [ref=e394]
                      - listitem [ref=e395]:
                        - button "5 out of 5 stars. Easy lunch. Review photo 2. This action will open a modal dialog." [ref=e396] [cursor=pointer]:
                          - img "Review photo 2." [ref=e397]
                      - listitem [ref=e398]:
                        - button "5 out of 5 stars. Easy lunch. Review photo 3. This action will open a modal dialog." [ref=e399] [cursor=pointer]:
                          - img "Review photo 3." [ref=e400]
                      - listitem [ref=e401]:
                        - button "5 out of 5 stars. Easy lunch. Review photo 4. This action will open a modal dialog." [ref=e402] [cursor=pointer]:
                          - img "Review photo 4." [ref=e403]
                      - listitem [ref=e404]:
                        - button "5 out of 5 stars. Easy lunch. Review photo 5. This action will open a modal dialog." [ref=e405] [cursor=pointer]:
                          - img "Review photo 5." [ref=e406]
              - region "Kids favorite. 3 out of 5 Reviews, Ratings 5 out of 5." [ref=e407]:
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
                      - heading "Kids favorite" [level=3] [ref=e428]
                      - generic [ref=e430]:
                        - generic [ref=e432]:
                          - button "See KeeganF profile." [disabled]: KeeganF
                        - button "Received Free Product" [ref=e434] [cursor=pointer]:
                          - generic [ref=e435]:
                            - img [ref=e437]
                            - text: Received Free Product
                        - generic [ref=e447]: a month ago
                  - generic [ref=e449]:
                    - generic [ref=e450]: Easy to prepare fresh ingredients convenient packaging and tasty texture. Fun snack but could offer more food for the price. However the kids love them
                    - list [ref=e451]:
                      - listitem [ref=e452]:
                        - button "5 out of 5 stars. Kids favorite. Review photo 1. This action will open a modal dialog." [ref=e453] [cursor=pointer]:
                          - img "Review photo 1." [ref=e454]
              - region "Great flavor. 4 out of 5 Reviews, Ratings 5 out of 5." [ref=e455]:
                - generic [ref=e460]:
                  - generic [ref=e461]:
                    - img "5 out of 5 stars." [ref=e462]:
                      - generic [ref=e463]:
                        - img [ref=e464]
                        - img [ref=e466]
                        - img [ref=e468]
                        - img [ref=e470]
                        - img [ref=e472]
                      - generic [ref=e474]: 5 out of 5 stars.
                    - generic [ref=e475]:
                      - heading "Great flavor" [level=3] [ref=e476]
                      - generic [ref=e478]:
                        - generic [ref=e480]:
                          - button "See AngelaM profile." [disabled]: AngelaM
                        - button "Received Free Product" [ref=e482] [cursor=pointer]:
                          - generic [ref=e483]:
                            - img [ref=e485]
                            - text: Received Free Product
                        - generic [ref=e495]: a month ago
                  - generic [ref=e497]:
                    - generic [ref=e498]: Even as an adult, I enjoy pizza Lunchables. They make a great quick lunch and I sometimes pair the regular version with a side. This is the first time I am trying the deep dish version. It is just as good as I had hoped. It has the same great flavor as the regular version. There is plenty of cheese, sauce and pepperoni included. This kit comes with everything for a quick lunch.
                    - list [ref=e499]:
                      - listitem [ref=e500]:
                        - button "5 out of 5 stars. Great flavor. Review photo 1. This action will open a modal dialog." [ref=e501] [cursor=pointer]:
                          - img "Review photo 1." [ref=e502]
              - region "Get it for the memories. 5 out of 5 Reviews, Ratings 4 out of 5." [ref=e503]:
                - generic [ref=e508]:
                  - generic [ref=e509]:
                    - img "4 out of 5 stars." [ref=e510]:
                      - generic [ref=e511]:
                        - img [ref=e512]
                        - img [ref=e514]
                        - img [ref=e516]
                        - img [ref=e518]
                        - img [ref=e520]
                      - generic [ref=e522]: 4 out of 5 stars.
                    - generic [ref=e523]:
                      - heading "Get it for the memories" [level=3] [ref=e524]
                      - generic [ref=e526]:
                        - generic [ref=e528]:
                          - button "See AmlysL profile." [disabled]: AmlysL
                        - button "Received Free Product" [ref=e530] [cursor=pointer]:
                          - generic [ref=e531]:
                            - img [ref=e533]
                            - text: Received Free Product
                        - generic [ref=e543]: a month ago
                  - generic [ref=e545]:
                    - generic [ref=e546]: So I bought this with the coupon, devoured it, then realized I hadn’t taken pictures, so I ordered it again. And another time. For the record, there are no children in this home, just an adult with nostalgia and these hit the spot. It’s one slightly thicker pizza instead of the 3 from my childhood, but they came with a little pack of sour gummy worms and some cheese-its. Honestly, the only thing I didn’t use was the Kool Aid powder, but it would have made elementary school me very happy to get this as a lunch.
                    - list [ref=e547]:
                      - listitem [ref=e548]:
                        - button "4 out of 5 stars. Get it for the memories. Review photo 1. This action will open a modal dialog." [ref=e549] [cursor=pointer]:
                          - img "Review photo 1." [ref=e550]
            - generic [ref=e551]:
              - status [ref=e552]
              - status [ref=e553]
              - generic [ref=e554]:
                - generic [ref=e555]: 1 – 5 of 46 Reviews
                - button "Previous Reviews" [disabled] [ref=e556]:
                  - generic [ref=e557]: Previous Reviews
                  - img [ref=e559]
                - button "Next Reviews" [ref=e565] [cursor=pointer]:
                  - generic [ref=e566]: Next Reviews
                  - img [ref=e568]
        - paragraph [ref=e574]:
          - time [ref=e575]: Updated August 18, 2026
    - contentinfo [ref=e576]:
      - generic [ref=e577]:
        - generic [ref=e578]:
          - generic [ref=e579]:
            - heading "Lunchables" [level=2] [ref=e580]
            - list [ref=e581]:
              - listitem [ref=e582]:
                - link "Home" [ref=e584] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e585]: Home
              - listitem [ref=e586]:
                - link "Kids Site" [ref=e588] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e589]: Kids Site
              - listitem [ref=e590]:
                - link "Parents Site" [ref=e592] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e593]: Parents Site
              - listitem [ref=e594]:
                - link "Contact Us (opens in a new window)" [ref=e596] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e597]: Contact Us
                  - img [ref=e598]
              - listitem [ref=e600]:
                - link "FAQ" [ref=e602] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e603]: FAQ
              - listitem [ref=e604]:
                - link "Product Locator (opens in a new window)" [ref=e606] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e607]: Product Locator
                  - img [ref=e608]
              - listitem [ref=e610]:
                - link "Join TasteVIP (opens in a new window)" [ref=e612] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e613]: Join TasteVIP
                  - img [ref=e614]
          - generic [ref=e616]:
            - heading "Our Products" [level=2] [ref=e617]
            - list [ref=e618]:
              - listitem [ref=e619]:
                - link "Products Hub" [ref=e621] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e622]: Products Hub
              - listitem [ref=e623]:
                - link "Dunkables" [ref=e625] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e626]: Dunkables
              - listitem [ref=e627]:
                - link "Grilled Cheesies" [ref=e629] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e630]: Grilled Cheesies
          - generic [ref=e631]:
            - heading "Our Company" [level=2] [ref=e632]
            - list [ref=e633]:
              - listitem [ref=e634]:
                - link "Corporate (opens in a new window)" [ref=e636] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e637]: Corporate
                  - img [ref=e638]
        - generic [ref=e641]:
          - heading "Follow Us" [level=2] [ref=e643]
          - list [ref=e644]:
            - listitem [ref=e645]:
              - link "TikTok (opens in a new window)" [ref=e646] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e647]
            - listitem [ref=e649]:
              - link "Instagram (opens in a new window)" [ref=e650] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e651]
            - listitem [ref=e655]:
              - link "Youtube (opens in a new window)" [ref=e656] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e657]
      - separator [ref=e660]
      - generic [ref=e661]:
        - paragraph [ref=e662]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e663]:
          - link "Terms and Conditions (opens in a new window)" [ref=e665] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e666]: Terms and Conditions
            - img [ref=e667]
          - link "Privacy Notice (opens in a new window)" [ref=e671] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e672]: Privacy Notice
            - img [ref=e673]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e677] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e678]: Do Not Sell or Share my Personal Information
            - img [ref=e679]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e683] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e684]: Limit the Use of My Sensitive Personal Information
            - img [ref=e685]
  - alert [ref=e687]
  - generic [ref=e688] [cursor=pointer]:
    - button "Cookies Settings" [ref=e690]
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