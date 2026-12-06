# Course guide — what to skip, what to build

Course: *Learn to build an e-commerce app with .Net Core and Angular* (Neil Cummings, updated for .NET 10 / Angular 21).

The **backend is already built** (API / Core / Infrastructure). Skip the backend lectures (or just watch them)
and build every frontend lecture yourself. Endpoints you'll call: [api-contract.md](api-contract.md).

Legend: ⏭️ skip (backend, already done) · 🛠️ build (frontend) · 🔀 mixed · 👀 watch only

| # | Section | What to do |
|---|---|---|
| 1 | Introduction | 👀 Watch (setup) |
| 2 | API Basics | ⏭️ Skip |
| 3 | API Architecture | ⏭️ Skip |
| 4 | The specification pattern | ⏭️ Skip |
| 5 | Sorting, Filtering, Searching & Pagination | ⏭️ Skip |
| 6 | Error handling on the API | ⏭️ Skip |
| 7 | Angular Setup | 🛠️ Build — skip "Creating the angular project" (already exists in `client/`) |
| 8 | Angular Basics | 🛠️ Build |
| 9 | Building the User Interface for the shop | 🛠️ Build |
| 10 | Angular Routing | 🛠️ Build |
| 11 | Client side error handling and loading | 🛠️ Build (uses `/api/buggy/...`) |
| 12 | API - Shopping Cart | ⏭️ Skip |
| 13 | Client - Shopping Cart | 🛠️ Build |
| 14 | API - Identity | ⏭️ Skip |
| 15 | Client - Identity | 🛠️ Build |
| 16 | API & Client Checkout | 🔀 Skip lectures 2–5 (delivery methods, Stripe setup, payment intent, payment controller). Build from "Checkout page layout" on. Needs Stripe keys. |
| 17 | API - Orders | ⏭️ Skip |
| 18 | Orders & Payments | 🔀 Skip "Adding a webhook endpoint…" and "Adding SignalR to the API". Build the rest (Stripe CLI webhook test is worth doing). |
| 19 | Publishing to Azure | 🔀 Optional — at the end |
| 20 | The Coupon Challenge | 🔀 Backend done — build only the coupon UI |
| 21 | Role based authorization | 🔀 Skip the first 6 lectures (roles, admin controller, refund). Build from "Creating the admin components" on. |
| 22 | Performance | 🔀 Skip the caching lectures. Build "Lazy loading in angular". |
| 23 | Updating to .Net 9, Angular 20, Tailwind 4 | 🔀 Skip .NET lecture, watch the Angular/Tailwind ones |
| 24 | Updating to .Net 10, Angular 21 + Zoneless | 🔀 Skip .NET lecture (backend already on .NET 10), do the Angular ones when ready |
| 25 | Legacy version | — |

## Notes for this project
- Your Angular is **v20**; the course finishes on **v21**. Follow along normally; section 24 shows the upgrade.
- Your styles use **CSS** (`styles.css`); the instructor uses **SCSS**. Swap `.scss` → `.css` when following along.
- Start the backend before lessons that call the API:
  ```bash
  docker compose up -d
  cd API && dotnet run
  ```
- Product images: copy `client/public/images` from the course repo (github.com/TryCatchLearn/skinet) into your `client/public/images`.
