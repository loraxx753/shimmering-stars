# Day-2 operator runbook

Handoff for whoever owns `shimmering-stars` after stand-up. You should still
be able to ship from the files in this repo, the tracker habit, and the gates
below.

## Source of truth

| What | Where |
| --- | --- |
| How agents work this repo | [`AGENTS.md`](../AGENTS.md) |
| Deployment | [`DEPLOYMENT.md`](../DEPLOYMENT.md) |
| OAuth setup | [`docs/oauth-setup.md`](oauth-setup.md) (console/env with `astro-server`) |
| Sentry | [`docs/sentry-setup.md`](sentry-setup.md) |
| PostHog | [`docs/posthog-setup.md`](posthog-setup.md) |
| Field reference | [`data/astrology-db/docs/field_reference.md`](../data/astrology-db/docs/field_reference.md) |
| Acceptance language (Gherkin) | [`features/`](../features/) (shared lock; not a Cucumber runner yet) |
| GraphQL backend | `astro-server` (paired under the same `SS` tickets) |

## Ticket → ship → Done

1. Open or pick up a ticket in Jira project `SS` (https://macovin.atlassian.net).
2. Move it to **In Progress**.
3. Branch from fresh `main`.
4. Implement on that branch. Keep feature PRs free of optional Storybook /
   docs / extra tests unless that *is* the ticket.
5. Open a PR into `main`. Wait for CI (see below).
6. Merge when checks are green and review is clean.
7. Comment on the ticket: PR link, merge SHA, what landed, what was not
   included. Move the ticket to **Done**.
8. If the ticket had a parent epic and every child is Done, close the epic too.

Tracking is a byproduct of shipping. Do not hold a feature open for
housekeeping. File Storybook, tests, and docs as their own tickets.

## Local commands

Node 20+. From the repo root:

```bash
npm install
npm run dev              # Vite
npm run lint
npx tsc --noEmit -p .
npm run build
npm run test             # Jest unit
npm run test:e2e         # Playwright (home smoke + WCAG axe); builds first
npm run storybook        # http://localhost:7001
npm run build:storybook
```

E2E serves the production build on port **4174** (avoids Macovin on 4173).
Install browsers once with `npx playwright install chromium` if needed.

Frontend expects `astro-server` GraphQL for chart/auth flows. See
[`.env.example`](../.env.example) and [`README.md`](../README.md).

## What CI means

Workflow: [`.github/workflows/ci.yml`](../.github/workflows/ci.yml).

Runs on every pull request and every push to `main`:

| Check | Command / meaning |
| --- | --- |
| Lint, build, e2e | `npm run lint`, `npm run build`, Playwright e2e (home smoke + WCAG axe on `/`) |
| Storybook build | `npm run build:storybook` |

**Red CI:** do not merge. Fix the failing job on the branch, push, and wait for
green. Local reproduction:

- Lint → `npm run lint`
- Types → `npx tsc --noEmit -p .`
- Build → `npm run build`
- E2e → `npm run test:e2e`
- Storybook → `npm run build:storybook`

Green CI means the gates passed for that commit. It does not replace product
judgment on chart math or copy.

## Deploy

See [`DEPLOYMENT.md`](../DEPLOYMENT.md). Merges to `main` drive the production
frontend deploy for this repo.

## Clean-exit checklist

You own Day-2 when:

- [ ] This GitHub repo is under your org/account (or you have admin on it)
- [ ] Jira `SS` (or your tracker) is yours; the ticket → PR → Done habit is documented
- [ ] GitHub Actions runs without depending on a personal-only secret
- [ ] Hosting and DNS are under your billing
- [ ] `astro-server` and its env (OAuth, GraphQL) are operable without paging the stand-up crew
- [ ] Someone on your side can open a ticket, run the local commands above, and
      read a red CI log without outside help

When those boxes are checked, exit is clean: the rails stay in the files.
