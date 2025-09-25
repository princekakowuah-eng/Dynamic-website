# GlowUp GH — E‑commerce (Ghana, Mobile Money + Cards)

A custom e‑commerce starter tailored for Ghana: product catalog, cart, checkout, and multiple payment integrations:

- **Paystack** (Cards + Mobile Money) — Inline v2 popup via backend initialization
- **Flutterwave** (Cards + `mobilemoneyghana` + USSD) — Checkout modal and direct MoMo charge helper
- **expressPay** (Hosted checkout: Mobile Money & Cards) — token → redirect → query
- **MTN MoMo Open API (Collections)** — direct RequestToPay flow for sandbox testing

> This repo keeps secrets on the **server** and uses **hosted/inline** checkouts to minimize PCI scope. Configure sandbox keys to test end‑to‑end.

## Quick start (local)

```bash
npm i
cp server/.env.example server/.env  # fill with TEST/SANDBOX keys
npm start
# Visit http://localhost:5173
```

## Environment variables (server/.env)

```
PORT=5173

# Paystack
PAYSTACK_SECRET_KEY=sk_test_xxx
PAYSTACK_PUBLIC_KEY=pk_test_xxx
PAYSTACK_CALLBACK_BASE=http://localhost:5173

# Flutterwave
FLW_SECRET_KEY=FLWSECK_TEST-xxx
FLW_PUBLIC_KEY=FLWPUBK_TEST-xxx
FLW_ENCRYPTION_KEY=FLWENC-xxx
FLW_CALLBACK_BASE=http://localhost:5173
# Optional: webhook signature
# FLW_WEBHOOK_HASH=your_webhook_hash

# expressPay (use sandbox endpoint by default)
EXPRESSPAY_MERCHANT_ID=your_merchant_id
EXPRESSPAY_API_KEY=your_api_key
EXPRESSPAY_REDIRECT_URL=http://localhost:5173/success.html
EXPRESSPAY_POST_URL=http://localhost:5173/api/expresspay/postback

# MTN MoMo (Collections)
MTN_MOMO_BASE=https://sandbox.momodeveloper.mtn.com
MTN_MOMO_SUBSCRIPTION_KEY=your_subscription_key
MTN_MOMO_PRIMARY_KEY=your_primary_key
MTN_MOMO_API_USER=your_api_user
MTN_MOMO_API_KEY=your_api_key
MTN_MOMO_TARGET_ENV=sandbox
```

## Docker

```bash
# Build and run
docker build -t glowup-gh .
docker run -it --rm -p 5173:5173 \
  --env-file server/.env glowup-gh
```

## Render (free sandbox) deployment

1. Push this repo to GitHub.
2. Create a new **Web Service** on [Render](https://render.com) using **Docker**.  
3. Add environment variables from `server/.env.example` (use TEST/SANDBOX keys).  
4. Set the **Port** to `5173`. Render will detect the Dockerfile.
5. Once deployed, open the URL and test checkout flows.

For Paystack/Flutterwave, use their **test** keys and sample data. For **MTN MoMo**, follow their Sandbox guide to create subscription keys, API user/key, and run **RequestToPay** flows.

## File structure

```
public/        # Static front-end
server/        # Node + Express API and payment integrations
Dockerfile
render.yaml    # Optional blueprint for Render
```

## Important
- Do not expose secret keys to the browser.
- Always verify transactions on the server before fulfilling orders.
- In production, serve behind HTTPS and lock down webhooks.