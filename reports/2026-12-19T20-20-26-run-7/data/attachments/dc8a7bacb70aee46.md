# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack
- Location: tests/audits/asset-origin-audit.spec.ts:123:9

# Error details

```
Error: [ASSET ORIGIN] 46 asset(s) served from forbidden host(s) [*.cloudinary.com, *.allotta.io]:
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707769520/dxp-images/brands/Lunchables/Lunchables-Navbar/Lunchables_logo_1_tntdzk.png  (img[src], img[currentSrc], json-ld:image, json-ld:logo, json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_3840/v1/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/marketing-view-color-front_content-hub-13715770_9a025117311e75395dc0b3fee3df4f32?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_640/v1/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/marketing-view-color-front_content-hub-13715770_9a025117311e75395dc0b3fee3df4f32?_a=BAVMn6ID0  (img[currentSrc], img[srcset], network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_256/v1/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/marketing-view-color-front_content-hub-13715770_9a025117311e75395dc0b3fee3df4f32?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_384/v1/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/marketing-view-color-front_content-hub-13715770_9a025117311e75395dc0b3fee3df4f32?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_750/v1/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/marketing-view-color-front_content-hub-13715770_9a025117311e75395dc0b3fee3df4f32?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_828/v1/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/marketing-view-color-front_content-hub-13715770_9a025117311e75395dc0b3fee3df4f32?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_1080/v1/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/marketing-view-color-front_content-hub-13715770_9a025117311e75395dc0b3fee3df4f32?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_1200/v1/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/marketing-view-color-front_content-hub-13715770_9a025117311e75395dc0b3fee3df4f32?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_1920/v1/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/marketing-view-color-front_content-hub-13715770_9a025117311e75395dc0b3fee3df4f32?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/r_8/c_limit,w_2048/v1/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/marketing-view-color-front_content-hub-13715770_9a025117311e75395dc0b3fee3df4f32?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_3840/v1/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/nutrition-fact-panel_content-hub-13716520_96cbca112b17c51ee53a6be45cab0dec?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://cdn.allotta.io/image/upload/v1782164725/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/marketing-view-color-front_content-hub-13715770_9a025117311e75395dc0b3fee3df4f32.png  (meta[og:image], meta[twitter:image], json-ld:image, json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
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
  - https://cdn.allotta.io/image/upload/v1782164768/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/nutrition-fact-panel_content-hub-13716520_96cbca112b17c51ee53a6be45cab0dec.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1698431090/Lunchables_daal4d.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707859555/Filter_03_egcldo.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707860355/dxp-images/lunchables/Filter_09_io9etl.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707860085/dxp-images/lunchables/Filter_07_l9rxis.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707859492/dxp-images/lunchables/Filter_02_afdrwl.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707859821/dxp-images/lunchables/Filter_04_cwc5qi.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707859920/Filter_05_xxpmxa.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707860025/dxp-images/lunchables/Filter_06_vxrlrn.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/marketing-view-color-front_content-hub-13715770_9a025117311e75395dc0b3fee3df4f32?_a=BAVMn6ID0  (network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_828/v1/dxp-images/lunchables/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack/marketing-view-color-front_content-hub-13715770_9a025117311e75395dc0b3fee3df4f32?_a=BAVMn6ID0  (network:image)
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
              - link "Pepperoni Pizza with Capri Sun Fruit Punch and Crunch Bar Fun Pack" [ref=e64] [cursor=pointer]:
                - /url: /parents/products/00044700361139-pepperoni-pizza-with-capri-sun-fruit-punch-and-crunch-bar-fun-pack
                - paragraph [ref=e65]: Pepperoni Pizza with Capri Sun Fruit Punch and Crunch Bar Fun Pack
        - generic [ref=e66]:
          - img "Pepperoni Pizza with Capri Sun Fruit Punch and Crunch Bar Fun Pack" [ref=e68]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "LUNCHABLES" [level=2] [ref=e72]
              - heading "Pepperoni Pizza with Capri Sun Fruit Punch and Crunch Bar Fun Pack" [level=1] [ref=e73]
              - generic [ref=e76] [cursor=pointer]:
                - button "average rating value is 4.6 of 5." [ref=e77]:
                  - generic [ref=e78]:
                    - img [ref=e79]
                    - img [ref=e81]
                    - img [ref=e83]
                    - img [ref=e85]
                    - img [ref=e87]
                  - generic [ref=e89]: "4.6"
                - button "Read 188 reviews. This action will scroll down to read all reviews" [ref=e90]:
                  - generic [ref=e92]: (188)
            - generic [ref=e94]:
              - generic [ref=e95]: "Sizes available:"
              - paragraph [ref=e96]: 10.7 oz
            - generic [ref=e98]:
              - generic [ref=e99]: Buy Online
              - generic [ref=e100]:
                - link "Walmart (opens in a new window)" [ref=e101] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzcxMTUzNDMyMSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjExMzkiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiJlMjRiMTFkZi1hNjY1LTQ1NjAtYjIxNy04MDViMGM0ODMxZWMiLCJzaWQiOiIyNDVfV0VCIiwicHJjIjoiMy4xMiIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMzYxMTM5IiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjozLjMzLCJhdmdkaXN0Ijo4LjU3LCJuYnJlcyI6MTEsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDY1X1dFQiwyMTUzXzM1Nzk5NDIxLDg0OV9XRUIsMjA1MV9XRUIsMjU3X1dFQiwyNDVfV0VCLDI1N18yMjcyLDI1N18xMDA5LDI1N18xODc0LDI1N18yOTM4IiwiY2xrdXJsYWZmIjoxLCJjbGt1cmxhZmZfcHJnaWQiOjcwMzg4LCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTI0NV9XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMzYxMTM5XHUwMDI2cHJjPTMuMTJcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTFcdTAwMjZjbGt1cmxhZmZfcHJnaWQ9NzAzODhcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1WQVx1MDAyNnVsb2NfY2l0eT1Bc2hidXJuXHUwMDI2dWxvY196aXBjb2RlPTIwMTQ5XHUwMDI2dWxvY19sYXQ9MzkuMDRcdTAwMjZ1bG9jX2xuZz0tNzcuNDlcdTAwMjZ1cmw9YUhSMGNITTZMeTluYjNSdkxuZGhiRzFoY25RdVkyOXRMMk12TXpreU9EUTBMelUyTlRjd05pODVNemd6UDNabGFEMWhabVltYzI5MWNtTmxhV1E5YVcxd1h6QXdNREF4TVRFeE1qSXlNak16TXpNME5DWnpkV0pKWkRFOU5qaGxOVFU1TnpFMk1HRTFNakpqTnpSallUQmpOamN3Sm5OMVlrbGtNajE3VTFkT0xVeEZRVVJKUkgwbWMzVmlTV1F6UFRBd05EUTNNREF6TmpFeE16a21jM1ZpU1dRMFBYdFRWMDR0UTB4SlJIMG1kVDFvZEhSd2N5VXpZU1V5WmlVeVpuZDNkeTUzWVd4dFlYSjBMbU52YlNVeVptbHdKVEptVEhWdVkyaGhZbXhsY3kxUVpYQndaWEp2Ym1rdFVHbDZlbUV0ZDJsMGFDMURZWEJ5YVMxVGRXNHRSbkoxYVhRdFVIVnVZMmd0WVc1a0xVTnlkVzVqYUMxQ1lYSXRSblZ1TFZCaFkyc3ROQzAzTFc5NkxUWXRabXd0YjNvdFVHRmphMkZuWlNVeVpqRXpPVEE0TkRNd0pUTm1abWxzZEdWeWN5VXpaQ1UxWWlVeU5UZENKVEl5YVc1MFpXNTBKVEl5SlROaEpUSXljbVYwWVdsc1pYSWxNaklsTW1NbE1qSjJZV3gxWlhNbE1qSWxNMkVsTldJbE1qSlhZV3h0WVhKMEpUSXlKVFZrSlRJMU4wUWxOV1ElM2RcdTAwMjZ2PTE3OTc3MTE1MzQzMjBcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdWQyRnNiV0Z5ZEM1amIyMHZhWEF2VEhWdVkyaGhZbXhsY3kxUVpYQndaWEp2Ym1rdFVHbDZlbUV0ZDJsMGFDMURZWEJ5YVMxVGRXNHRSbkoxYVhRdFVIVnVZMmd0WVc1a0xVTnlkVzVqYUMxQ1lYSXRSblZ1TFZCaFkyc3ROQzAzTFc5NkxUWXRabXd0YjNvdFVHRmphMkZuWlM4eE16a3dPRFF6TUQ5bWFXeDBaWEp6UFZzbE4wSWlhVzUwWlc1MElqb2ljbVYwWVdsc1pYSWlMQ0oyWVd4MVpYTWlPbHNpVjJGc2JXRnlkQ0pkSlRkRVhRJTNkJTNkIiwibGVhZGlkIjoiMjM3ZWQ0OWM5YTZmNDdjZjg1MGMxNDg5NDYwODc4MGQiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMzYxMTM5LXBlcHBlcm9uaS1waXp6YS13aXRoLWNhcHJpLXN1bi1mcnVpdC1wdW5jaC1hbmQtY3J1bmNoLWJhci1mdW4tcGFjayIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDM2MTEzOS1wZXBwZXJvbmktcGl6emEtd2l0aC1jYXByaS1zdW4tZnJ1aXQtcHVuY2gtYW5kLWNydW5jaC1iYXItZnVuLXBhY2siLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI2ZTZhZTcwMDE3ODJkYmFhZmU2Y2MiLCJzX2lkIjoiNmIyNmU2YWU3MDAxNzgyZGJhYWZlNmNjIn0=
                  - generic [ref=e103]:
                    - generic [ref=e104]: Walmart
                    - img [ref=e105]
                - link "Amazon (opens in a new window)" [ref=e107] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzcxMTUzNDMyMSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjExMzkiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI2ZDI0NTMzOC1lNjMzLTRlMjEtYmI3NS1jZTljNDI1ZWIzY2IiLCJzaWQiOiIyNjVfV0VCIiwicHJjIjoiMi45OSIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMzYxMTM5IiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjozLjMzLCJhdmdkaXN0Ijo4LjU3LCJuYnJlcyI6MTEsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDY1X1dFQiwyMTUzXzM1Nzk5NDIxLDg0OV9XRUIsMjA1MV9XRUIsMjU3X1dFQiwyNDVfV0VCLDI1N18yMjcyLDI1N18xMDA5LDI1N18xODc0LDI1N18yOTM4IiwiY2xrdXJsYWZmIjoxLCJjbGt1cmxhZmZfcHJnaWQiOjEyMywiY2xrdXJsdCI6MywidXJsIjoiaHR0cHM6Ly93dGItYXBpLWh1Yi5zd2F2ZW4uY29tL3d0Yi92My9vdXRib3VuZF9jbGljaz93dGJpZD02OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzBcdTAwMjZtb2R1bGU9d3RiXHUwMDI2dG91Y2hwb2ludD1BUElcdTAwMjZsYW5nPVx1MDAyNnNpZD0yNjVfV0VCXHUwMDI2YXZwaWQ9MDA0NDcwMDM2MTEzOVx1MDAyNnByYz0yLjk5XHUwMDI2cHJjX2N1cnJlbmN5PVVTRFx1MDAyNmNsa3VybHQ9M1x1MDAyNmNsa3VybGFmZj0xXHUwMDI2Y2xrdXJsYWZmX3ByZ2lkPTEyM1x1MDAyNnVsb2NfY291bnRyeT1VU1x1MDAyNnVsb2NfcmVnaW9uPVZBXHUwMDI2dWxvY19jaXR5PUFzaGJ1cm5cdTAwMjZ1bG9jX3ppcGNvZGU9MjAxNDlcdTAwMjZ1bG9jX2xhdD0zOS4wNFx1MDAyNnVsb2NfbG5nPS03Ny40OVx1MDAyNnVybD1hSFIwY0hNNkx5OTNkM2N1WVcxaGVtOXVMbU52YlM5a2NDOUNNREZKVVZKQlZscE5QM1JoWnowbWRHZzlNV2R3Sm5OdGFXUTlRVlJXVUVSTFNVdFlNRVJGVWclM2QlM2RcdTAwMjZ2PTE3OTc3MTE1MzQzMjBcdTAwMjZzX3VybD17U1dOLVNVUkx9XHUwMDI2cmZyMj17U1dOLVJGUjJ9XHUwMDI2c19yZnI9e1NXTi1TUkZSfVx1MDAyNnJmcj17U1dOLVJGUn1cdTAwMjZ1cmxfdG89YUhSMGNITTZMeTkzZDNjdVlXMWhlbTl1TG1OdmJTOWtjQzlDTURGSlVWSkJWbHBOUDNSb1BURm5jQ1p6Yldsa1BVRlVWbEJFUzBsTFdEQkVSVkklM2QiLCJsZWFkaWQiOiJjYWJmMWM2Nzc3NWI0ZTFlYjdhMTNmZTVhOGEzNzIyNiIsInJmciI6bnVsbCwicmZyMiI6Imh0dHBzOi8vd3d3Lmx1bmNoYWJsZXMuY29tL3BhcmVudHMvcHJvZHVjdHMvMDAwNDQ3MDAzNjExMzktcGVwcGVyb25pLXBpenphLXdpdGgtY2Fwcmktc3VuLWZydWl0LXB1bmNoLWFuZC1jcnVuY2gtYmFyLWZ1bi1wYWNrIiwic191cmwiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMzYxMTM5LXBlcHBlcm9uaS1waXp6YS13aXRoLWNhcHJpLXN1bi1mcnVpdC1wdW5jaC1hbmQtY3J1bmNoLWJhci1mdW4tcGFjayIsIm91dGJvdW5kIjoxLCJ4X3B1cnBvc2UiOm51bGwsImlpZCI6IjZiMjZlNmFlNzAwMTc4MmRiYWFmZTZjYyIsInNfaWQiOiI2YjI2ZTZhZTcwMDE3ODJkYmFhZmU2Y2MifQ==
                  - generic [ref=e109]:
                    - generic [ref=e110]: Amazon
                    - img [ref=e111]
                - link "Kroger (opens in a new window)" [ref=e113] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzcxMTUzNDMyMSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjExMzkiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiIxYTk4ZTViNC0wMGE5LTRhMjUtYTViYi0yMjdhMzFmNDUwYzAiLCJzaWQiOiI4NDlfV0VCIiwicHJjIjoiMy4wMCIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMzYxMTM5IiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjozLjMzLCJhdmdkaXN0Ijo4LjU3LCJuYnJlcyI6MTEsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDY1X1dFQiwyMTUzXzM1Nzk5NDIxLDg0OV9XRUIsMjA1MV9XRUIsMjU3X1dFQiwyNDVfV0VCLDI1N18yMjcyLDI1N18xMDA5LDI1N18xODc0LDI1N18yOTM4IiwiY2xrdXJsYWZmIjoxLCJjbGt1cmxhZmZfcHJnaWQiOjcxNTgxODYxLCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTg0OV9XRUJcdTAwMjZhdnBpZD0wMDQ0NzAwMzYxMTM5XHUwMDI2cHJjPTMuMDBcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTFcdTAwMjZjbGt1cmxhZmZfcHJnaWQ9NzE1ODE4NjFcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1WQVx1MDAyNnVsb2NfY2l0eT1Bc2hidXJuXHUwMDI2dWxvY196aXBjb2RlPTIwMTQ5XHUwMDI2dWxvY19sYXQ9MzkuMDRcdTAwMjZ1bG9jX2xuZz0tNzcuNDlcdTAwMjZ1cmw9YUhSMGNITTZMeTluYnk1emEybHRjbVZ6YjNWeVkyVnpMbU52YlQ5cFpEMDRPREF4TTFneE5UUXdPVGcwSm5oelBURW1kWEpzUFdoMGRIQnpKVE5oSlRKbUpUSm1kM2QzTG10eWIyZGxjaTVqYjIwbE1tWndKVEptYkhWdVkyaGhZbXhsY3kxd2FYcDZZUzEzYVhSb0xYQmxjSEJsY205dWFTMXpibUZqYXkxcmFYUWxNbVl3TURBME5EY3dNRE0yTVRFekpuaGpkWE4wUFh0VFYwNHRRMHhKUkgwJTNkXHUwMDI2dj0xNzk3NzExNTM0MzIwXHUwMDI2c191cmw9e1NXTi1TVVJMfVx1MDAyNnJmcjI9e1NXTi1SRlIyfVx1MDAyNnNfcmZyPXtTV04tU1JGUn1cdTAwMjZyZnI9e1NXTi1SRlJ9XHUwMDI2dXJsX3RvPWFIUjBjSE02THk5M2QzY3VhM0p2WjJWeUxtTnZiUzl3TDJ4MWJtTm9ZV0pzWlhNdGNHbDZlbUV0ZDJsMGFDMXdaWEJ3WlhKdmJta3RjMjVoWTJzdGEybDBMekF3TURRME56QXdNell4TVRNJTNkIiwibGVhZGlkIjoiZDIzNjlkNTFiZTA3NDAxNzgyNzAyMTVhY2MxN2YwZjMiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMzYxMTM5LXBlcHBlcm9uaS1waXp6YS13aXRoLWNhcHJpLXN1bi1mcnVpdC1wdW5jaC1hbmQtY3J1bmNoLWJhci1mdW4tcGFjayIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDM2MTEzOS1wZXBwZXJvbmktcGl6emEtd2l0aC1jYXByaS1zdW4tZnJ1aXQtcHVuY2gtYW5kLWNydW5jaC1iYXItZnVuLXBhY2siLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI2ZTZhZTcwMDE3ODJkYmFhZmU2Y2MiLCJzX2lkIjoiNmIyNmU2YWU3MDAxNzgyZGJhYWZlNmNjIn0=
                  - generic [ref=e115]:
                    - generic [ref=e116]: Kroger
                    - img [ref=e117]
                - link "DoorDash (opens in a new window)" [ref=e119] [cursor=pointer]:
                  - /url: https://wtb-api-hub.swaven.com/wtb/v3/api_click?wtbid=68e5597160a522c74ca0c670&d=eyJ2IjoiMTc5NzcxMTUzNDMyMSIsImFjdGlvbiI6ImJ1eSIsImZtdCI6ImFwaSIsInR5cGUiOiJhcGkiLCJtb2R1bGUiOiJ3dGIiLCJ0b3VjaHBvaW50IjoiQVBJIiwid3RiaWQiOiI2OGU1NTk3MTYwYTUyMmM3NGNhMGM2NzAiLCJvcHNjb2RlIjoiIiwidGVzdCI6MCwiY3QiOiJVUyIsInBpZCI6IjAwNDQ3MDAzNjExMzkiLCJhcHVpZCI6bnVsbCwib3JkaWQiOiI1ODM5OWM3Mi1jMDhhLTRhNDEtYmY3Mi04MzVkNTVjMTJlYjMiLCJzaWQiOiIyMTUzXzM1Nzk5NDIxIiwicHJjIjoiNC41OSIsInByY19jdXJyZW5jeSI6IlVTRCIsImRpc3QiOiIwLjAwIiwiZGx2IjoiSEQiLCJxdCI6MSwiaXNfYnVuZGxlIjpudWxsLCJhdnBpZHMiOm51bGwsImF2X2FwdWlkcyI6bnVsbCwiYXZwaWQiOiIwMDQ0NzAwMzYxMTM5IiwiYXZfYXB1aWQiOm51bGwsImF2Z3BjIjozLjMzLCJhdmdkaXN0Ijo4LjU3LCJuYnJlcyI6MTEsIm5icmVmcmV0IjpudWxsLCJzaWRzIjoiMjY1X1dFQiwyMDY1X1dFQiwyMTUzXzM1Nzk5NDIxLDg0OV9XRUIsMjA1MV9XRUIsMjU3X1dFQiwyNDVfV0VCLDI1N18yMjcyLDI1N18xMDA5LDI1N18xODc0LDI1N18yOTM4IiwiY2xrdXJsYWZmIjoxLCJjbGt1cmxhZmZfcHJnaWQiOjcxNTcyNTUzLCJjbGt1cmx0IjozLCJ1cmwiOiJodHRwczovL3d0Yi1hcGktaHViLnN3YXZlbi5jb20vd3RiL3YzL291dGJvdW5kX2NsaWNrP3d0YmlkPTY4ZTU1OTcxNjBhNTIyYzc0Y2EwYzY3MFx1MDAyNm1vZHVsZT13dGJcdTAwMjZ0b3VjaHBvaW50PUFQSVx1MDAyNmxhbmc9XHUwMDI2c2lkPTIxNTNfMzU3OTk0MjFcdTAwMjZhdnBpZD0wMDQ0NzAwMzYxMTM5XHUwMDI2cHJjPTQuNTlcdTAwMjZwcmNfY3VycmVuY3k9VVNEXHUwMDI2Y2xrdXJsdD0zXHUwMDI2Y2xrdXJsYWZmPTFcdTAwMjZjbGt1cmxhZmZfcHJnaWQ9NzE1NzI1NTNcdTAwMjZ1bG9jX2NvdW50cnk9VVNcdTAwMjZ1bG9jX3JlZ2lvbj1WQVx1MDAyNnVsb2NfY2l0eT1Bc2hidXJuXHUwMDI2dWxvY196aXBjb2RlPTIwMTQ5XHUwMDI2dWxvY19sYXQ9MzkuMDRcdTAwMjZ1bG9jX2xuZz0tNzcuNDlcdTAwMjZ1cmw9YUhSMGNITTZMeTkzZDNjdVpHOXZjbVJoYzJndVkyOXRMM0J5YjJSMVkzUXZNREF3TkRRM01EQXpOakV4TXo5dGJXTnNhV1E5ZTFOWFRpMURURWxFZlh3Mk9HVTFOVGszTVRZd1lUVXlNbU0zTkdOaE1HTTJOekFtWW5WemFXNWxjM05mYVdROU1UTXdNelUwTVRRbWJYTmZhV1E5TURBd05EUTNNREF6TmpFeE15WjFkRzFmYzI5MWNtTmxQVWR2YjJkc1pTWjFkRzFmYldWa2FYVnRQVkJNUVNaMWRHMWZZMkZ0Y0dGcFoyNDliM0puWVc1cFkxOXdjbTlrZFdOMFgyeHBjM1JwYm1jbVpHUmZjMmxqUFhWeWNHTmZaRE00TXpVeE9ERXRaREV5WmkwMFpqRTVMVGs1T0dZdE5ESmtOVFZrT1dJMk5XSXpKblYwYlY5emIzVnlZMlU5VFdsclRXRnJKblYwYlY5dFpXUnBkVzA5VFdsclRXRnJKblYwYlY5allXMXdZV2xuYmoxRFdGOVZVMTlRUVY5SlMxOUpTMTlPVmxSZlExVlRXRmhZWDE5RFVsTlRRMVJmSzAxcGEwMWhhMTlHWldWa1x1MDAyNnY9MTc5NzcxMTUzNDMyMFx1MDAyNnNfdXJsPXtTV04tU1VSTH1cdTAwMjZyZnIyPXtTV04tUkZSMn1cdTAwMjZzX3Jmcj17U1dOLVNSRlJ9XHUwMDI2cmZyPXtTV04tUkZSfVx1MDAyNnVybF90bz1hSFIwY0hNNkx5OTNkM2N1Wkc5dmNtUmhjMmd1WTI5dEwzQnliMlIxWTNRdk1EQXdORFEzTURBek5qRXhNejlpZFhOcGJtVnpjMTlwWkQweE16QXpOVFF4TkNadGMxOXBaRDB3TURBME5EY3dNRE0yTVRFekpuVjBiVjl6YjNWeVkyVTlSMjl2WjJ4bEpuVjBiVjl0WldScGRXMDlVRXhCSm5WMGJWOWpZVzF3WVdsbmJqMXZjbWRoYm1salgzQnliMlIxWTNSZmJHbHpkR2x1Wnlaa1pGOXphV005ZFhKd1kxOWtNemd6TlRFNE1TMWtNVEptTFRSbU1Ua3RPVGs0WmkwME1tUTFOV1E1WWpZMVlqTW1kWFJ0WDNOdmRYSmpaVDFOYVd0TllXc21kWFJ0WDIxbFpHbDFiVDFOYVd0TllXc21kWFJ0WDJOaGJYQmhhV2R1UFVOWVgxVlRYMUJCWDBsTFgwbExYMDVXVkY5RFZWTllXRmhmWDBOU1UxTkRWRjhyVFdsclRXRnJYMFpsWldRJTNkIiwibGVhZGlkIjoiM2Q0MmViZmY1OTIwNGNlYThjMDk3YzRiZDM5MGRjOGMiLCJyZnIiOm51bGwsInJmcjIiOiJodHRwczovL3d3dy5sdW5jaGFibGVzLmNvbS9wYXJlbnRzL3Byb2R1Y3RzLzAwMDQ0NzAwMzYxMTM5LXBlcHBlcm9uaS1waXp6YS13aXRoLWNhcHJpLXN1bi1mcnVpdC1wdW5jaC1hbmQtY3J1bmNoLWJhci1mdW4tcGFjayIsInNfdXJsIjoiaHR0cHM6Ly93d3cubHVuY2hhYmxlcy5jb20vcGFyZW50cy9wcm9kdWN0cy8wMDA0NDcwMDM2MTEzOS1wZXBwZXJvbmktcGl6emEtd2l0aC1jYXByaS1zdW4tZnJ1aXQtcHVuY2gtYW5kLWNydW5jaC1iYXItZnVuLXBhY2siLCJvdXRib3VuZCI6MSwieF9wdXJwb3NlIjpudWxsLCJpaWQiOiI2YjI2ZTZhZTcwMDE3ODJkYmFhZmU2Y2MiLCJzX2lkIjoiNmIyNmU2YWU3MDAxNzgyZGJhYWZlNmNjIn0=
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
                      - button "139 reviews with 5 stars." [ref=e204] [cursor=pointer]:
                        - paragraph [ref=e205]:
                          - text: 5 stars
                          - generic [ref=e206]: stars
                        - generic [ref=e209]:
                          - text: "139"
                          - generic [ref=e210]: 139 reviews with 5 stars.
                      - button "29 reviews with 4 stars." [ref=e211] [cursor=pointer]:
                        - paragraph [ref=e212]:
                          - text: 4 stars
                          - generic [ref=e213]: stars
                        - generic [ref=e216]:
                          - text: "29"
                          - generic [ref=e217]: 29 reviews with 4 stars.
                      - button "15 reviews with 3 stars." [ref=e218] [cursor=pointer]:
                        - paragraph [ref=e219]:
                          - text: 3 stars
                          - generic [ref=e220]: stars
                        - generic [ref=e223]:
                          - text: "15"
                          - generic [ref=e224]: 15 reviews with 3 stars.
                      - button "1 review with 2 stars." [ref=e225] [cursor=pointer]:
                        - paragraph [ref=e226]:
                          - text: 2 stars
                          - generic [ref=e227]: stars
                        - generic [ref=e230]:
                          - text: "1"
                          - generic [ref=e231]: 1 review with 2 stars.
                      - button "4 reviews with 1 star." [ref=e232] [cursor=pointer]:
                        - paragraph [ref=e233]:
                          - text: 1 star
                          - generic [ref=e234]: stars
                        - generic [ref=e237]:
                          - text: "4"
                          - generic [ref=e238]: 4 reviews with 1 star.
                - region "Overall Rating" [ref=e240]:
                  - heading "Overall Rating" [level=3] [ref=e241]
                  - generic [ref=e243]:
                    - generic [ref=e244]: "4.6"
                    - button "4.6 out of 5 stars. Read 188 reviews for Lunchables Pepperoni Pizza with Capri Sun Fruit Punch and Crunch Bar Fun Pack, 4.7 oz & 6 fl oz Package. This action will navigate to reviews." [ref=e245] [cursor=pointer]:
                      - generic [ref=e246]:
                        - generic [ref=e247]:
                          - img [ref=e248]
                          - img [ref=e250]
                          - img [ref=e252]
                          - img [ref=e254]
                          - img [ref=e256]
                        - text: 188 Reviews
            - generic [ref=e259]:
              - heading "Filter Reviews" [level=3] [ref=e260]
              - combobox "Menu, Filter by Filter by Ratings" [ref=e263] [cursor=pointer]:
                - text: Filter by Ratings
                - img [ref=e265]
            - generic [ref=e270]:
              - status [ref=e271]
              - status [ref=e272]: 1 to 5 of 188 Reviews .
              - generic [ref=e273]:
                - generic [ref=e274]: 1 – 5 of 188 Reviews
                - generic [ref=e279]:
                  - generic [ref=e281]: Sort by
                  - combobox "Menu, Sort by Most Recent." [ref=e282] [cursor=pointer]:
                    - generic [ref=e284]: Most Recent
                  - img [ref=e286]
            - region "Reviews" [ref=e291]:
              - region "Taste good and convenient. 1 out of 5 Reviews, Ratings 4 out of 5." [ref=e292]:
                - generic [ref=e297]:
                  - generic [ref=e298]:
                    - img "4 out of 5 stars." [ref=e299]:
                      - generic [ref=e300]:
                        - img [ref=e301]
                        - img [ref=e303]
                        - img [ref=e305]
                        - img [ref=e307]
                        - img [ref=e309]
                      - generic [ref=e311]: 4 out of 5 stars.
                    - generic [ref=e312]:
                      - heading "Taste good and convenient" [level=3] [ref=e313]
                      - generic [ref=e315]:
                        - generic [ref=e317]:
                          - button "See CherylB profile." [disabled]: CherylB
                        - generic [ref=e319]: a day ago
                  - generic [ref=e322]: My kids love these Lunchable pepperoni pizzas. They are a quick lunch/snack on the go. It is great to bring to work. When their dinner will be delayed, it holds them over nicely.
              - region "Best thing. 2 out of 5 Reviews, Ratings 5 out of 5." [ref=e323]:
                - generic [ref=e328]:
                  - generic [ref=e329]:
                    - img "5 out of 5 stars." [ref=e330]:
                      - generic [ref=e331]:
                        - img [ref=e332]
                        - img [ref=e334]
                        - img [ref=e336]
                        - img [ref=e338]
                        - img [ref=e340]
                      - generic [ref=e342]: 5 out of 5 stars.
                    - generic [ref=e343]:
                      - heading "Best thing" [level=3] [ref=e344]
                      - generic [ref=e346]:
                        - generic [ref=e348]:
                          - button "See BrookeS profile." [disabled]: BrookeS
                        - generic [ref=e350]: a month ago
                  - generic [ref=e352]:
                    - generic [ref=e353]: One of my favorites lunchables ever. I wish they would add more into though like 5 little pizzas instead of 3. The appearance at least is something good. Easy lunch or even a midnight snack. Love the ingredients. And it’s simple.
                    - paragraph [ref=e356]:
                      - text: Originally posted on
                      - link "Lunchables Pizza with Pepperoni and Mozzarella Kit with Nestle Crunch Bar and Capri Sun Fruit Punch Fun Pack, 10.7 oz Box" [ref=e357] [cursor=pointer]:
                        - /url: https://www.kraftrecipes.com/00044700096086
              - region "Easy for the kids to make at home. 3 out of 5 Reviews, Ratings 5 out of 5." [ref=e358]:
                - generic [ref=e363]:
                  - generic [ref=e364]:
                    - img "5 out of 5 stars." [ref=e365]:
                      - generic [ref=e366]:
                        - img [ref=e367]
                        - img [ref=e369]
                        - img [ref=e371]
                        - img [ref=e373]
                        - img [ref=e375]
                      - generic [ref=e377]: 5 out of 5 stars.
                    - generic [ref=e378]:
                      - heading "Easy for the kids to make at home" [level=3] [ref=e379]
                      - generic [ref=e381]:
                        - generic [ref=e383]:
                          - button "See LupitaC profile." [disabled]: LupitaC
                        - generic [ref=e385]: 4 months ago
                  - generic [ref=e387]:
                    - generic [ref=e388]: As a busy working Mom anytime that I’m able to put something in the fridge for the kids to do and make themselves lunch or dinner during the summer break is always amazing. My boys are middle school in high school so I feel like these are perfect lunch bowls for them to make it and my three-year-old favorite thing to say Pizza Pizza. Packing and unpacking was super easy. The kids didn’t make a lot of mess so that was a plus they were able to pick up after themselves ￼￼
                    - paragraph [ref=e391]:
                      - text: Originally posted on
                      - link "Lunchables Pizza with Pepperoni and Mozzarella Kit with Nestle Crunch Bar and Capri Sun Fruit Punch Fun Pack, 10.7 oz Box" [ref=e392] [cursor=pointer]:
                        - /url: https://www.kraftrecipes.com/00044700096086
              - region "Fun and easy!. 4 out of 5 Reviews, Ratings 5 out of 5." [ref=e393]:
                - generic [ref=e398]:
                  - generic [ref=e399]:
                    - img "5 out of 5 stars." [ref=e400]:
                      - generic [ref=e401]:
                        - img [ref=e402]
                        - img [ref=e404]
                        - img [ref=e406]
                        - img [ref=e408]
                        - img [ref=e410]
                      - generic [ref=e412]: 5 out of 5 stars.
                    - generic [ref=e413]:
                      - heading "Fun and easy!" [level=3] [ref=e414]
                      - generic [ref=e416]:
                        - generic [ref=e418]:
                          - button "See ErikaB profile." [disabled]: ErikaB
                        - generic [ref=e420]: 4 months ago
                  - generic [ref=e422]:
                    - generic [ref=e423]: My kids love these! And so do I... This is so easy for lunch or a snack. Pop one in their lunchbox or for an after school snack. It has everything they need to make their own mini pizza. Win - win
                    - paragraph [ref=e426]:
                      - text: Originally posted on
                      - link "Lunchables Pizza with Pepperoni and Mozzarella Kit with Nestle Crunch Bar and Capri Sun Fruit Punch Fun Pack, 10.7 oz Box" [ref=e427] [cursor=pointer]:
                        - /url: https://www.kraftrecipes.com/00044700096086
              - region "Yum. 5 out of 5 Reviews, Ratings 5 out of 5." [ref=e428]:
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
                      - heading "Yum" [level=3] [ref=e449]
                      - generic [ref=e451]:
                        - generic [ref=e453]:
                          - button "See LeanneS profile." [disabled]: LeanneS
                        - generic [ref=e455]: 5 months ago
                  - generic [ref=e457]:
                    - generic [ref=e458]: Who doesn’t love a lunchable for that quick, easy, and affordable lunch or snack on the road? Pepperoni pizza lunchables are the absolute best! 3 little perfect pizzas lol
                    - paragraph [ref=e461]:
                      - text: Originally posted on
                      - link "Lunchables Pizza with Pepperoni and Mozzarella Kit with Nestle Crunch Bar and Capri Sun Fruit Punch Fun Pack, 10.7 oz Box" [ref=e462] [cursor=pointer]:
                        - /url: https://www.kraftrecipes.com/00044700096086
            - generic [ref=e463]:
              - status [ref=e464]
              - status [ref=e465]
              - generic [ref=e466]:
                - generic [ref=e467]: 1 – 5 of 188 Reviews
                - button "Previous Reviews" [disabled] [ref=e468]:
                  - generic [ref=e469]: Previous Reviews
                  - img [ref=e471]
                - button "Next Reviews" [ref=e477] [cursor=pointer]:
                  - generic [ref=e478]: Next Reviews
                  - img [ref=e480]
        - paragraph [ref=e486]:
          - time [ref=e487]: Updated November 01, 2026
    - contentinfo [ref=e488]:
      - generic [ref=e489]:
        - generic [ref=e490]:
          - generic [ref=e491]:
            - heading "Lunchables" [level=2] [ref=e492]
            - list [ref=e493]:
              - listitem [ref=e494]:
                - link "Home" [ref=e496] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e497]: Home
              - listitem [ref=e498]:
                - link "Kids Site" [ref=e500] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e501]: Kids Site
              - listitem [ref=e502]:
                - link "Parents Site" [ref=e504] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e505]: Parents Site
              - listitem [ref=e506]:
                - link "Contact Us (opens in a new window)" [ref=e508] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e509]: Contact Us
                  - img [ref=e510]
              - listitem [ref=e512]:
                - link "FAQ" [ref=e514] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e515]: FAQ
              - listitem [ref=e516]:
                - link "Product Locator (opens in a new window)" [ref=e518] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e519]: Product Locator
                  - img [ref=e520]
              - listitem [ref=e522]:
                - link "Join TasteVIP (opens in a new window)" [ref=e524] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e525]: Join TasteVIP
                  - img [ref=e526]
          - generic [ref=e528]:
            - heading "Our Products" [level=2] [ref=e529]
            - list [ref=e530]:
              - listitem [ref=e531]:
                - link "Products Hub" [ref=e533] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e534]: Products Hub
              - listitem [ref=e535]:
                - link "Dunkables" [ref=e537] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e538]: Dunkables
              - listitem [ref=e539]:
                - link "Grilled Cheesies" [ref=e541] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e542]: Grilled Cheesies
          - generic [ref=e543]:
            - heading "Our Company" [level=2] [ref=e544]
            - list [ref=e545]:
              - listitem [ref=e546]:
                - link "Corporate (opens in a new window)" [ref=e548] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e549]: Corporate
                  - img [ref=e550]
        - generic [ref=e553]:
          - heading "Follow Us" [level=2] [ref=e555]
          - list [ref=e556]:
            - listitem [ref=e557]:
              - link "TikTok (opens in a new window)" [ref=e558] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e559]
            - listitem [ref=e561]:
              - link "Instagram (opens in a new window)" [ref=e562] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e563]
            - listitem [ref=e567]:
              - link "Youtube (opens in a new window)" [ref=e568] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e569]
      - separator [ref=e572]
      - generic [ref=e573]:
        - paragraph [ref=e574]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e575]:
          - link "Terms and Conditions (opens in a new window)" [ref=e577] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e578]: Terms and Conditions
            - img [ref=e579]
          - link "Privacy Notice (opens in a new window)" [ref=e583] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e584]: Privacy Notice
            - img [ref=e585]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e589] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e590]: Do Not Sell or Share my Personal Information
            - img [ref=e591]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e595] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e596]: Limit the Use of My Sensitive Personal Information
            - img [ref=e597]
  - alert [ref=e599]
  - generic [ref=e600] [cursor=pointer]:
    - button "Cookies Settings" [ref=e602]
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