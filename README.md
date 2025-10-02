# IPTV (Next.js Pages Router) — Full Site
Full website (Pages Router) with:
- Home, Channels, VOD, Watch, Pricing, Account
- Stripe Checkout (+7-day trial if eligible), Stripe Customer Portal
- Mongo models & webhooks (sync subscription status)
- Split components (Navbar, Footer, Cards, Grids)
- Unit tests for entitlement & filters

## Quick Start
1) Copy `.env.example` → `.env.local` and fill values.
2) `npm i`
3) `npm run test`
4) `npm run dev` → http://localhost:3000

### Webhooks
Set `http://localhost:3000/api/stripe/webhook`
Enable: checkout.session.completed, customer.subscription.created|updated|deleted
