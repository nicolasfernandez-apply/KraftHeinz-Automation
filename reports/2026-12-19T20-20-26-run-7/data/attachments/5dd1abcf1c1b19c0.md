# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/grilled-cheesies
- Location: tests/audits/asset-origin-audit.spec.ts:123:9

# Error details

```
Error: [ASSET ORIGIN] 75 asset(s) served from forbidden host(s) [*.cloudinary.com, *.allotta.io]:
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707769520/dxp-images/brands/Lunchables/Lunchables-Navbar/Lunchables_logo_1_tntdzk.png  (img[src], img[currentSrc], meta[og:image], meta[twitter:image], json-ld:image, json-ld:logo, json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_3840/v1/lunchables-product-1_1_aj4pqf?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/lunchables-product-1_1_aj4pqf?_a=BAVMn6ID0  (img[currentSrc], img[srcset], network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_640/v1/lunchables-product-1_1_aj4pqf?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_750/v1/lunchables-product-1_1_aj4pqf?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_828/v1/lunchables-product-1_1_aj4pqf?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1080/v1/lunchables-product-1_1_aj4pqf?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1200/v1/lunchables-product-1_1_aj4pqf?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_2048/v1/lunchables-product-1_1_aj4pqf?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_3840/v1/lunchables-product-2_1_oxhbp8?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/lunchables-product-2_1_oxhbp8?_a=BAVMn6ID0  (img[currentSrc], img[srcset], network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_640/v1/lunchables-product-2_1_oxhbp8?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_750/v1/lunchables-product-2_1_oxhbp8?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_828/v1/lunchables-product-2_1_oxhbp8?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1080/v1/lunchables-product-2_1_oxhbp8?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1200/v1/lunchables-product-2_1_oxhbp8?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_2048/v1/lunchables-product-2_1_oxhbp8?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_3840/v1/lunchables-product-3_1_nj1faj?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/lunchables-product-3_1_nj1faj?_a=BAVMn6ID0  (img[currentSrc], img[srcset], network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_640/v1/lunchables-product-3_1_nj1faj?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_750/v1/lunchables-product-3_1_nj1faj?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_828/v1/lunchables-product-3_1_nj1faj?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1080/v1/lunchables-product-3_1_nj1faj?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1200/v1/lunchables-product-3_1_nj1faj?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_2048/v1/lunchables-product-3_1_nj1faj?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_3840/v1/lunchables-product-4_1_t6tox9?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/lunchables-product-4_1_t6tox9?_a=BAVMn6ID0  (img[currentSrc], img[srcset], network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_640/v1/lunchables-product-4_1_t6tox9?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_750/v1/lunchables-product-4_1_t6tox9?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_828/v1/lunchables-product-4_1_t6tox9?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1080/v1/lunchables-product-4_1_t6tox9?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1200/v1/lunchables-product-4_1_t6tox9?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_2048/v1/lunchables-product-4_1_t6tox9?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_3840/v1/lunchables-product-5_1_b0uxc5?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/lunchables-product-5_1_b0uxc5?_a=BAVMn6ID0  (img[currentSrc], img[srcset], network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_640/v1/lunchables-product-5_1_b0uxc5?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_750/v1/lunchables-product-5_1_b0uxc5?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_828/v1/lunchables-product-5_1_b0uxc5?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1080/v1/lunchables-product-5_1_b0uxc5?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1200/v1/lunchables-product-5_1_b0uxc5?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_2048/v1/lunchables-product-5_1_b0uxc5?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/f_auto/q_auto/dxp-images/lunchables/line-2_720_bucnts.png  (css[background-image], network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/f_auto/q_auto/dxp-images/lunchables/line-1_720_pcf3qv.png  (css[background-image], network:image)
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
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1708023712/dxp-images/brands/Lunchables/Grilled-Cheeses/Creative_divider_desktop_11_k0ehgy.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1708459180/dxp-images/brands/Lunchables/Grilled-Cheeses/Creative_divider_mobile_18_eqgwgv.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1708702416/dxp-images/lunchables/line-2_720_bucnts.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1708702420/dxp-images/lunchables/line-1_720_pcf3qv.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1708023719/dxp-images/brands/Lunchables/Grilled-Cheeses/Creative_divider_desktop_12_oup4ns.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1708459246/dxp-images/brands/Lunchables/Grilled-Cheeses/Creative_divider_mobile..png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1770401821/lunchables-product-1_1_aj4pqf.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, json#__NEXT_DATA__:original_transformed_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1770401822/lunchables-product-2_1_oxhbp8.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, json#__NEXT_DATA__:original_transformed_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1770401829/lunchables-product-3_1_nj1faj.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, json#__NEXT_DATA__:original_transformed_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1770401836/lunchables-product-4_1_t6tox9.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, json#__NEXT_DATA__:original_transformed_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1770402084/lunchables-product-5_1_b0uxc5.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, json#__NEXT_DATA__:original_transformed_url)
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
      - heading "Grilled Cheesies, Easy Microwave Snack" [level=1] [ref=e55]
      - generic [ref=e56]:
        - generic [ref=e58]:
          - generic [ref=e59]:
            - generic [ref=e60]: LUNCHABLES
            - generic [ref=e61]:
              - heading "CRISPY GRILLED CHEESIES" [level=2] [ref=e62]
              - paragraph [ref=e64]: Enjoy a quick and easy crispy grilled cheese sandwich any time the craving hits with NEW Lunchables Crispy Grilled Cheesies.
          - link "SHOP CHEESIES" [ref=e68] [cursor=pointer]:
            - /url: /parents/products/00044700103586-crispy-grilled-cheesies-original-american-cheese-sandwich
            - generic [ref=e71]: SHOP CHEESIES
        - img "Melted cheese stretches between two halves of a golden grilled cheese sandwich" [ref=e73]
      - generic [ref=e80]:
        - heading "CRISPY, FROM THE MICROWAVE" [level=2] [ref=e81]
        - generic [ref=e82]: Crispy Grilled Cheesies are available in two deliciously cheesy flavors – Original and Pepperoni. Find them now in the freezer aisle!
      - list [ref=e85]:
        - listitem [ref=e86]:
          - generic [ref=e87]:
            - img [ref=e91]
            - generic [ref=e93]:
              - generic [ref=e94]: Crispy Grilled Cheesies
              - paragraph [ref=e95]: Original
        - listitem [ref=e96]:
          - generic [ref=e97]:
            - img [ref=e101]
            - generic [ref=e103]:
              - generic [ref=e104]: Crispy Grilled Cheesies
              - paragraph [ref=e105]: Pepperoni Pizza
      - generic [ref=e110]:
        - heading "MICROWAVE MAGIC" [level=2] [ref=e111]
        - generic [ref=e112]: It’s toasty, it’s cheesy, it’s…ready in 60 seconds? New Lunchables Grilled Cheesies, crispy from the microwave.
      - region "THE LUNCHABLES PROMISE 100% FRESHNESS GUARANTEED" [ref=e113]:
        - generic [ref=e114]:
          - generic [ref=e115]:
            - heading "THE LUNCHABLES PROMISE 100% FRESHNESS GUARANTEED" [level=2] [ref=e117]
            - group "Carousel navigation" [ref=e118]:
              - button "Previous slide" [disabled]:
                - img "Previous slide"
              - button "Next slide" [ref=e119] [cursor=pointer]:
                - img "Next slide" [ref=e120]
          - generic [ref=e124]:
            - group "1 / 5" [ref=e125]:
              - link "Pizza & Treatza Meal Kit with Capri Sun Roarin' Waters Tropical Tide Drink" [ref=e126] [cursor=pointer]:
                - /url: /parents/products/00044700095584-pizza-treatza-meal-kit-with-capri-sun-roarin-waters-tropical-tide-drink
                - generic [ref=e128]:
                  - figure [ref=e129]:
                    - img "Pizza kit with Capri Sun Roarin' Waters and candy toppings in purple packaging." [ref=e131]
                    - img [ref=e134]
                  - paragraph [ref=e140]: Pizza & Treatza Meal Kit with Capri Sun Roarin' Waters Tropical Tide Drink
            - group "2 / 5" [ref=e141]:
              - link "Ham & Cheddar Cheese with Crackers Snack Kit" [ref=e142] [cursor=pointer]:
                - /url: /parents/products/00044700101568-ham-cheddar-cheese-with-crackers-snack-kit
                - generic [ref=e144]:
                  - figure [ref=e145]:
                    - img "Ham and cheddar cracker stackers snack kit in a tall, vertical brown package." [ref=e147]
                    - img [ref=e150]
                  - paragraph [ref=e156]: Ham & Cheddar Cheese with Crackers Snack Kit
            - group "3 / 5" [ref=e157]:
              - link "Turkey & American Cheese Cracker Snack Kit with Chocolate Sandwich Cookies" [ref=e158] [cursor=pointer]:
                - /url: /parents/products/00044700103203-turkey-american-cheese-cracker-snack-kit-with-chocolate-sandwich-cookies
                - generic [ref=e160]:
                  - figure [ref=e161]:
                    - img "Turkey and cheese cracker stackers with a chocolate sandwich cookie in blue packaging." [ref=e163]
                    - img [ref=e166]
                  - paragraph [ref=e172]: Turkey & American Cheese Cracker Snack Kit with Chocolate Sandwich Cookies
            - group "4 / 5" [ref=e173]:
              - link "Crispy Grilled Cheesies, Original American Cheese Sandwich" [ref=e174] [cursor=pointer]:
                - /url: /parents/products/00044700103586-crispy-grilled-cheesies-original-american-cheese-sandwich
                - generic [ref=e176]:
                  - figure [ref=e177]:
                    - img "Two grilled cheese sandwiches in a yellow \"Crispy in 60 seconds\" original box." [ref=e179]
                    - img [ref=e182]
                  - paragraph [ref=e188]: Crispy Grilled Cheesies, Original American Cheese Sandwich
            - group "5 / 5" [ref=e189]:
              - link "Crispy Grilled Cheesies, Pepperoni Pizza Sandwich" [ref=e190] [cursor=pointer]:
                - /url: /parents/products/00044700103609-crispy-grilled-cheesies-pepperoni-pizza-sandwich
                - generic [ref=e192]:
                  - figure [ref=e193]:
                    - img "Crispy Grilled Cheesies box featuring two pepperoni pizza sandwiches in a yellow package." [ref=e195]
                    - img [ref=e198]
                  - paragraph [ref=e204]: Crispy Grilled Cheesies, Pepperoni Pizza Sandwich
          - link "SHOP ALL" [ref=e206] [cursor=pointer]:
            - /url: /parents/products
            - generic [ref=e209]: SHOP ALL
    - contentinfo [ref=e210]:
      - generic [ref=e211]:
        - generic [ref=e212]:
          - generic [ref=e213]:
            - heading "Lunchables" [level=2] [ref=e214]
            - list [ref=e215]:
              - listitem [ref=e216]:
                - link "Home" [ref=e218] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e219]: Home
              - listitem [ref=e220]:
                - link "Kids Site" [ref=e222] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e223]: Kids Site
              - listitem [ref=e224]:
                - link "Parents Site" [ref=e226] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e227]: Parents Site
              - listitem [ref=e228]:
                - link "Contact Us (opens in a new window)" [ref=e230] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e231]: Contact Us
                  - img [ref=e232]
              - listitem [ref=e234]:
                - link "FAQ" [ref=e236] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e237]: FAQ
              - listitem [ref=e238]:
                - link "Product Locator (opens in a new window)" [ref=e240] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e241]: Product Locator
                  - img [ref=e242]
              - listitem [ref=e244]:
                - link "Join TasteVIP (opens in a new window)" [ref=e246] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e247]: Join TasteVIP
                  - img [ref=e248]
          - generic [ref=e250]:
            - heading "Our Products" [level=2] [ref=e251]
            - list [ref=e252]:
              - listitem [ref=e253]:
                - link "Products Hub" [ref=e255] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e256]: Products Hub
              - listitem [ref=e257]:
                - link "Dunkables" [ref=e259] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e260]: Dunkables
              - listitem [ref=e261]:
                - link "Grilled Cheesies" [ref=e263] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e264]: Grilled Cheesies
          - generic [ref=e265]:
            - heading "Our Company" [level=2] [ref=e266]
            - list [ref=e267]:
              - listitem [ref=e268]:
                - link "Corporate (opens in a new window)" [ref=e270] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e271]: Corporate
                  - img [ref=e272]
        - generic [ref=e275]:
          - heading "Follow Us" [level=2] [ref=e277]
          - list [ref=e278]:
            - listitem [ref=e279]:
              - link "TikTok (opens in a new window)" [ref=e280] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e281]
            - listitem [ref=e283]:
              - link "Instagram (opens in a new window)" [ref=e284] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e285]
            - listitem [ref=e289]:
              - link "Youtube (opens in a new window)" [ref=e290] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e291]
      - separator [ref=e294]
      - generic [ref=e295]:
        - paragraph [ref=e296]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e297]:
          - link "Terms and Conditions (opens in a new window)" [ref=e299] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e300]: Terms and Conditions
            - img [ref=e301]
          - link "Privacy Notice (opens in a new window)" [ref=e305] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e306]: Privacy Notice
            - img [ref=e307]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e311] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e312]: Do Not Sell or Share my Personal Information
            - img [ref=e313]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e317] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e318]: Limit the Use of My Sensitive Personal Information
            - img [ref=e319]
  - alert [ref=e321]
  - generic [ref=e322] [cursor=pointer]:
    - button "Cookies Settings" [ref=e324]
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
      |               ^ Error: [ASSET ORIGIN] 75 asset(s) served from forbidden host(s) [*.cloudinary.com, *.allotta.io]:
  162 |           `[ASSET ORIGIN] ${result.failedAssets.length} asset(s) served from forbidden host(s) [${config.forbiddenHosts.join(', ')}]:\n` +
  163 |             result.failedAssets.map((a) => `  - ${a.url}  (${a.sources.join(', ')})`).join('\n'),
  164 |         );
  165 |       }
  166 |     });
  167 |   }
  168 | });
  169 | 
```