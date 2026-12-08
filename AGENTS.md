# AGENTS.md — Playlist Archives

Playlist Archives: a web app for archiving and browsing playlists from Spotify and Apple Music. It scrapes playlist metadata (title, curator, cover image) from Open Graph tags and stores it in Supabase.

## Commands

```bash
npm run dev             # localhost:3000
npm run lint            # ESLint
npm run format          # Prettier
npm run format:check    # what CI runs
npm run type-check      # tsc --noEmit
npm run prisma:migrate  # Prisma migrate dev
npm run build           # production build
```

## Conventions

- **Commits:** one short lowercase sentence about why. No `feat:` prefixes. `&` for and, `w/` for with.
- **Branches:** `TS-<id>/<slug>` from `develop`, where `TS-<id>` is the ticket's Task ID in the Notion Project Plan and the slug is 2–3 lowercase words, e.g. `TS-115/fix-links`. No ticket yet? Create one first. Never commit to `main`.
- **PRs** go into `develop` (staging). `main` is production.
- **Deploy:** a PR from `develop` into `main` titled `Deploy to prod (M/D)`, then a PR from `main` into `develop` titled `Sync w/ main (M/D)`.
- **PR titles:** a short Title Case headline.
- **Lint & format:** ESLint, Prettier and CI come from [`@everyonesradio/config`](https://github.com/everyonesradio/config). Repo-specific rules go in the options in `eslint.config.mjs`.

## Notion is the project brain

The plan for Playlist Archives lives in Notion: [Playlist Archives](https://app.notion.com/p/430a631088a48134b6dcece273ebaf25). It holds what the project is, the roadmap, decisions, docs and what needs a person. The rules are in [How we run projects](https://app.notion.com/p/430a631088a48140aa61d205d325b057).

- When a change alters the roadmap, a decision, what the product does or its status, update the Notion page in the same session: the date in the Now box, Roadmap, Decisions and Needs a person.
- Link GitHub issues and PRs from Notion; don't copy them.
- No Notion access? Say so in the PR body and list what the page needs.
- Clients, partnerships and money stay in Notion, never in this repo.
