# Skinet API contract (for the frontend)

Base URL: `https://localhost:5001/api`

- CORS allows `http://localhost:4200` and `https://localhost:4200` **with credentials**.
- Login uses an **HttpOnly cookie** (like IdentityApp). Angular must send every request with
  `withCredentials: true` (best done once in an HTTP interceptor), or the cookie is never sent.
- JSON property names are **camelCase**.

## How to run the backend

```bash
docker compose up -d          # SQL Server (1433) + Redis (6379)
cd API && dotnet run          # https://localhost:5001
```

On first start the API creates the database and seeds: 18 products, 4 delivery methods,
roles `Admin` / `Customer`, and an admin user `admin@test.com` / `Pa$$w0rd`.

---

## Error shapes

| Status | When | Body |
|---|---|---|
| 400 | Bad request | `"some message"` (plain string) **or** a validation error (below) |
| 400 | Validation failed | `{ "title": "...", "status": 400, "errors": { "Email": ["..."], ... } }` |
| 401 | Not logged in / wrong login | empty |
| 403 | Logged in but not allowed (e.g. not Admin) | empty |
| 404 | Not found | `{ "type": "...", "title": "Not Found", "status": 404 }` |
| 500 | Server crashed | `{ "statusCode": 500, "message": "...", "details": "stack trace (dev only)" }` |

Test them with the Buggy endpoints:
`GET /buggy/notfound` · `GET /buggy/badrequest` · `GET /buggy/unauthorized` · `GET /buggy/internalerror` ·
`POST /buggy/validationerror` (send `{}`) · `GET /buggy/secret` (login needed) · `GET /buggy/admin-secret` (Admin needed)

---

## Products

### `GET /products` — paged product list
Query params (all optional):

| Param | Example | Notes |
|---|---|---|
| `pageIndex` | `1` | default 1 |
| `pageSize` | `6` | default 6, max 50 |
| `brands` | `Angular,React` | comma separated |
| `types` | `Boards,Hats` | comma separated |
| `sort` | `name` / `priceAsc` / `priceDesc` | default `name` |
| `search` | `board` | searches product name |

Response:
```json
{
  "pageIndex": 1,
  "pageSize": 6,
  "count": 18,
  "data": [
    {
      "id": 1,
      "name": "Angular Speedster Board 2000",
      "description": "Lorem ipsum ...",
      "price": 200.00,
      "pictureUrl": "/images/products/sb-ang1.png",
      "type": "Boards",
      "brand": "Angular",
      "quantityInStock": 10
    }
  ]
}
```
`count` is the total number of matching products (use it for the paginator), not the page length.

> `pictureUrl` is a path on the **frontend**. The images live in the course repo under
> `client/public/images` — copy that folder into your `client/public/images`.

### `GET /products/{id}` — one product
Returns a single product object (same shape as above). `404` if it doesn't exist.

### `GET /products/brands` → `["Angular","NetCore","React","Redis","Typescript","VS Code"]`
### `GET /products/types` → `["Boards","Boots","Gloves","Hats"]`

### Admin only (role `Admin`)
- `POST /products` — body: product without `id` → `201` + created product
- `PUT /products/{id}` — body: full product including `id` → `204`
- `DELETE /products/{id}` → `204`

---

## Cart (stored in Redis, no login needed)

The **frontend creates the cart id** (e.g. `crypto.randomUUID()`) and keeps it in `localStorage`.

### `GET /cart?id={cartId}`
Returns the cart, or an empty cart `{ "id": "...", "items": [] }` if it doesn't exist yet.

### `POST /cart` — create or replace the whole cart
```json
{
  "id": "c1b2...",
  "items": [
    {
      "productId": 1,
      "productName": "Angular Speedster Board 2000",
      "price": 200,
      "quantity": 2,
      "pictureUrl": "/images/products/sb-ang1.png",
      "brand": "Angular",
      "type": "Boards"
    }
  ],
  "deliveryMethodId": null,
  "clientSecret": null,
  "paymentIntentId": null,
  "coupon": null
}
```
Response: the saved cart (same shape). Carts expire after 30 days.

### `DELETE /cart?id={cartId}` → `200`, empty body

---

## Account (ASP.NET Identity, cookie based)

### `POST /account/register`
```json
{ "firstName": "Bob", "lastName": "Bobbity", "email": "bob@test.com", "password": "Pa$$w0rd" }
```
`200` empty body on success. On failure `400` validation error, e.g. `errors.PasswordRequiresDigit`, `errors.DuplicateUserName`.
Password rules: 6+ chars, uppercase, lowercase, digit, symbol.

