# The AI Receptionist Agency Playbook

A Next.js course site for agency owners and freelancers who want to set up and sell an AI receptionist to local businesses. The product name, price, and author live in `content/course.config.ts`.

Lessons are MDX in `content/`. The sales page builds the curriculum from those files. Template downloads live in `public/templates/`.

## Routes

| Path | What it is |
| --- | --- |
| `/` | Sales page: hero, who it is for, curriculum, what's included, author, FAQ, and the $297 display price |
| `/learn` | Lesson index. Module 1 lesson 1 is open. The rest asks for the access code |
| `/learn/[module]/[lesson]` | Lesson reader, sidebar, and local progress |
| `/privacy` | Privacy |
| `/terms` | Terms |
| `/sitemap.xml` | Sitemap |
| `/robots.txt` | Robots |
| `/opengraph-image` | Generated share image (also used as the Twitter image) |

The free lesson is `/learn/business-model/what-you-sell`.

## Environment

Copy `.env.example` to `.env.local`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Absolute URL for metadata, sitemap, and robots. Defaults to `http://localhost:3000` |
| `NEXT_PUBLIC_CHECKOUT_URL` | No | Where the buy button goes. If unset, the sales page shows a waitlist form. This app does not create Stripe products |
| `COURSE_ACCESS_CODE` | For paid lessons | Server-only code that unlocks `/learn`. Sets an httpOnly cookie for 180 days |
| `WAITLIST_WEBHOOK_URL` | No | HTTPS endpoint that receives waitlist JSON (`name`, `email`, `course`). If unset, the form says the signup was not stored |

## Scripts

```bash
npm run dev
npm run lint
npm run build
```

There are 8 modules and 32 lessons.
