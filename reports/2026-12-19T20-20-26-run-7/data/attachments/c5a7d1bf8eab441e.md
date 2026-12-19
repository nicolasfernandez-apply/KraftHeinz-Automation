# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/audits/asset-origin-audit.spec.ts >> Asset origin >> https://www.lunchables.com/parents/builds/ufo
- Location: tests/audits/asset-origin-audit.spec.ts:123:9

# Error details

```
Error: [ASSET ORIGIN] 69 asset(s) served from forbidden host(s) [*.cloudinary.com, *.allotta.io]:
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707769520/dxp-images/brands/Lunchables/Lunchables-Navbar/Lunchables_logo_1_tntdzk.png  (img[src], img[currentSrc], json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_3840/v1/dxp-images/lunchables/or_creative-content-panel_tvbezy?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/dxp-images/lunchables/or_creative-content-panel_tvbezy?_a=BAVMn6ID0  (img[currentSrc], img[srcset], network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_640/v1/dxp-images/lunchables/or_creative-content-panel_tvbezy?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_750/v1/dxp-images/lunchables/or_creative-content-panel_tvbezy?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_828/v1/dxp-images/lunchables/or_creative-content-panel_tvbezy?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1080/v1/dxp-images/lunchables/or_creative-content-panel_tvbezy?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1200/v1/dxp-images/lunchables/or_creative-content-panel_tvbezy?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_2048/v1/dxp-images/lunchables/or_creative-content-panel_tvbezy?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_3840/v1/dxp-images/brands/Lunchables/UFO-Build/Content_Panel_desktop_and_mobile-blueprint?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1080/v1/dxp-images/brands/Lunchables/UFO-Build/Content_Panel_desktop_and_mobile-blueprint?_a=BAVMn6ID0  (img[currentSrc], img[srcset], network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_640/v1/dxp-images/brands/Lunchables/UFO-Build/Content_Panel_desktop_and_mobile-blueprint?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_750/v1/dxp-images/brands/Lunchables/UFO-Build/Content_Panel_desktop_and_mobile-blueprint?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_828/v1/dxp-images/brands/Lunchables/UFO-Build/Content_Panel_desktop_and_mobile-blueprint?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1200/v1/dxp-images/brands/Lunchables/UFO-Build/Content_Panel_desktop_and_mobile-blueprint?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/dxp-images/brands/Lunchables/UFO-Build/Content_Panel_desktop_and_mobile-blueprint?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_2048/v1/dxp-images/brands/Lunchables/UFO-Build/Content_Panel_desktop_and_mobile-blueprint?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_3840/v1/dxp-images/lunchables/or_creative-content-panel_tpqcqd?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/dxp-images/lunchables/or_creative-content-panel_tpqcqd?_a=BAVMn6ID0  (img[currentSrc], img[srcset], network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_640/v1/dxp-images/lunchables/or_creative-content-panel_tpqcqd?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_750/v1/dxp-images/lunchables/or_creative-content-panel_tpqcqd?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_828/v1/dxp-images/lunchables/or_creative-content-panel_tpqcqd?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1080/v1/dxp-images/lunchables/or_creative-content-panel_tpqcqd?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1200/v1/dxp-images/lunchables/or_creative-content-panel_tpqcqd?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_2048/v1/dxp-images/lunchables/or_creative-content-panel_tpqcqd?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_3840/v1/dxp-images/brands/Lunchables/UFO-Build/creative-divider-desktop_6_hwx26b?_a=BAVMn6ID0  (img[src], img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/dxp-images/brands/Lunchables/UFO-Build/creative-divider-desktop_6_hwx26b?_a=BAVMn6ID0  (img[currentSrc], img[srcset], network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_640/v1/dxp-images/brands/Lunchables/UFO-Build/creative-divider-desktop_6_hwx26b?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_750/v1/dxp-images/brands/Lunchables/UFO-Build/creative-divider-desktop_6_hwx26b?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_828/v1/dxp-images/brands/Lunchables/UFO-Build/creative-divider-desktop_6_hwx26b?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1080/v1/dxp-images/brands/Lunchables/UFO-Build/creative-divider-desktop_6_hwx26b?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1200/v1/dxp-images/brands/Lunchables/UFO-Build/creative-divider-desktop_6_hwx26b?_a=BAVMn6ID0  (img[srcset])
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_2048/v1/dxp-images/brands/Lunchables/UFO-Build/creative-divider-desktop_6_hwx26b?_a=BAVMn6ID0  (img[srcset])
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707954133/dxp-images/lunchables/or_creative-content-panel_tvbezy.png  (meta[og:image], meta[twitter:image], json-ld:image, json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, json#__NEXT_DATA__:imagesrcset, network:image)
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
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707954019/dxp-images/lunchables/Content_Panel_desktop_and_mobile-4_otumtb.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url, json#__NEXT_DATA__:imagesrcset)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707319029/dxp-images/brands/Lunchables/UFO-Build/Content_Panel_desktop_and_mobile-blueprint.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/fl_attachment/v1707954070/dxp-images/lunchables/Content_Panel_desktop_and_mobile-blueprint-13_rfffyu.png  (json#__NEXT_DATA__:blueprintLink)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707954049/dxp-images/lunchables/or_creative-content-panel_tpqcqd.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707954048/dxp-images/lunchables/Content_Panel_desktop_and_mobile-4_xrcuxd.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707319248/dxp-images/brands/Lunchables/UFO-Build/creative-divider-desktop_6_hwx26b.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707319252/dxp-images/brands/Lunchables/UFO-Build/creative-divider-mobile_6_mizqdl.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1707860180/Filter_08_fcitxr.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/v1782108085/dxp-images/lunchables/products/00044700024102-pepperoni-pizza/marketing-view-color-front_content-hub-13616608_dc978e6d8d910db98fe0454d59d58b9e.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/v1782108089/dxp-images/lunchables/products/00044700024102-pepperoni-pizza/nutrition-fact-panel_content-hub-13616676_a6c44383a0aad8892948d32b1d193352.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://cdn.allotta.io/image/upload/f_auto/q_auto/v1698431090/Lunchables_daal4d.png  (json#__NEXT_DATA__:url, json#__NEXT_DATA__:secure_url)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/dxp-images/brands/Lunchables/UFO-Build/creative-divider-mobile_6_mizqdl?_a=BAVMn6ID0  (network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/dxp-images/lunchables/Content_Panel_desktop_and_mobile-4_xrcuxd?_a=BAVMn6ID0  (network:image)
  - https://res.cloudinary.com/kraft-heinz-whats-cooking-ca/image/upload/f_auto/q_auto/c_limit,w_1920/v1/dxp-images/lunchables/Content_Panel_desktop_and_mobile-4_otumtb?_a=BAVMn6ID0  (network:image)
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
        - generic [ref=e57]:
          - img "A stack of pizza-like snacks resembling a UFO." [ref=e59]
          - generic [ref=e61]:
            - generic [ref=e63]:
              - heading "UFO" [level=1] [ref=e64]
              - paragraph [ref=e66]: Stands for "Unidentified flavorful object"
            - generic [ref=e68]:
              - link "Download blueprint (opens in a new window)" [ref=e70] [cursor=pointer]:
                - /url: https://cdn.allotta.io/image/upload/fl_attachment/v1707954070/dxp-images/lunchables/Content_Panel_desktop_and_mobile-blueprint-13_rfffyu.png
                - generic [ref=e73]: Download blueprint
              - link "ORDER THIS BUILD (opens in a new window)" [ref=e75] [cursor=pointer]:
                - /url: https://attach.mikmak.tv/1707518736102a33b6805/9c33c79b-bfb1-9170-4cf4-323ee27bf3ad?
                - generic [ref=e78]: ORDER THIS BUILD
        - img [ref=e79]
        - heading "Let's get building!" [level=2] [ref=e87]
        - generic [ref=e90]:
          - generic [ref=e92]:
            - generic [ref=e93]:
              - generic [ref=e94]: "1"
              - generic [ref=e95]:
                - heading "Get the instructions" [level=2] [ref=e96]
                - paragraph [ref=e98]: Download the instructions and share them with your kids to get their imaginations racing.
            - link "Download blueprint (opens in a new window)" [ref=e102] [cursor=pointer]:
              - /url: https://cdn.allotta.io/image/upload/fl_attachment/v1707954070/dxp-images/lunchables/Content_Panel_desktop_and_mobile-blueprint-13_rfffyu.png
              - generic [ref=e104]:
                - generic [ref=e105]: Download blueprint
                - img [ref=e106]
          - img "A Lunchables box with a pink UFO made of pizza." [ref=e112]
        - generic [ref=e114]:
          - img "Lunchables Pizza with Pepperoni package featuring stacked pizzas and miniature figures." [ref=e116]
          - generic [ref=e118]:
            - generic [ref=e119]:
              - generic [ref=e120]: "2"
              - generic [ref=e121]:
                - heading "ORDER THIS BUILD" [level=2] [ref=e122]
                - paragraph [ref=e124]: Get your kids the Lunchables they need to make their creative visions a reality.
            - link "ORDER THIS BUILD (opens in a new window)" [ref=e128] [cursor=pointer]:
              - /url: https://attach.mikmak.tv/1707518736102a33b6805/9c33c79b-bfb1-9170-4cf4-323ee27bf3ad?
              - generic [ref=e131]: ORDER THIS BUILD
        - img [ref=e132]
        - generic [ref=e136]:
          - generic [ref=e137]: "3"
          - generic [ref=e140]:
            - heading "Get building" [level=2] [ref=e141]
            - paragraph [ref=e143]: "No two LUNCH-A-BUILDs are the same. Share your kids' creations on social with the #LunchABuilds. We can’t wait to see!"
        - img "A UFO-shaped sandwich on a phone screen against a pink background with hot air balloons." [ref=e146]
    - contentinfo [ref=e147]:
      - generic [ref=e148]:
        - generic [ref=e149]:
          - generic [ref=e150]:
            - heading "Lunchables" [level=2] [ref=e151]
            - list [ref=e152]:
              - listitem [ref=e153]:
                - link "Home" [ref=e155] [cursor=pointer]:
                  - /url: /
                  - generic [ref=e156]: Home
              - listitem [ref=e157]:
                - link "Kids Site" [ref=e159] [cursor=pointer]:
                  - /url: /kids
                  - generic [ref=e160]: Kids Site
              - listitem [ref=e161]:
                - link "Parents Site" [ref=e163] [cursor=pointer]:
                  - /url: /parents
                  - generic [ref=e164]: Parents Site
              - listitem [ref=e165]:
                - link "Contact Us (opens in a new window)" [ref=e167] [cursor=pointer]:
                  - /url: https://contactus.kraftheinz.com/?brand=lunchables
                  - generic [ref=e168]: Contact Us
                  - img [ref=e169]
              - listitem [ref=e171]:
                - link "FAQ" [ref=e173] [cursor=pointer]:
                  - /url: /parents/faq
                  - generic [ref=e174]: FAQ
              - listitem [ref=e175]:
                - link "Product Locator (opens in a new window)" [ref=e177] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/en-US/product-locator
                  - generic [ref=e178]: Product Locator
                  - img [ref=e179]
              - listitem [ref=e181]:
                - link "Join TasteVIP (opens in a new window)" [ref=e183] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/tastevip
                  - generic [ref=e184]: Join TasteVIP
                  - img [ref=e185]
          - generic [ref=e187]:
            - heading "Our Products" [level=2] [ref=e188]
            - list [ref=e189]:
              - listitem [ref=e190]:
                - link "Products Hub" [ref=e192] [cursor=pointer]:
                  - /url: /parents/products
                  - generic [ref=e193]: Products Hub
              - listitem [ref=e194]:
                - link "Dunkables" [ref=e196] [cursor=pointer]:
                  - /url: /parents/dunkables
                  - generic [ref=e197]: Dunkables
              - listitem [ref=e198]:
                - link "Grilled Cheesies" [ref=e200] [cursor=pointer]:
                  - /url: /parents/grilled-cheesies
                  - generic [ref=e201]: Grilled Cheesies
          - generic [ref=e202]:
            - heading "Our Company" [level=2] [ref=e203]
            - list [ref=e204]:
              - listitem [ref=e205]:
                - link "Corporate (opens in a new window)" [ref=e207] [cursor=pointer]:
                  - /url: https://www.kraftheinz.com/made-by-us
                  - generic [ref=e208]: Corporate
                  - img [ref=e209]
        - generic [ref=e212]:
          - heading "Follow Us" [level=2] [ref=e214]
          - list [ref=e215]:
            - listitem [ref=e216]:
              - link "TikTok (opens in a new window)" [ref=e217] [cursor=pointer]:
                - /url: https://www.tiktok.com/@reallunchables
                - img "TikTok" [ref=e218]
            - listitem [ref=e220]:
              - link "Instagram (opens in a new window)" [ref=e221] [cursor=pointer]:
                - /url: https://www.instagram.com/lunchables/?hl=en
                - img "Instagram" [ref=e222]
            - listitem [ref=e226]:
              - link "Youtube (opens in a new window)" [ref=e227] [cursor=pointer]:
                - /url: https://www.youtube.com/lunchablesvideo
                - img "Youtube" [ref=e228]
      - separator [ref=e231]
      - generic [ref=e232]:
        - paragraph [ref=e233]: ©2026 Kraft Heinz, Inc. All Rights Reserved.
        - generic [ref=e234]:
          - link "Terms and Conditions (opens in a new window)" [ref=e236] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/terms-of-use
            - generic [ref=e237]: Terms and Conditions
            - img [ref=e238]
          - link "Privacy Notice (opens in a new window)" [ref=e242] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy
            - generic [ref=e243]: Privacy Notice
            - img [ref=e244]
          - link "Do Not Sell or Share my Personal Information (opens in a new window)" [ref=e248] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#4IgUeOranNwIfErT1vWHSg
            - generic [ref=e249]: Do Not Sell or Share my Personal Information
            - img [ref=e250]
          - link "Limit the Use of My Sensitive Personal Information (opens in a new window)" [ref=e254] [cursor=pointer]:
            - /url: https://www.kraftheinz.com/privacy-policy#ziVM4o0K571U71956c1VE
            - generic [ref=e255]: Limit the Use of My Sensitive Personal Information
            - img [ref=e256]
  - alert [ref=e258]
  - generic [ref=e259] [cursor=pointer]:
    - button "Cookies Settings" [ref=e261]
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
      |               ^ Error: [ASSET ORIGIN] 69 asset(s) served from forbidden host(s) [*.cloudinary.com, *.allotta.io]:
  162 |           `[ASSET ORIGIN] ${result.failedAssets.length} asset(s) served from forbidden host(s) [${config.forbiddenHosts.join(', ')}]:\n` +
  163 |             result.failedAssets.map((a) => `  - ${a.url}  (${a.sources.join(', ')})`).join('\n'),
  164 |         );
  165 |       }
  166 |     });
  167 |   }
  168 | });
  169 | 
```