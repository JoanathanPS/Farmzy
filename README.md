# Farmzy

**The buyers come to the farm.** Small orders from hostels, hotels and shops join into one bulk order. The farmer decides whether to meet and sell, and everyone sees where the money goes.

Farmzy is a project and is still being built. It is only software: it doesn't hold stock, deliver or take payments. All orders and prices on the site are examples.

## What works now

- The landing page, with a scroll-driven story of one order
- A bill you can change to see who gets what
- A preview of the farmer's screen in English and Tamil

Still to come: live orders, farmer Places, leftover crops and the database (Neon).

## Run it

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:3000. Other commands: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`.

Built with Next.js, TypeScript, Tailwind CSS and GSAP.

## Where we came from

Farmzy began as a hackathon project with ESP32 soil sensors. That version is kept in the [`hackathonversion`](https://github.com/JoanathanPS/Farmzy/tree/hackathonversion) branch, with its [slides](https://canva.link/tm3pw0pfgxw8cic).
