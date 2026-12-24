# Farmzy

**The buyers come to the farm.** Small orders from hostels, hotels and shops join into one bulk order. The farmer decides whether to meet and sell, and everyone sees where the money goes.

![The Farmzy home page: a farm at dawn, with roads leading to a hostel, a hotel and a shop](docs/farmzy.jpg)

Farmzy is a project, not a business. It is only software: it doesn't hold stock, deliver or take payments. All farms, orders and prices in it are examples.

## What you can do

| Page | What it's for |
|---|---|
| `/` | The story of one order, told as you scroll, and a bill you can change |
| `/demand` | **Buyers** post a crop, a weight and a day. Nearby orders for the same crop join up |
| `/demand/[id]` | One order: who needs it, who can supply it, and the bill for each farm |
| `/farmer` | **Farmers** see bulk orders near them and say *I can supply* or *Not now*. English and Tamil |
| `/helper` | **Middlemen** add their share to the bill before anyone agrees |
| `/leftover` | Extra crop that must sell soon, most urgent first |
| `/place/[slug]` | A farmer's own **Place**, with a link and QR code to share |
| `/v1` | Where we came from: the hackathon version |

There's no sign-up. Only you can see what you add, and it's deleted after a day.

## Run it

You need Node.js 22 or newer and a Postgres database. This project uses [Neon](https://neon.com).

```bash
cd frontend
npm install
cp .env.example .env.local   # then paste your connection string into it
npm run db:migrate           # creates the tables
npm run db:seed              # adds the example farms and orders
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm test` | Tests the pooling and the bill. Needs no database |
| `npm run test:db` | Tests the market rules on your database, then removes its test data |
| `npm run typecheck` | Checks types |
| `npm run lint` | Checks code style |
| `npm run build` | Makes the production build |

## Put it online

On Vercel, set the root folder to `frontend` and add `DATABASE_URL` as an environment variable. Never commit it, and never give it a name that starts with `NEXT_PUBLIC_`, because that would send it to every visitor.

## How it's built

Next.js, TypeScript, Tailwind CSS, GSAP, Drizzle and Neon Postgres.

- [How the market works](docs/how-it-works.md): the rules, the data and the limits
- [Design guide](DESIGN.md): colours, type, layout and motion

## Before real farmers use it

- Ask farmers who buys from them now, what they're paid, how fast, and what goes unsold.
- Have a fluent speaker check the Tamil.
- Check the FSSAI rules and Tamil Nadu's rules on buying directly from farmers.
- Add accounts, and a way to check that buyers are real.

## Where we came from

Farmzy began as a hackathon project with ESP32 soil sensors. That version is kept in the [`hackathonversion`](https://github.com/JoanathanPS/Farmzy/tree/hackathonversion) branch, with its [slides](https://canva.link/tm3pw0pfgxw8cic).

Made by [Joanathan](https://joanathan.in/).
