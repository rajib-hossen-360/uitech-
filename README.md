# Uitech

A modern gadget and consumer electronics storefront built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

**Live Demo:** https://uitech.vercel.app/

## Features

- **Storefront Home (`/`)** — Sticky navigation header with multi-column mega-menus, live product search, 5-slide hero showcase, collection grids, split featured product cards with variant/quantity controls, 6-column product carousels, blog & review grids, and an interactive slide-over cart drawer.
- **Collections Directory (`/collections`)** — Dedicated paginated collections directory with breadcrumb navigation and direct filtering back to the storefront.
- **Responsive Design** — Adaptive layout across desktop, tablet, and mobile viewports using the `Barlow` typeface.

## Tech Stack

- **Framework:** Next.js 13 (`app/` router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS & custom CSS variables
- **Icons:** Lucide React
- **Package Manager:** pnpm

## Getting Started

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm dev

# Run typechecking
pnpm typecheck

# Build for production
pnpm build
```

Open http://localhost:3000 in your browser after starting the development server.
