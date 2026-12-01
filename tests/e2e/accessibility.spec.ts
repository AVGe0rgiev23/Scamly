// End-to-end accessibility checks (W4-03): every public guest page, plus one screen
// per role (protected / family / moderator / admin), scanned with axe-core.
//
// Role screens use the SAME /dev/* preview pages the other role-specific specs use
// (they sit behind the server-side role guard in production, so there is no login
// here, exactly like admin.spec.ts / family.spec.ts / moderation.spec.ts). For a
// page with tabs (the admin hub only loads the open tab's data, AdminHub.tsx), this
// checks the tab that is open by default; the other tabs are plain screens built
// from the same primitives and are not scanned separately here.
//
// "wcag2a"/"wcag2aa"/"wcag21aa" are axe's own rule tags for WCAG 2.1 level A/AA —
// the same bar Lighthouse's accessibility score is built on (docs/evidence/).

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const GUEST_PAGES = [
  "/",
  "/kak-raboti",
  "/karta",
  "/karta-za-hladilnik",
  "/signal",
  "/vhod",
  "/registratsia",
  "/svarzhi",
  "/poveritelnost",
  "/offline",
  "/403",
  "/nyama-takava", // a path that does not exist, for the 404 page (not-found.tsx)
];

for (const path of GUEST_PAGES) {
  test(`accessibility: ${path} (guest)`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations, violationSummary(results.violations)).toEqual([]);
  });
}

test("accessibility: /dev/protected (protected person)", async ({ page }) => {
  await page.goto("/dev/protected");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations, violationSummary(results.violations)).toEqual([]);
});

test("accessibility: /dev/family (family, people list)", async ({ page }) => {
  await page.route("**/api/persons", (route) =>
    route.fulfill({
      json: {
        persons: [
          {
            id: "a1000000-0000-4000-8000-000000000001",
            displayName: "Баба Елена",
            districtCode: "BG-16",
            createdAt: "2026-11-01T09:00:00Z",
            isOwner: true,
          },
        ],
      },
    }),
  );
  await page.goto("/dev/family");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations, violationSummary(results.violations)).toEqual([]);
});

test("accessibility: /dev/family/alerts (family, live alerts)", async ({ page }) => {
  await page.goto("/dev/family/alerts");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations, violationSummary(results.violations)).toEqual([]);
});

test("accessibility: /dev/moderator/reports (moderator, the queue)", async ({ page }) => {
  await page.route("**/api/moderation/reports**", (route) =>
    route.fulfill({
      json: {
        reports: [
          {
            id: "c0000000-0000-4000-8000-0000000000a1",
            districtCode: "BG-16",
            scriptType: "police",
            occurredOn: "2026-11-05",
            submittedAt: "2026-11-05T10:00:00Z",
            description: "Обадиха се от „полицията“ за [номер].",
            hasCallerNumber: true,
            sameNumberReports: 3,
            status: "pending",
            reviewedAt: null,
            reviewedByName: null,
            rejectReason: null,
          },
        ],
        nextCursor: null,
      },
    }),
  );
  await page.goto("/dev/moderator/reports");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations, violationSummary(results.violations)).toEqual([]);
});

test("accessibility: /dev/admin (admin, users tab)", async ({ page }) => {
  await page.route("**/api/admin/users", (route) =>
    route.fulfill({
      json: {
        users: [
          {
            id: "a0000000-0000-4000-8000-000000000001",
            displayName: "Анна Админ",
            role: "admin",
            email: "admin@demo.scamly.invalid",
            createdAt: "2026-11-01T10:00:00Z",
            isSelf: true,
          },
        ],
        nextCursor: null,
      },
    }),
  );
  await page.goto("/dev/admin");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations, violationSummary(results.violations)).toEqual([]);
});

// A readable failure message: which rule, on which element, in plain words (axe's
// own `help` text), instead of the raw JSON axe returns.
function violationSummary(violations: { id: string; help: string; nodes: unknown[] }[]): string {
  if (violations.length === 0) {
    return "";
  }
  return violations.map((v) => `${v.id} (${v.nodes.length}×): ${v.help}`).join("\n");
}
