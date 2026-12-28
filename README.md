<div align="center">

<img src="./.github/assets/readme/shopniro-logo.png" alt="ShopNiro" width="88" />

# ShopNiro

**Shop smart. Ship fast.**

A multi-vendor marketplace for Bangladesh, connecting shoppers, sellers,
admins, and delivery riders in one order journey.

[![CI](https://github.com/Kairo-2081/ShopNiro/actions/workflows/ci.yml/badge.svg)](https://github.com/Kairo-2081/ShopNiro/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)
![TypeScript](https://img.shields.io/badge/TypeScript-React%20%2B%20Express-3178c6?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169e1?logo=postgresql&logoColor=white)
![Tests](https://img.shields.io/badge/tests-Node%20%7C%20Playwright%20%7C%20axe-brightgreen)
![Payments](https://img.shields.io/badge/payments-sandbox%20until%20launch-orange)

[Live marketplace](https://shopniro.onrender.com/) ·
[Android APK](https://github.com/Kairo-2081/ShopNiro/releases/latest/download/ShopNiro.apk) ·
[API docs](./docs/api.md) ·
[Deployment guide](./README-DEPLOY.md)

<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/shopniro-home.jpg" />
<img src="./.github/assets/readme/shopniro-home-light.jpg" alt="ShopNiro landing page with a Bangladesh delivery-route map and entry points for the marketplace, sellers, and riders" width="900" />
</picture>

</div>

<div align="center">

[Product tour](#product-tour) · [How an order moves](#how-an-order-moves) ·
[Payments and money](#payments-and-money) · [Data model](#data-model) ·
[Architecture](#architecture) · [Performance](#performance) ·
[Benchmarks](#benchmarks) · [Targets](#target-benchmarks) · [Quality](#quality-and-safety) · [Get started](#get-started) ·
[Status](#project-status-and-next-steps)

</div>

ShopNiro brings product discovery, seller approval, local payment options,
order updates, and last-mile delivery into one marketplace. Customers can shop
from multiple sellers; approved sellers manage their stores; admins oversee
marketplace operations; and riders update assigned deliveries.

## At a glance

| | |
| --- | --- |
| **Four roles, one order journey** | Customers, sellers, riders and admins each get their own workspace on the same data. |
| **Where it runs** | Web app, Android app (Capacitor) and a desktop wrapper (Electron), in English and Bangla. |
| **Local payments** | Cash on delivery, bKash and SSLCOMMERZ, with refunds and a nightly reconciliation against the gateway. |
| **Trust built in** | Sellers and riders are approved by an admin before they can operate; a delivery is confirmed with a code the rider reads out and the customer enters. |
| **Data** | 40 PostgreSQL tables and 55 foreign keys, kept by 12 numbered migrations; every migration rolls forward only. |
| **Verified** | 20 API route modules, a Node test suite, Playwright browser tests, axe and Lighthouse accessibility checks. |

## Who does what

| Role | Gets | Needs approval? |
| --- | --- | --- |
| **Customer** | Catalogue search and charts, cart and checkout, live order tracking, reviews, wishlist, support requests | No, but an account is required to order |
| **Seller** | Product catalogue, fulfilment orders, sales analytics, customer reviews, deals and bundles, cash-on-delivery remittances | Yes, an admin reviews identity, documents and payout account |
| **Rider** | Available deliveries to claim, an on-the-way status, a delivery code to give the customer, cash-on-delivery collection, wallet and withdrawals | Yes, an admin approves the application |
| **Admin** | Governance overview, marketplace metrics, merchant approvals, categories, rider hiring, product moderation, seller payout requests, order cancellations, support inbox | Not self-service: public admin signup is disabled |

## Try it

| Role | What you can try |
| --- | --- |
| Customer | Browse the public catalog without signing in. An account is required to place an order. |
| Seller | Apply through seller signup. An admin must approve the application before the store can operate. |
| Rider | Apply through the rider portal. An admin must approve the application before delivery work is available. |
| Admin | Public admin signup is disabled; admin access is not shared. |

No shared seller or rider demo accounts are published. The public deployment
is not documented as a sandbox, so do not submit payment details there. Local
development and CI use a payment simulator that does not contact a real gateway.

## Product tour

The images below are real captures of the public interface. The registration
capture shows all three account choices together; the other two signup captures
are intentionally omitted.

[Watch the 2-minute public-site recording](./.github/assets/readme/shopniro-public-tour.webm)
(WebM, 1280 × 720). It shows the landing page and its Bangladesh map, the
feature sections, browsing, search, a product detail, and the signup role
selector; it does not show sign-in, checkout, payment, or rider delivery.
Regenerate it with `npx tsx scripts/record-public-tour.mts`.

<div align="center">

<table>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/shopniro-marketplace.jpg" />
<img src="./.github/assets/readme/shopniro-marketplace-light.jpg" alt="Marketplace catalog with search, sorting, stock filters, and customer navigation" width="100%" />
</picture>
<p><b>Browse the catalog.</b> Search listings, compare prices, and check stock before ordering.</p>
</td>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/shopniro-marketplace-current.jpg" />
<img src="./.github/assets/readme/shopniro-marketplace-current-light.jpg" alt="Marketplace charts showing best sellers, top-rated products, and new arrivals" width="100%" />
</picture>
<p><b>Explore what is selling.</b> Product rankings and category trends bring popular listings into view.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/shopniro-product-detail.jpg" />
<img src="./.github/assets/readme/shopniro-product-detail-light.jpg" alt="Product detail with price, available stock, the approved seller, a quantity picker and Add to cart and Buy now buttons" width="100%" />
</picture>
<p><b>Review the details.</b> Product pages show listing information, seller details, and policies.</p>
</td>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/shopniro-sign-up.jpg" />
<img src="./.github/assets/readme/shopniro-sign-up-light.jpg" alt="Account creation screen with customer, merchant seller, and rider role choices" width="100%" />
</picture>
<p><b>Choose an account type.</b> Customer, seller, and rider registration start in the same flow.</p>
</td>
</tr>
</table>

<p>
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/shopniro-mobile-phone.png" />
<img src="./.github/assets/readme/shopniro-mobile-phone-light.png" alt="ShopNiro public landing page displayed in a phone frame at a 390-pixel mobile viewport" width="250" />
</picture>
</p>
<p><b>Mobile storefront.</b> Captured from the public site at a narrow viewport; the Android wrapper uses the app's web interface.</p>

</div>

### Inside each workspace

These screens are the real interface running on sample data: a throwaway local
database seeded by the same story the browser tests run (a seller is approved,
lists a product, a customer buys it with cash on delivery, the seller ships it,
a rider delivers it), plus about a year of invented order history so the charts have a shape. Names, amounts and product pictures are invented. Nothing comes
from a production account, and [`npm run readme:screens`](./scripts/capture-readme-screens.mts)
regenerates every image. The map panels are blank because the machine that took
the captures had no internet for map tiles.

#### Customer

<table>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-customer-storefront.jpg" />
<img src="./.github/assets/readme/app-customer-storefront-light.jpg" alt="Customer storefront catalogue with product cards showing price and an Add to Cart button" width="100%" />
</picture>
<p><b>Shop the catalogue.</b> Products from several sellers in one grid, each with its price and an add-to-cart button.</p>
</td>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-customer-checkout.jpg" />
<img src="./.github/assets/readme/app-customer-checkout-light.jpg" alt="Checkout dialog with SSLCOMMERZ, bKash and cash on delivery options, a voucher field, itemised totals and policy consent" width="100%" />
</picture>
<p><b>Check out.</b> Pick cash on delivery or an online method, apply a voucher, see the itemised total, and accept the policies before placing the order.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-customer-order-placed.jpg" />
<img src="./.github/assets/readme/app-customer-order-placed-light.jpg" alt="Order placed confirmation showing the order number and total with a View order button" width="100%" />
</picture>
<p><b>Get a confirmation.</b> The order number and total appear immediately, with a shortcut to the order.</p>
</td>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-customer-orders-confirm.jpg" />
<img src="./.github/assets/readme/app-customer-orders-confirm-light.jpg" alt="Live delivery tracking with delivery milestones, the rider and a box to enter the rider's delivery code" width="100%" />
</picture>
<p><b>Follow the delivery.</b> Milestones, the rider and, at the door, a box for the code the rider reads out.</p>
</td>
</tr>
<tr>
<td colspan="2" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-customer-delivered.jpg" />
<img src="./.github/assets/readme/app-customer-delivered-light.jpg" alt="A delivered, paid cash-on-delivery order with a delivery review form" width="100%" />
</picture>
<p><b>Close the loop.</b> Entering the code marks the order delivered and paid, and opens a rating form for the delivery.</p>
</td>
</tr>
<tr>
<td colspan="2" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-customer-spending.jpg" />
<img src="./.github/assets/readme/app-customer-spending-light.jpg" alt="Your spending page with four headline tiles, a monthly spending line, a split by category and a recent orders table" width="100%" />
</picture>
<p><b>See your spending.</b> Spent this month, orders, average order and delivered share, a monthly line, a split by category and the most recent orders, for the last 3, 6 or 12 months. Built from the customer's own orders; cancelled and refunded orders are not counted.</p>
</td>
</tr>
</table>

#### Seller

<table>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-seller-new-product.jpg" />
<img src="./.github/assets/readme/app-seller-new-product-light.jpg" alt="Create New Product Listing dialog with title, category, price, stock, voucher code and product images" width="100%" />
</picture>
<p><b>List a product.</b> Title, category, price, stock, an optional voucher and up to seven pictures.</p>
</td>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-seller-catalog.jpg" />
<img src="./.github/assets/readme/app-seller-catalog-light.jpg" alt="Seller catalogue for Banani Craft House with an Approved badge, totals and a product table with stock and status" width="100%" />
</picture>
<p><b>Run the catalogue.</b> An approved store sees its listings, stock and status, and totals for revenue and orders.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-seller-fulfillment.jpg" />
<img src="./.github/assets/readme/app-seller-fulfillment-light.jpg" alt="Fulfillment orders list with a cash-on-delivery order and a fulfilment status selector set to Shipped" width="100%" />
</picture>
<p><b>Fulfil orders.</b> Each order shows its items and destination; the seller moves it to Shipped and tracking starts.</p>
</td>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-seller-analytics.jpg" />
<img src="./.github/assets/readme/app-seller-analytics-light.jpg" alt="Sales analytics with sales tiles, monthly sales bars, stock health, top products and an order fulfilment funnel" width="100%" />
</picture>
<p><b>Read the numbers.</b> Net sales, units, stock health, monthly sales, top products and how far orders got, for the last 3, 6 or 12 months.</p>
</td>
</tr>
</table>

#### Rider

<table>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-rider-available.jpg" />
<img src="./.github/assets/readme/app-rider-available-light.jpg" alt="Rider operations page listing a nearby pending shipment with a Claim delivery button" width="100%" />
</picture>
<p><b>Claim a delivery.</b> Pending pickups within 20 km are listed nearest first; the rider claims one.</p>
</td>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-rider-active.jpg" />
<img src="./.github/assets/readme/app-rider-active-light.jpg" alt="Active delivery with an On the way status, a delivery code to tell the customer and a Confirm received button for the cash amount" width="100%" />
</picture>
<p><b>Deliver it.</b> On the way, the rider sees the delivery code to read out and the cash to collect.</p>
</td>
</tr>
<tr>
<td colspan="2" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-rider-cash-recorded.jpg" />
<img src="./.github/assets/readme/app-rider-cash-recorded-light.jpg" alt="Delivery with the message COD collection recorded, waiting for the customer to confirm receipt" width="100%" />
</picture>
<p><b>Record the cash.</b> Cash on delivery is recorded; the order closes when the customer enters the code.</p>
</td>
</tr>
</table>

#### Admin

<table>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-admin-overview.jpg" />
<img src="./.github/assets/readme/app-admin-overview-light.jpg" alt="Platform admin governance console with market value, active merchants, order throughput and a seller approval table" width="100%" />
</picture>
<p><b>See the marketplace.</b> Pending applications, key totals and the seller approval queue on one screen.</p>
</td>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-admin-seller-review.jpg" />
<img src="./.github/assets/readme/app-admin-seller-review-light.jpg" alt="Seller application dialog with a verification checklist for identity, documents and payout account, and Approve, Reject and Suspend buttons" width="100%" />
</picture>
<p><b>Approve with a checklist.</b> Identity, documents and payout account are ticked off before a seller can be approved.</p>
</td>
</tr>
<tr>
<td colspan="2" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-admin-charts.jpg" />
<img src="./.github/assets/readme/app-admin-charts-light.jpg" alt="Marketplace overview: revenue, orders, average order and delivered tiles, a sales trend, a payment ring, orders by weekday and top merchants" width="100%" />
</picture>
<p><b>Read the numbers.</b> Revenue and orders over 3, 6 or 12 months, how customers pay, the busiest weekday and the top merchants. The trend adds last year as a dotted line when the loaded orders include it. Each chart has a table view and a plain-language label for screen readers.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-admin-metrics.jpg" />
<img src="./.github/assets/readme/app-admin-metrics-light.jpg" alt="Marketplace metrics with top rated products, top trends and latest added products" width="100%" />
</picture>
<p><b>Track performance.</b> Top-rated products, best sellers and new listings, with tabs for vendors and riders.</p>
</td>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-admin-payments.jpg" />
<img src="./.github/assets/readme/app-admin-payments-light.jpg" alt="Seller payout requests page with the approve and reject actions" width="100%" />
</picture>
<p><b>Pay sellers.</b> Approve or reject seller payout requests. Customers, sellers and riders each see only their own transactions; the admin sees none.</p>
</td>
</tr>
</table>

#### On a phone

<table>
<tr>
<td width="50%" align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-phone-storefront.jpg" />
<img src="./.github/assets/readme/app-phone-storefront-light.jpg" alt="Storefront on a 390-pixel-wide phone" width="280" />
</picture>
<p><b>Same app, narrow screen.</b> The storefront at 390 × 844.</p>
</td>
<td width="50%" align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/app-phone-catalog.jpg" />
<img src="./.github/assets/readme/app-phone-catalog-light.jpg" alt="Catalogue product card on a 390-pixel-wide phone" width="280" />
</picture>
<p><b>Product cards.</b> One column, with price, stock and add to cart.</p>
</td>
</tr>
</table>

## How an order moves

One order touches all four roles. This is the path the browser test
[`e2e/marketplace-flow.spec.ts`](./e2e/marketplace-flow.spec.ts) walks end to end.

```mermaid
sequenceDiagram
    autonumber
    actor Seller
    actor Admin
    actor Customer
    actor Rider
    participant API as ShopNiro API

    Seller->>API: Apply with identity, documents and payout account
    Admin->>API: Review the checklist and approve the seller
    Seller->>API: List a product with price and stock
    Customer->>API: Add to cart, check out (COD or online)
    API-->>Seller: Fulfilment created, status processing
    Seller->>API: Mark the fulfilment shipped
    Rider->>API: Claim the delivery, mark it on the way
    API-->>Rider: Delivery code and cash amount to collect
    Rider->>API: Confirm received, cash on delivery is recorded
    Rider-->>Customer: Reads out the delivery code
    Customer->>API: Enters the code, confirms delivery
    API-->>Seller: Wallet entry for the sale
    Customer->>API: Rates the delivery
```

### Statuses

Every status below is a value the database accepts (a `CHECK` constraint), so a
typo cannot invent a new one. The route handlers decide which moves are allowed.

| Thing | Statuses, in the usual order | Notes |
| --- | --- | --- |
| Seller account | `pending` → `approved` · `rejected` · `suspended` | Only approved sellers can list products |
| Rider account | `pending` → `approved` · `rejected` · `suspended` | Only approved riders can claim deliveries |
| Order | `placed` → `processing` → `shipped` → `delivered` · `cancelled` | An order can span several sellers |
| Seller fulfilment | `processing` → `shipped` → `delivered` · `cancelled` | One per seller in an order |
| Rider delivery | `pending` → `accepted` → `on_the_way` → `delivered` · `cancelled` | Confirmed with the delivery code |
| Payment | `PENDING` → `VALIDATED` → `REFUNDED` · `EXPIRED` | Online payments only |
| Order payment status | `pending` · `paid` · `refunded` · `expired` | Shown to customers and admins |
| Refund | `requested` → `initiating` → `submitted` → `completed` · `failed` | Sent to the gateway by a scheduled job |
| Cancellation request | `pending` → `approved` · `rejected` | Customer asks, an admin decides |
| Product | `active` · `inactive` · `deactivated` | |
| Seller payout / rider withdrawal | `requested`/`pending` → `paid` · `rejected` | Settled by an admin |
| Support request | `open` → `in_progress` → `resolved` | |

## Payments and money

> **Status:** payments run in sandbox mode on staging and in the payment
> simulator locally. Live payments are switched on only at launch, after a
> controlled low-value test; see
> [`docs/launch-checks`](./docs/launch-checks/README.md).

| Method | How it works |
| --- | --- |
| **Cash on delivery** | The rider collects the amount at the door and records it; the order closes when the customer enters the rider's delivery code. |
| **Online (bKash, mobile wallets, cards)** | Hosted checkout through SSLCOMMERZ. The server computes the amount from the order, never from the browser, and marks the order paid only after the gateway validates the transaction. |
| **Refunds** | A customer requests cancellation of a paid order, an admin approves it, a queued refund is sent to the gateway by a scheduled job, and the job polls until the gateway reports it completed or failed. |
| **Duplicate payments** | If the same order is paid twice, the extra payment is queued for refund automatically. |

```mermaid
flowchart TD
    A([Customer pays]) --> B{Method}
    B -->|Cash on delivery| C[Rider collects cash<br/>and records it]
    B -->|Online| D[Gateway validates<br/>the transaction]
    C --> E[Customer confirms<br/>with the delivery code]
    D --> E
    E --> F[Seller credited:<br/>item subtotal minus 15% commission]
    E --> G[Shipping fee stays<br/>with the platform]
    F --> H[Held for 7 days]
    H --> I[Available to withdraw]
    I --> J[Seller requests a payout]
    J --> K[Admin verifies the payout account,<br/>pays and records the external reference]
    F -. refund after delivery .-> L[Negative ledger entry,<br/>earlier rows are never edited]
```

| Rule | Why it matters |
| --- | --- |
| Wallet balances come from **append-only ledger entries** | History can always be replayed and audited; a refund adds a row instead of rewriting one |
| Every payout and cash remittance **references its source** and is idempotent | A retried request cannot pay twice |
| **Idempotent, transactional** payment callbacks | Gateway retries cannot create duplicate orders |
| A **nightly reconciliation** compares payments with the gateway | Mismatches become findings an admin acknowledges |

Step-by-step diagrams for the payment, refund and payout flows are in
[`docs/flows.md`](./docs/flows.md); the payout policy is in
[`docs/payouts.md`](./docs/payouts.md).

## Data model

40 tables and 55 foreign keys across six domains. This is the core of it: who
owns what, and how an order fans out into fulfilments, deliveries, payments and
refunds.

```mermaid
erDiagram
    customers ||--o{ orders : places
    customers ||--o{ cart : has
    customers ||--o{ reviews : writes
    customers ||--o{ customer_wishlist : saves
    categories ||--o{ products : groups
    sellers ||--o{ products : lists
    sellers ||--o{ seller_documents : uploads
    sellers ||--o{ seller_fulfillments : ships
    sellers ||--o{ seller_wallet_entries : earns
    sellers ||--o{ seller_payouts : requests
    orders ||--o{ order_items : contains
    products o|--o{ order_items : "sold as"
    orders ||--o{ seller_fulfillments : "split into"
    seller_fulfillments ||--o| rider_deliveries : "delivery record"
    riders o|--o{ rider_deliveries : takes
    riders ||--o{ rider_wallet_entries : earns
    rider_deliveries ||--o{ rider_reviews : receives
    orders ||--o{ payments : "order_id"
    payments o|--o{ refunds : "refunded by"
    orders ||--o{ refunds : has
```

| Domain | Tables | What it holds |
| --- | --- | --- |
| Identity and access | `users`, `customers`, `sellers`, `riders`, `admins`, `auth_sessions`, … | Who can sign in, as what, and their sessions and consents |
| Catalogue and discovery | `categories`, `products`, `seller_bundles`, `cart`, `customer_wishlist`, `reviews` | What can be bought and what customers keep or say about it |
| Orders and payments | `orders`, `order_items`, `payments`, `refunds`, `order_cancellation_requests`, `payment_reconciliation_*` | A checkout through to a paid, refunded or cancelled order |
| Fulfilment and delivery | `seller_fulfillments`, `rider_deliveries`, `rider_reviews`, `rider_monthly_scores` | One part per seller, each delivered by a rider |
| Wallets and payouts | `seller_wallet_entries`, `seller_payouts`, `rider_wallet_entries`, `rider_withdrawals` | Append-only earnings ledgers and what settles them |
| Verification and operations | `seller_documents`, `*_verification_documents`, `application_review_audit`, `support_requests`, `schema_migrations` | Approval evidence, review trails and support |

Design choices worth knowing:

- **Order items keep a snapshot** of the product and seller as they were at checkout, so later edits do not rewrite history.
- **`checkout_idempotency`** stores each checkout's key and request hash, so a retried request returns the original order instead of creating another.
- **Audit tables** (`order_status_audit`, `seller_status_audit`, `application_review_audit`) record status changes and review decisions with timestamps.
- **The schema never changes at startup.** Changes are numbered, roll-forward-only migrations, applied by a guarded workflow.

Every table and column, drawn per domain, is in
[`docs/schema.md`](./docs/schema.md) (generated from the migrated database with
`npm run docs:schema`). The reasoning behind the design is in
[`docs/database-design.md`](./docs/database-design.md).

## Performance

The budget: on a mid-range phone on mobile 4G, the **first product card is on
screen in under 3 seconds**, for a guest who taps "Explore Marketplace" and for
a returning customer, and both the median and the slowest run have to fit.

<p align="center">
<img src="./.github/assets/readme/perf-first-card.png" alt="Bar chart of guest time to first product card: 6.48 s median and 7.00 s slowest before the work; 2.87 and 3.11 s after with click timing; 1.89 and 2.06 s after with in-page timing; the 3 second budget is marked" width="760" />
</p>

| | Before | After |
| --- | --- | --- |
| Guest, first product card (median / slowest) | 6.48 / 7.00 s | 2.87 / 3.11 s (click timing) · 1.89 / 2.06 s (in-page timing) |
| Returning customer (median / slowest) | 5.97 / 6.59 s | 2.50 / 2.67 s (click timing) |
| Data transferred | 757 kB | 199 kB with build-time Brotli (was 224 kB) |
| First-load JavaScript and CSS, gzipped | | 149 of 150 kB, checked on every build |

**Where it stands against the budget:** by in-page timing every guest and returning run fits. By click timing the slowest guest run, 3.11 s, is just over 3 s.

The latest round added three things: starting the catalogue request before the
page's code has finished loading, sharing one session check between callers,
and compressing the build once at maximum Brotli level instead of per request.
One idea, rendering the catalogue update inside a transition, made it slower
and was dropped.

**Read the numbers with care.** They are the median and slowest of 7 to 15
runs on one laptop in one session, using Chromium to emulate a Pixel 5 (150 ms
round trip, 1.6 Mbps, a processor four times slower) from a cold cache. "Click
timing" includes about a second of test-tool overhead; "in-page timing" does
not. It is a controlled lab measure, not real visitors, and **no real phone has
been tested yet**. Method, raw tables, profile and what is left:
[`docs/performance.md`](./docs/performance.md). Re-run it with
`npm run perf:storefront`.

## Benchmarks

Every benchmark for ShopNiro in one place: what was measured, the result, and the command that
reproduces it. The live-site numbers come from Google's servers; everything else ran on a
disposable local database and stub payment gateway, so it times the code, not production.

| Benchmark | Result | Measured | Rerun it |
| --- | --- | --- | --- |
| **Lighthouse, live site, mobile** | Performance **91**, accessibility **100**, best practices **100**, SEO 92; LCP 3.3 s, TBT 100 ms, CLS 0 | 2 Dec 2026, [PageSpeed Insights](https://pagespeed.web.dev/analysis/https-shopniro-onrender-com/gs15cqugs3qg299x6e3j7x?form_factor=mobile), after one warm-up visit | `npx lighthouse https://shopniro.onrender.com/` |
| **Lighthouse, live site, desktop** | Performance **100**, accessibility 100, best practices 100, SEO 92; LCP 0.8 s | Same run | `npx lighthouse https://shopniro.onrender.com/ --preset=desktop` |
| **First product card, emulated Pixel 5 on 4G** | 1.89 s median, 2.06 s slowest (in-page timing); budget 3 s | Lab, 7–15 runs ([Performance](#performance)) | `npm run perf:storefront` |
| **First-load JS and CSS** | 149 of 150 kB gzipped; 199 kB transferred with Brotli | Every build | `npm run build` (fails over budget) |
| **Concurrent checkouts** | 20 rounds of 50 customers racing for 20 units: exactly 20 orders each round, no oversell, no duplicate IDs | 21 Nov 2026 | `npm run bench:checkout` |
| **Checkout latency** | 1,000 of 1,000 succeeded; p50 128 ms, p95 207 ms, p99 224 ms | 21 Nov 2026 | `npm run bench:checkout` |
| **Payment init and idempotency** | Latency at 10–80 simultaneous checkouts; duplicate inits, refunds and confirmations create one record | Stub gateway, 120 ms | `npm run bench:payments -- load` ([how](docs/benchmarks.md)) |
| **Test suite** | 68 serial + 235 parallel Node tests; 173 browser tests passed | 21 Nov 2026 | `npm test`, `npm run e2e` |

The local benchmarks need a throwaway PostgreSQL built with `npm run migrate` and refuse to run
against a non-local `DATABASE_URL`; setup is in [`docs/benchmarks.md`](docs/benchmarks.md). The
full evidence table, including what is not yet proven, is under
[Launch evidence](#launch-evidence-measured-21-nov-2026).

## Target benchmarks

Where the numbers should go next, and how. The Lighthouse rows are measured with PageSpeed
Insights on the live site, after a warm-up visit, like the [Benchmarks](#benchmarks) above.

| Metric | Now | Target | How to get there |
| --- | --- | --- | --- |
| Lighthouse performance, mobile | 91 | **95 or higher** | The three rows below are what Lighthouse itself lists as the biggest savings. |
| Largest Contentful Paint, mobile | 3.3 s | **2.5 s or less** (Google's "good") | The largest element is the map poster, `/map-poster-en.webp` (43 KB). React sets its address (`mapPosterFor` in `src/components/landing/map/posters.ts`), so the browser only finds it after the JavaScript runs: 310 ms before it starts loading, then 490 ms before it is drawn. Add `<link rel="preload" as="image" href="/map-poster-en.webp" fetchpriority="high">` to `index.html` and `fetchpriority="high"` to the `<img>`. |
| Render-blocking time | 450 ms from `theme-init.js` | **0** | The 1.4 KB script blocks the first paint. Inline it in `index.html` and add its `sha256` hash to `scriptSrc` in `server/middleware/csp.ts`, which today allows only `'self'`. |
| Image bytes on the home page | ~458 KB Lighthouse says can be saved | **under 100 KB** | Seller logos come full-size from Supabase Storage (185 KB) and are shown at 48×48. Request them resized through Supabase's image transformation, or store a 96 px thumbnail when a seller uploads a logo. |
| Real phone | Not measured | **LCP under 2.5 s on a mid-range Android over 4G** | The lab numbers here and in [Performance](#performance) are emulated. Time a real device through Chrome remote debugging, or a WebPageTest phone, and record it next to them. |

## Quality and safety

| Area | What is in place |
| --- | --- |
| **Tests** | 271 Node test-runner cases in the [12 Nov 2026 CI run](https://github.com/Kairo-2081/ShopNiro/actions/runs/43311782295) (more have been added since), 45 test files, and 18 Playwright browser specs, including the full order journey |
| **Accessibility** | Lighthouse accessibility 100/100 on the mobile audit in that CI run, plus Playwright axe checks (axe reports rule violations, not a score). A screen-reader pass is still to do |
| **API access** | Deny-by-default: only listed method and path pairs are public, and policy tests fail when one is added without the allowlist |
| **Sessions** | App-issued JWT in an HttpOnly cookie, revocable on logout |
| **Seller documents** | Kept in a private bucket and opened with signed links |
| **CI checks** | Type-check, tests, bundle-size budget, `npm audit` at high severity and a secret scan on every push |
| **Safe deploys** | Dispatch-only workflow, a database-target guard, a readiness check with automatic rollback, and a required reviewer for production |
| **Refusing bad config** | A deployed server will not start with missing secrets, a plain-HTTP frontend URL, the payment simulator on, or sandbox payments in production |
| **Schema safety** | Numbered, roll-forward-only migrations; a daily watch compares the live schema with one built from the migrations; nightly backups |
| **Money safety** | Idempotent payment callbacks, an append-only ledger and a nightly reconciliation with the gateway |

Payment benchmark instructions are in [`docs/benchmarks.md`](./docs/benchmarks.md).
They use a stub gateway and local PostgreSQL, so their latency numbers are not
production measurements.

### Launch evidence (measured 21 Nov 2026)

Everything below was measured in a disposable local sandbox: one Node process, a throwaway PostgreSQL database,
a stub payment gateway and no network fonts. None of it is a production figure, and no load was sent to the
production or staging sites. Commands and method are in [`docs/benchmarks.md`](./docs/benchmarks.md).

| Check | Result |
| --- | --- |
| **50 concurrent checkouts** (`npm run bench:checkout`) | 20 rounds of 50 customers racing for 20 units: exactly 20 orders each round, no oversell, no negative stock, no duplicate order or tracking IDs. A double-submit created one order, with and without an `Idempotency-Key` |
| **Checkout throughput** | 1,000 of 1,000 checkouts succeeded; latency p50 128 ms, p95 207 ms, p99 224 ms, max 231 ms |
| **Restore drill** (`scripts/restore-drill-local.mjs`) | 23.6 MB / 19,781 rows restored in 1.8 s; 89 MB / 129,281 rows in 2.5 s; row counts matched in every table. Unencrypted and local, so it times the tools, not a real backup |
| **CI history** | The last 30 push runs on `main` (14 to 19 Nov 2026) all passed, each taking about 11 to 18 minutes |
| **Tests and coverage** | 68 serial + 235 parallel Node tests pass; combined coverage of `server/` and `src/lib/` is 62.5% of statements, 65.7% of branches and 76.7% of functions. The last full browser run was 173 passed, 37 skipped, 0 failed |
| **Lighthouse, storefront, mobile** | Three runs: performance 87, 86 and 81 (LCP 1.0 to 3.2 s, TBT 340 to 520 ms, CLS 0); accessibility 100, best practices 96, SEO 92 on the first run. Local static server with Brotli and a local API, simulated mobile throttling. A first run that scored 56 was invalid: that build called the production API, which the sandbox blocks |
| **axe** | The axe suite passes on the desktop project with no critical or serious violations (11 passed; the phone project skips the checks that are not width-specific) |
| **Local security probe** | Protected routes return 401 without a session; the session cookie is HttpOnly and SameSite=Lax. See the gaps below |

What this does not prove, and what is still open before a public launch:

| Item | Status |
| --- | --- |
| External security review, or an OWASP ZAP and Burp pass | **Not done.** The probe above is a few scripted requests, not a scan |
| 14 days of clean nightly reconciliation on real orders | **Not met.** 5 consecutive scheduled successes so far, and the sandbox has no payments to reconcile |
| Lighthouse for the checkout dialog | **Not measured.** The dialog is not a page, and the automated flow timed out |
| Mobile performance score | **Spread of 81 to 87 on a local run, with LCP varying from 1.0 to 3.2 s.** Total blocking time (340 to 520 ms) comes mostly from script work in the React vendor chunk. Measure again against staging on a real phone before quoting a number |
| Dated restore drill on a real encrypted backup | **Not done.** The local drill is a timing floor only |
| Closed beta summary, incident drill write-up | **Not done.** They need real sellers and a staged incident |
| Signed merchant agreements, live gateway approval | **Not done.** Payments stay in sandbox |
| `Content-Security-Policy` and `Secure` cookie flag | Set only in production mode, so they were not checked here; verify them on staging |

## Engineering

### Technology

| Layer | Technology |
| --- | --- |
| Web app | React, Vite, TypeScript |
| API | Node.js, Express, TypeScript |
| Database | PostgreSQL |
| File storage | Supabase Storage for product images and private seller documents |
| Authentication | App-issued JWT in an HttpOnly cookie; server-side session revocation |
| Payments | bKash, SSLCOMMERZ, and cash on delivery |
| AI | Groq API for product discovery assistance |
| Testing | Node.js test runner, Playwright, axe, and Lighthouse |
| Mobile / desktop | Capacitor for Android; Electron for desktop |
| Hosting | Render for the Express API; Vercel can host the static frontend |
| CI | GitHub Actions with PostgreSQL 16 |

### Decisions and trade-offs

- **Revocable cookie sessions.** Session tokens stay in an HttpOnly cookie, and
  token IDs are persisted so logout can revoke them before expiry. Production
  cross-site cookies require `SameSite=None`; cookie-authenticated writes
  therefore also require an allowed `Origin` or `Referer`. Frontend origins
  must stay in sync with the API allowlist.
- **Deny-by-default API.** Only explicitly listed method/path pairs are public,
  which reduces accidental exposure. Adding a public route requires updating
  the allowlist and its policy tests.
- **Idempotent payment handling.** Pending payments are reused and finalization
  is transactional, protecting against callback retries and duplicate orders.
  The cost is extra database coordination; duplicate successful payments still
  need a refund workflow.
- **Private seller documents.** Verification files use signed access through a
  private storage bucket. This protects documents but makes seller review
  depend on the storage provider being available.
- **External scheduled jobs.** GitHub Actions calls protected cron endpoints
  outside the web process. This keeps jobs independent of server
  uptime, but hosted schedules can slip; handlers must tolerate delayed and
  repeated calls.
- **Data export and deletion.** Customers can request either, while payment,
  order, and consent records may need to be retained. Automated cleanup remains
  off until legal and accounting requirements are confirmed.

### Architecture

```mermaid
flowchart LR
    U[Customer / Seller / Rider / Admin] --> W[React web app]
    W -->|HTTPS and HttpOnly session cookie| A[Render Express API]
    A --> D[(PostgreSQL)]
    A --> S[Supabase Storage]
    A --> P[bKash / SSLCOMMERZ]
    A --> G[Groq AI]
    A --> E[Resend email]
    J[GitHub Actions schedules] -->|Cron secret| A
```

### Delivery pipeline

```mermaid
flowchart LR
    PR[Pull request] --> CI
    subgraph CI [CI on every push]
        V[validate<br/>lint, tests, build,<br/>bundle budget, audit,<br/>secret scan]
        E[e2e<br/>Playwright]
        A[accessibility<br/>axe, Lighthouse]
    end
    CI --> M[Merge to main]
    M --> D
    subgraph D [Deploy workflow, one environment at a time]
        P[Preflight<br/>CI green for this commit,<br/>Render settings,<br/>a live deploy to roll back to] --> G[Database guard<br/>right project?]
        G --> MIG[Run migrations]
        MIG --> R[Render deploy]
        R --> S[Readiness smoke test<br/>/api/ready]
        S -->|fails| RB[Roll back]
    end
    D --> ST[(Staging)]
    D -->|required reviewer approves| PR2[(Production)]
```

Deploys are dispatched from the branch named after the target (`staging` or
`production`), never run on their own, and the production environment waits for
a reviewer. The database guard compares the project reference inside the
connection string with the one configured for that environment, and refuses to
migrate if they differ, so a staging secret pasted into production fails before
anything changes. The service settings each environment needs are listed in the
[Render settings checklist](./docs/render-service-settings.md).

### Scheduled jobs

| Job | When (UTC) | What it does |
| --- | --- | --- |
| Expire orders and send refunds | Every 5 minutes | `/api/cron/expire-orders` expires unpaid online orders; `/api/cron/refunds` sends queued refunds to the gateway and polls them |
| Settle rider payroll | Daily, 00:00 | `/api/riders/payroll/settle` |
| Payment reconciliation | Daily, 20:00 | Compares payments with the gateway and records findings |
| Database backup | Daily, 20:00 | Backs up the database |
| Production schema watch | Daily, 03:17 | Compares the live schema with one built from the migration files |
| Storefront performance | Mondays, 03:17 | Measures first-product-card time on an emulated phone |

GitHub Actions calls the protected endpoints with a shared secret, outside the
web process, so jobs do not depend on the server being up. Hosted schedules can
run late, so every handler tolerates delayed and repeated calls. Configure the
secrets `APP_URL` (the API origin) and `CRON_SECRET`; use a host-provided
scheduler when timing matters.

## Get started

### Requirements

- Node.js 22
- Docker Desktop with Compose, or PostgreSQL 16 already running locally

### Install

```sh
git clone https://github.com/Kairo-2081/ShopNiro.git
cd ShopNiro
npm ci
```

To start a local PostgreSQL 16 database with Docker Compose:

```sh
docker compose up -d db
```

Copy `.env.example` to `.env` (`Copy-Item .env.example .env` in PowerShell).
The example is preconfigured for the local Compose database. Set
`NODE_ENV=development` and replace `JWT_SECRET` with a unique random value of
at least 32 characters. Generate one with:

```sh
node -e "console.log(require('node:crypto').randomBytes(64).toString('hex'))"
```

Apply migrations and start the app:

```sh
npm run migrate
npm run dev
```

The app starts at `http://localhost:3000` by default. To seed a fresh
development database, set `SEED_ON_START=true` and provide unique
`SHOPNIRO_SEED_ADMIN_PASSWORD`, `SHOPNIRO_SEED_SELLER_PASSWORD`, and
`SHOPNIRO_SEED_CUSTOMER_PASSWORD` values (at least 16 characters each).
Seeding is disabled by default and must never be enabled in production.

Never commit `.env` or use development credentials in production. Do not point
tests at production or shared customer data.

### Environment variables

| Variable(s) | When needed | Purpose |
| --- | --- | --- |
| `NODE_ENV` | Always | Set explicitly to `development`, `test`, or `production`. |
| `DATABASE_URL` | Always | PostgreSQL connection for the API. |
| `SHOPNIRO_ENV` | Deployed services | `staging` or `production`; a deployed server will not start without it. |
| `PAYMENT_MODE` | Staging | `sandbox-demo` on staging; production must not use it. |
| `FRONTEND_URL` or `SHOPNIRO_PUBLIC_URL` | Deployed services | An HTTPS origin with no path or trailing slash. |
| `JWT_SECRET` | Always | Signs session tokens; minimum 32 characters. |
| `CRON_SECRET` | Production and scheduled jobs | Authorizes protected scheduler requests. |
| `SSLCOMMERZ_STORE_ID`, `SSLCOMMERZ_STORE_PASSWORD`, `SSLCOMMERZ_IPN_TOKEN` | Production online payments | Gateway credentials and callback verification. |
| `SSLCOMMERZ_IS_SANDBOX` | Production online payments | Must be `false` with live credentials. |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Storage features | Server-side storage access; never expose the service-role key to the browser. |
| `GROQ_API_KEY` | AI features | Enables the AI assistant and AI-assisted tools. |
| `RESEND_API_KEY`, `SHOPNIRO_FROM_EMAIL`, `SHOPNIRO_PUBLIC_URL` | Email delivery | Enables welcome and password-recovery emails; configure a verified sender. |
| `SHOPNIRO_SUPPORT_EMAIL` | Optional | Support-request notification recipient. |
| `VITE_API_URL` | Separate frontend hosting | API origin used by the browser build. |
| `ONLINE_PAYMENTS_ENABLED` | Optional | Set to `false` to disable new online payment sessions while keeping cash on delivery available. |

This is a summary, not the complete configuration. See
[`.env.example`](./.env.example), the
[deployment guide](./README-DEPLOY.md) and the
[Render settings checklist](./docs/render-service-settings.md). The payment simulator is restricted to
development and test environments.

### Tests

Use an isolated, disposable PostgreSQL database and apply migrations before
running database-backed tests.

```sh
npm test
npm run lint
npm run build
npm run e2e
npm run test:a11y -- --project=desktop
```

CI provisions a temporary PostgreSQL 16 database and runs validation, browser,
and accessibility checks. Browser tests use the built-in payment simulator,
not a real gateway. Payment latency and idempotency benchmarks are available
with `npm run bench:payments`; see [`docs/benchmarks.md`](./docs/benchmarks.md).
The storefront's load time on an emulated mid-range phone is measured with
`npm run perf:storefront` and profiled with `npm run perf:profile`; see
[`docs/performance.md`](./docs/performance.md).

### Useful commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the API and the web app with live reload |
| `npm run build` / `npm start` | Builds the app, then serves the production build |
| `npm run lint` | Type-checks the whole project (`tsc --noEmit`) |
| `npm test` | Runs the Node test suite against `DATABASE_URL`; the two payment database files run first, one at a time |
| `npm run e2e` | Runs the Playwright browser tests |
| `npm run test:a11y` | Runs the axe accessibility suite |
| `npm run migrate` / `migrate:status` | Applies numbered migrations / shows which are applied |
| `npm run migrate:drift` | Compares a database with the one the migrations would build |
| `npm run perf:storefront` / `perf:profile` | Measures and profiles the storefront's load time on an emulated phone |
| `npm run bench:payments` | Payment latency and idempotency benchmark against a stub gateway |
| `npm run bench:checkout` | Concurrent checkout test: no oversell, no duplicate order or tracking IDs |
| `npm run docs:schema` | Regenerates [`docs/schema.md`](./docs/schema.md) from a migrated database |
| `npm run readme:screens` | Regenerates the interface screenshots in this README from a throwaway local database |

### Documentation map

| If you want to… | Read |
| --- | --- |
| Call or extend the API | [`docs/api.md`](./docs/api.md) |
| Understand the data | [`docs/database-design.md`](./docs/database-design.md), [`docs/erd.md`](./docs/erd.md) and the generated [`docs/schema.md`](./docs/schema.md) |
| See how payments, refunds and payouts run | [`docs/flows.md`](./docs/flows.md) and [`docs/payouts.md`](./docs/payouts.md) |
| Check performance and payment benchmarks | [`docs/performance.md`](./docs/performance.md), [`docs/benchmarks.md`](./docs/benchmarks.md) |
| Deploy to staging or production | [`README-DEPLOY.md`](./README-DEPLOY.md), the [Render settings checklist](./docs/render-service-settings.md) and the [rehearsal record](./docs/deployment-rehearsal.md) |
| Run an operational task | [Runbooks](./docs/runbooks/README.md) |
| Know what must be true before launch | [Launch checks](./docs/launch-checks/README.md) |
| See the open legal questions | [`docs/legal-review.md`](./docs/legal-review.md) |

### Project layout

```text
src/
  components/         React UI, split by role: admin/ seller/ rider/ customer/
                      storefront/ tracking/ payment/ support/ chat/ landing/ legal/
  lib/                API client, i18n (English and Bangla), shared helpers
server/
  routes/             20 *.routes.ts modules, mounted in index.ts
  middleware/         auth, CSP, compression, validation, the public-route allowlist
  services/           payments, gateway, reconciliation, email, storage
  config/             runtime assertions that refuse unsafe configuration
db/migrations/        12 numbered, roll-forward-only PostgreSQL migrations
e2e/                  Playwright browser tests and the order-journey story
tests/                Node test-runner unit and database integration tests
scripts/              migrations, schema and drift checks, perf tools, doc generators
docs/                 API, data model, flows, performance, launch checks, runbooks
.github/workflows/    CI, deploy, rollback, migrate, backup, reconcile, scheduled jobs
android/              Capacitor Android project
electron/             Desktop application wrapper
```

## Project status and next steps

- **Legal review:** Legal copy, business disclosures, and retention decisions
  are provisional and still need qualified Bangladesh legal and accounting
  review. See the [legal review checklist](./docs/legal-review.md).
- **Evidence still missing:** the screens above are sample data from a local
  database. Still to add: a capture of the AI assistant answering a real query,
  and a 60–90 second order walkthrough recorded from staging.
- **Before real money moves:** a real-phone check of the storefront, a
  screen-reader pass, and one controlled low-value live payment with a refund.
  The checklists are in [`docs/launch-checks`](./docs/launch-checks/README.md).
- **Demo access:** Publish customer, seller, and rider demo accounts only after
  the owner provisions and verifies them. Never publish admin credentials.
- **Operations:** Verify the staging and production payment modes and complete
  the independent deployment/rollback rehearsal in the
  [deployment guide](./docs/deployment-rehearsal.md).

### AI-tool use

AI coding tools were used for implementation and documentation assistance.
Generated suggestions were reviewed and tested; the project maintainers remain
responsible for understanding and explaining the authentication, payment, and
data-handling code.

## License

MIT. See [LICENSE](./LICENSE).
