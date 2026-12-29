# PullProof — novel small-business product, Dec 29 2026

## Gap
Recall *monitoring* exists (Recalert from $29/mo; enterprise FoodLogiQ/TraceGains quote-only/~$20k/yr; FoodDocs ~$84-99/site/mo). What tiny stores lack is the execution/documentation layer: matching notice lots to shelf stock, quarantine/register-lock, customer sign, and the vendor-credit packet that determines whether pulled stock is credited or eaten. FDA Dec 2025 warning letters: recalled ByHeart formula stayed on shelves 175+ locations/36 states for weeks; Dollar Tree paid $559,250 after selling recalled WanaBana pouches post-notice.

## MVP (working, $0, static)
Open `index.html`. Paste recall notice + shelf list (UPC,lot,qty,location,expiry,name) → PULL / CHECK-LOT / CLEAR per unit, register-lock CSV, printable vendor-credit packet, customer recall sign, local pull log. Demo data fictional, auto-runs on load.

## Pricing
Free first packet · $19/store/mo unlimited · $49 one-time done-for-you live-recall packet.

## First-dollar path
1. Deploy static page (GitHub Pages, $0).
2. Outreach to independent grocers/pharmacies/convenience stores + state grocer/pharmacy associations with free first packet; during any live recall, offer $49 same-day packet (urgency = willingness to pay).
3. Collect via existing PayPal/Stripe-connected Ko-fi or payment link; no new ID/W-9 entity needed to start.
4. Upsell: saved inventory, multi-store log, distributor credit follow-up reminders.

## Evidence
- FDA recall-effectiveness action / ByHeart shelves: https://www.foodandbeveragetimes.com/article/875644342-fda-takes-action-to-improve-recall-effectiveness-following-infant-botulism-outbreak-investigation-linked-to-byheart-infant-formula
- Dollar Tree $559,250 settlement: https://www.longisland.com/news/01-23-26/attorney-general-james-secures-nearly-560000-from-dollar-tree-for-selling-recalled-lead-contaminated-childrens-food.html?print=1&page=1
- Recall software pricing ladder: https://www.cysoro.com/blog/best-recall-management-software/ and https://www.wplegible.com/blog/best-product-recall-management-software-for-retailers/
- First-24-hours documentation burden: https://shelflifepro.net/blog/product-recall-first-24-hours-action-plan

## Tests
`node test.js` → ALL TESTS PASS

Live: https://midnightmichigan.github.io/pullproof/
