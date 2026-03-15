# NovaStore - Modern E-commerce with Next.js 14

## Project Overview
NovaStore is a production-ready frontend ecommerce architecture built with Next.js App Router, Tailwind CSS, Zustand, and modular service layers.

## Tech Stack
- Next.js 14 (App Router)
- React 18
- JavaScript
- Tailwind CSS 3.4
- Zustand
- Jest + React Testing Library

## Installation
```bash
npm install
npm run dev
```

## Folder Structure
- `src/app` - routes and layouts
- `src/components` - UI modules
- `src/context` - provider wrappers
- `src/hooks` - Zustand hooks
- `src/services` - API-ready service layer
- `src/data` - mock data files
- `src/utils` - pure utilities
- `src/styles` - global design system

## Features
- Fully responsive UI
- Shop with search and pagination
- Product details with dynamic metadata
- Cart and wishlist persistence
- Multi-step checkout flow
- Coupon validation and discount calculations
- Order generation, tracking, and cancellation
- Guest checkout support with tracking token
- Email service placeholders for SMTP integration

## Future Backend Integration Guide
1. Replace JSON-backed services with HTTP calls in `apiClient.js`.
2. Move order and coupon usage persistence to backend DB.
3. Integrate Stripe/Razorpay/PayPal services from `src/services/payments`.
4. Connect auth pages to real auth provider.

## Deployment
Optimized for Vercel deployment with standard Next.js build flow.
