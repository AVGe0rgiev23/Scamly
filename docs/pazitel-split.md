# „Scamly Пазител“: work split for Alex and Roberta (1 Dec)

One feature, two branches, so you can both work on it at the same time without blocking each other. Full technical design: `BUILD_PLAN.md` section 5c. Idea reference: `IDEAS.md` #22.

**Update, 1 Dec: both branches are merged into `main`.** Everything below is now on `main`; Roberta just needs `git pull origin main`. The branches (`feature/pazitel-backend`, `feature/pazitel-android`) still exist on GitHub if either of you wants to look back at the original, separate history, but there is no more need to work on them.

**Important — PZ-05 through PZ-09 are an *unverified* starting skeleton.** Alex's Claude Code session wrote the whole Android app (`android-pazitel/`) by hand, with no Android SDK or Gradle available to actually build or run it. It is a careful first draft, not tested code — unlike the backend (PZ-01…PZ-04), which really was built and tested before being merged. **Roberta's very first step is opening `android-pazitel/` in Android Studio and getting it to build**, before writing anything new. Exactly what to check, in what order: `android-pazitel/README-ANDROID.md`.

---

## What we're building, in one sentence

A small Android app that notices the phone starts ringing, decides if the number is hidden / already reported / just not in her contacts, shows her a banner either way, and — except for ordinary unknown numbers more than once every 10 minutes — silently tells the family too, with no tap from her.

## Why two branches work here, without getting in each other's way

- **Nobody needs to wait for the other to start.** Roberta's permissions screen, call listener and banner don't need a working backend yet — she can build and test them with fake answers first.
- **Only two small things connect the two halves:** one endpoint that answers "has this number been reported, and how many times", and one endpoint that says "tell the family about this ring". Everything else is independent.
- **The shared planning docs** (`BUILD_PLAN.md`, `IMPLEMENTATION_PLAN.md`, this file) live only on the backend branch, so Roberta's branch never touches the same lines of the same files — no merge conflicts when both branches come back together later.

---

## Alex — `feature/pazitel-backend`

| Task | What it is | Done when |
|---|---|---|
| **PZ-01** | `POST /api/pazitel/lookup-number`: the phone sends a number, the server hashes it (same method the report form already uses) and answers how many *approved* reports match. Never stores or logs the raw number. | Unit + route tests pass; a wrong/missing number is rejected cleanly |
| **PZ-02** | `POST /api/pazitel/ring-alert`: the phone sends which tier just rang (`hidden` / `reported` / `unknown`). The server pushes a Bulgarian message to every family member with an account. Only the `unknown` tier is rate-limited (once per protected person per 10 minutes) — `hidden` and `reported` always go through. | Unit + route tests pass, including the rate limit |
| **PZ-03** | Both endpoints reuse the **existing paired-device session** (the same cookie the web app already gets from pairing) — no new login system. | Confirmed in the route tests: calling as `family` or as a guest is refused |
| **PZ-04** | Update the shared docs on this branch: `HOW_IT_WORKS.md`, `WHY_WE_CHOSE.md`, `security.md`, one `CHANGES.md` line. | Docs describe exactly what PZ-01/PZ-02 do |

**Roughly 1 day.** None of it touches a database migration — no new table, just two new routes and one new reusable query.

## Roberta — `feature/pazitel-android` (with Codex)

A new, separate Android Studio project — it doesn't touch any of the existing Next.js code, so it can't break `npm run check` or the build for the rest of the site.

| Task | What it is | Done when |
|---|---|---|
| **PZ-05** | New Android project (Kotlin). Ask once for the phone permissions: `READ_PHONE_STATE`, `READ_CALL_LOG`, and "draw over other apps". A simple setup screen. | Builds and runs on a real phone; permissions are granted once |
| **PZ-06** | Sign the app in by reusing our **existing pairing flow**: call `POST /api/pairing/redeem` with the same 6-digit code the web pairing screen already makes, and keep the cookies it returns. | A real pairing code from the family dashboard signs the Android app in |
| **PZ-07** | A background listener for the phone ringing. Classify it: her contact (do nothing) / hidden caller ID / not in contacts (check PZ-01, else fall back to "unknown" if offline or slow). | Tested with three real test calls: from a saved contact, from a withheld number, from an unsaved number |
| **PZ-08** | The banner over the ringing screen, three versions (text is finalized in `BUILD_PLAN.md` section 5c), with the pre-warning line on every one. Tapping it opens our installed PWA. | Shows correctly for all three tiers on a real phone |
| **PZ-09** | Call `POST /api/pazitel/ring-alert` right after classifying (fire-and-forget; don't block the banner on it). | A family member's phone gets the push during a real test call |

**Roughly 2–3 days**, since it's a new stack neither of you has used in this project. **PZ-05 through PZ-08 don't need the backend at all** — only PZ-09 does, and only at the very end.

---

## The one thing you need to coordinate on

~~Vercel only auto-deploys pushes to `main`, not feature branches...~~ **No longer an issue: both branches are merged, so the live site already has PZ-01/PZ-02. PZ-09 can be tested against the real, live backend as soon as the Android app builds.**

## When both branches are ready
Tell me and I'll run the full checks on each, then merge — same as every other merge so far, nothing pushed to `main` without you saying so.
