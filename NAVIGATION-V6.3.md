# TOÀN TÂM V6.3 — Navigation & Search Design

## Reference reviewed
Reference site: https://editornghiepdu.vn/
Reviewed from the user's screenshots and 35-second screen recording:
- pill-shaped sticky navigation;
- dropdown menus for Explore, Learning/Guides and Support;
- wide white support menu with clear links;
- search input with Ctrl/Cmd+K hint and submit action;
- persistent light/dark theme toggle;
- hover, click and keyboard interactions.

## TOÀN TÂM adaptation
- Brand identity stays Premium Industrial Heritage: Forest Green, Ash Paper, Eucalyptus and Warm Wood.
- Explore menu: eucalyptus charcoal, coffee-wood charcoal, family story, workshop photographs.
- Ordering guide menu: enquiry steps, wholesale, reference process and FAQs.
- Support menu: about, contact, product quality/returns, ordering terms and privacy.
- Search is client-side and searches the content already present on the site; it does not send search terms to a server.
- Ctrl+K / Cmd+K focuses search; Escape closes menus and suggestions.
- Light/dark theme preference is saved in localStorage under `toantam-v6-theme`.
- Existing VI/EN toggle, quote list, product detail, localStorage quote cart and mobile dock remain.

## Policy and privacy boundaries
- The site has not received an approved warranty/returns policy. The menu therefore links to an FAQ that explicitly says no general period has been published; it does not invent a warranty promise.
- Ordering details remain batch-specific and require direct confirmation.
- The quote list is saved in the current browser. The quote form prepares a message locally; it does not automatically transmit customer details to a TOÀN TÂM backend. If the visitor sends the message through Zalo or SMS, the receiving service processes it under its own policies.
- No login button is shown because the current website has no customer account system.

## Files updated
- `toan-tam-website/index.html`
- `toan-tam-website/styles.css`
- `toan-tam-website/script.js`
