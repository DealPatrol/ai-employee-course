# The AI Receptionist Agency Playbook

A Next.js course site for agency owners and freelancers who want to set up and sell an AI receptionist to local businesses. The product name, price, and author live in `content/course.config.ts`.

Lessons are MDX in `content/`. The sales page builds the curriculum from those files. Template files live in `content/templates/` and download only after the reader is unlocked.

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
| `NEXT_PUBLIC_CHECKOUT_URL` | For sales | Where the buy button goes (for example a Stripe Payment Link). Set the link's confirmation page to show the access code. This app does not create Stripe products |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | If there is no checkout URL and no waitlist inbox, the buy box shows a "Request access by email" link to this address |
| `COURSE_ACCESS_CODE` | For paid lessons | Server-only code that unlocks `/learn`. Sets an httpOnly cookie for 180 days |
| `WAITLIST_WEBHOOK_URL` | No | HTTPS endpoint that receives waitlist JSON (`name`, `email`, `course`). The waitlist form only shows when this is set and there is no checkout URL |

The buy box uses the first of these that is set: checkout URL, waitlist inbox, contact email. With none set it points visitors to the free lesson. `NEXT_PUBLIC_*` values are read at build time, so redeploy after changing them.

Templates live in `content/templates/` and are served by `app/templates/[file]/route.ts` only to browsers that unlocked the reader.

## Scripts

```bash
npm run dev
npm run lint
npm run build
```

There are 8 modules and 32 lessons.
