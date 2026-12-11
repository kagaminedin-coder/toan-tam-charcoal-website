# TOÀN TÂM V6.2 — Visual Design System

## Design brief
- Brand: TOÀN TÂM, a family workshop in the Binh Dinh region.
- Products: white charcoal made from eucalyptus wood and coffee-tree wood.
- Audience: individual buyers, BBQ restaurants, dealers, distributors and commercial partners.
- Primary job: help visitors understand the two product lines and prepare a clear quotation enquiry.
- Truth boundary: no invented prices, specifications, capacity, certifications, performance claims or order automation.

## Visual direction: Premium Industrial Heritage
A modern commercial identity grounded in the real materials of the workshop: charred wood, ash, eucalyptus foliage and warm timber. The memorable visual is a real workshop photograph framed against kiln-green, not a generic gradient, dashboard-card kit or decorative 3D object.

## Design tokens

### Colour
| Token | Hex | Role |
|---|---|---|
| Kiln Forest | #1D3B2E | Brand foundation, hero and process |
| Deep Forest | #14291F | Dark surfaces and overlays |
| Charcoal | #292C27 | Strong text and detail surfaces |
| Ash Paper | #F0EEE6 | Main page background |
| Workshop White | #FBFAF5 | Reading surfaces |
| Eucalyptus | #93A58D | Quiet supporting accent |
| Timber | #B27C4E | Small highlights and material cues |
| Warm Wood | #D4AD7D | Primary action and emphasis |

### Typography
- Use the existing locally hosted Noto Sans files for Vietnamese readability and reliable offline rendering.
- Use a deliberate scale: large, tight display headlines; calm 13–15px body copy; compact 10–12px interface labels.
- Avoid adding a second decorative font or relying on remote font loading.

### Layout
Desktop:
```
[Brand / navigation / language / quote list]
[Story-led headline + actions] [Large real workshop photograph]
[Four concise trust facts]
[Wide product 01: workshop photograph | product information]
[Wide product 02: product information | workshop photograph]
[Family workshop story | real image]
[Asymmetric workshop gallery]
[Reference process: image | interactive steps]
[Wholesale enquiry | logistics reference image]
[FAQ | contact]
```

Mobile:
```
[Compact header]
[Headline + actions]
[Workshop photograph]
[Trust facts in two columns]
[Product 01: image then details]
[Product 02: image then details]
[Story / gallery / process]
[Wholesale / FAQ / contact]
[Sticky call + quote actions]
```

### Motion principles
- One restrained page-load entrance for the hero copy and workshop image.
- Hover movement only where it clarifies an interactive control or image.
- Process image changes respond to the visitor's selected stage.
- Do not animate every section on scroll.
- Respect prefers-reduced-motion and keep the page usable without animation.

## Review against the brief
The earlier V6.1 interface used repeated uppercase eyebrow labels, decorative numbering, equal product cards and many scroll-reveal animations. Those conventions were reduced because they did not communicate product differences or the real production story. Product panels now alternate image and copy, non-sequential numbers are removed visually, and real workshop imagery carries the identity.

## Implementation boundaries
- Preserve the existing product IDs: eucalyptus and coffee.
- Preserve localStorage keys and the existing quote-list, detail-dialog, language and admin behaviour.
- The admin Beta remains local to the current browser; it is not a secure multi-user order system.
- The website prepares a Zalo/SMS enquiry. It does not automatically transmit or store orders.
- Documentary images remain clearly identified as reference material, not proof of TOÀN TÂM's actual process.
- Work only on branch v6-beta. Do not merge into main without owner approval.
