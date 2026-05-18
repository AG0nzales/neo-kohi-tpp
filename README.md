# Neo Kohi — Business Landing Page

A static business landing page for **Neo Kohi**, a specialty coffee brand based in Davao City, Philippines. Built with React, TypeScript, and Vite.

## Overview

This is a **landing page only** — not a full web application. It showcases the brand, story, values, featured coffees, and blog highlights in a single-page layout inspired by [Progeny Coffee](https://progenycoffee.com).

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** — build tool and dev server
- **Tailwind CSS** — installed but not used for styling (all styles are plain CSS)
- **Google Fonts** — Open Sans, Inter, Playfair Display

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
  components/
    Navbar/           — Fixed navigation bar
    Hero/             — Full-height hero section
    FullWidthImage/   — Reusable full-width image section
    About/            — Brand story with social links
    Values/           — Three-column values grid
    Pillars/          — Quality, Impact, Sustainability, Service
    Blog/             — Blog post highlights with marquee
    Products/         — Featured coffee product cards
    Footer/           — Footer with links and contact
  App.tsx             — Main layout composing all sections
  index.css           — Global styles and Tailwind import
  main.tsx            — Entry point
```

## Deployment

This project is configured for deployment on **Vercel**. A `vercel.json` is included for proper SPA routing. The build output goes to the `dist/` directory.

## License

Private — All rights reserved.