### `POST /login?useCookies=true`
```json
{ "email": "bob@test.com", "password": "Pa$$w0rd" }
```
`200` empty body + sets the auth cookie. `401` if wrong. **Don't forget `?useCookies=true`.**

### `POST /account/logout` (login needed) → `204`

### `GET /account/user-info`
- Not logged in → `204` (no body)
- Logged in →
```json
{
  "firstName": "Bob",
  "lastName": "Bobbity",
  "email": "bob@test.com",
  "address": { "line1": "...", "line2": null, "city": "...", "state": "...", "postalCode": "...", "country": "..." },
  "roles": "Admin"
}
```
`address` can be `null`. `roles` is a string (or `null` for normal users).

### `GET /account/auth-status` → `{ "isAuthenticated": true }`
Handy for route guards.

### `POST /account/address` (login needed) — create or update the user's address
Body: `{ "line1", "line2"?, "city", "state", "postalCode", "country" }` → returns the saved address.

---

## Payments & checkout

### `GET /payments/delivery-methods`
```json
[{ "id": 1, "shortName": "UPS1", "deliveryTime": "1-2 Days", "description": "Fastest delivery time", "price": 10.00 }]
```

### `POST /payments/{cartId}` (login needed) — create/update the Stripe payment intent
Returns the cart with `paymentIntentId` and `clientSecret` filled in. Use `clientSecret` with Stripe.js in Angular.
**Needs Stripe keys configured on the backend** (see below), otherwise it returns `500`.

### `GET /coupons/{code}` — check a promo code
`200` → `{ "name", "amountOff", "percentOff", "promotionCode", "couponId" }`, or `400 "Invalid voucher code"`.
Also needs Stripe keys.

### `POST /payments/webhook`
Called by **Stripe**, not by Angular. When payment succeeds the backend marks the order paid and sends a SignalR message (see below).

---

## Orders (login needed)

### `POST /orders` — create an order after Stripe confirms the card
```json
{
  "cartId": "c1b2...",
  "deliveryMethodId": 1,
  "shippingAddress": { "name": "Bob Bobbity", "line1": "...", "line2": null, "city": "...", "state": "...", "postalCode": "...", "country": "..." },
  "paymentSummary": { "last4": 4242, "brand": "visa", "expMonth": 12, "expYear": 2030 },
  "discount": 0
}
```
Returns the created order. `400` if the cart has no payment intent yet.

### `GET /orders` — the logged-in user's orders → array of `OrderDto`
### `GET /orders/{id}` → one `OrderDto` (`404` if not yours)

`OrderDto`:
```json
{
  "id": 1,
  "orderDate": "2026-11-12T10:00:00Z",
  "buyerEmail": "bob@test.com",
  "shippingAddress": { "name": "...", "line1": "...", "line2": null, "city": "...", "state": "...", "postalCode": "...", "country": "..." },
  "deliveryMethod": "Fastest delivery time",
  "shippingPrice": 10.00,
  "paymentSummary": { "last4": 4242, "brand": "visa", "expMonth": 12, "expYear": 2030 },
  "orderItems": [{ "productId": 1, "productName": "...", "pictureUrl": "...", "price": 200.00, "quantity": 2 }],
  "subtotal": 400.00,
  "discount": 0,
  "total": 410.00,
  "status": "Pending",
  "paymentIntentId": "pi_..."
}
```
`status`: `Pending` · `PaymentReceived` · `PaymentFailed` · `PaymentMismatch` · `Refunded`

---

## Admin (role `Admin`)

- `GET /admin/orders?pageIndex=1&pageSize=10&status=PaymentReceived` → paged `OrderDto` list (same paging shape as products)
- `GET /admin/orders/{id}` → `OrderDto`
- `POST /admin/orders/refund/{id}` → refunds via Stripe, returns updated `OrderDto`

---

## SignalR (live notifications)

- Hub URL: `https://localhost:5001/hub/notifications` (login needed, uses the same cookie: `withCredentials: true`)
- Event: `OrderCompleteNotification` → payload is an `OrderDto`, sent when Stripe confirms the payment.

---

## Stripe keys (backend setup, needed for payments/coupons)

Create a free Stripe account → test mode → Developers → API keys, then from the `API` folder:

```bash
dotnet user-secrets set "StripeSettings:SecretKey" "sk_test_..."
dotnet user-secrets set "StripeSettings:WhSecret" "whsec_..."
```
The **publishable** key (`pk_test_...`) goes in the Angular environment file. The webhook secret comes from
`stripe listen --forward-to https://localhost:5001/api/payments/webhook` (Stripe CLI).
