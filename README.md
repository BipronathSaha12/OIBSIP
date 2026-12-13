# OIBSIP — Oasis Infobyte Web Development Projects

This repository hosts corporate-grade MERN stack deliverables for the **Oasis Infobyte (OIBSIP)** Web Development & Designing program.

## Projects

### 1. [MOJO Pizza - 2X Toppings (Level 3 Full-Stack Platform)](./WebDev-L3-PizzaDelivery/README.md)
Production-grade MERN Stack Pizza Delivery, Kitchen Token & Inventory Management platform featuring:
- **Customer Storefront & 4-Step Custom Pizza Builder:** Real studio food photography across 8 signature pizzas, custom logo/favicon, category & search filters, and live pricing.
- **Enterprise Auth & Transactional Email:** `bcryptjs` + JWT + strict RBAC, SHA-256 verification/reset tokens, 60s per-email cooldown, Resend HTTPS API + pooled SMTP relay (Brevo/SES/Gmail) + Ethereal dev inbox.
- **Server-Authoritative Razorpay Checkout:** Integer paise pricing, `crypto.timingSafeEqual` HMAC-SHA256 verification, raw-body webhooks, gateway payment cross-checks, and local Razorpay sandbox simulator for PAN-free development.
- **Atomic Inventory & `node-cron` Alerts:** Conditional `$inc` stock deduction inside MongoDB transactions, low-stock email alerts with `lowStockAlertSent` spam guard, and automatic re-arming on restock.
- **Real-Time Tracking, Kitchen Tokens, Green Signal & Reviews:** Socket.io 4-stage live progress (`Order Received` → `In Kitchen` → `Sent to Delivery` → `Delivered`), admin approval issuing `kitchenToken` + printable `receiptNumber`, **Delivered Green Signal**, and verified post-delivery 5-star reviews.
- **High-Scale Database & DevOps Ready:** MongoDB connection pooling (`maxPoolSize: 100`), compound/sparse indexes, 5s TTL catalog caching, paginated order queries, Postman simulation suite, and Vercel/Render deployment configs.

---

## Repository Hygiene
- All `.env` secret files, `node_modules/`, `dist/`, and local `.mongo-data/` directories are excluded via [.gitignore](./.gitignore); see `.env.example` files for required configuration templates.
