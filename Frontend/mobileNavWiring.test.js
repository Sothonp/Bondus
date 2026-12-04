/* Guards on how the phone layout is wired: a sticky top bar, a fixed bottom navigation bar with a More sheet, and a
   dashboard that stacks in one column. App.jsx is read as text because the app has no DOM test harness; the choice of
   items is tested in mobileNav.test.js and the real layout was checked in a browser at phone widths.
   Run with:  node --test Frontend/mobileNavWiring.test.js */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { readAppSource, readAppFile } from "./appSource.js";

const read = (name) => (existsSync(new URL(`./${name}`, import.meta.url)) ? readFileSync(new URL(`./${name}`, import.meta.url), "utf8") : "");
const app = readAppSource();
const nav = read("MobileNav.jsx");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const defined = (key) => (app.match(new RegExp(`[\\s,{]${key}:`, "g")) || []).length;
// The app shell is the last function in App.jsx; other components (an accordion) have their own setOpen.
const shellFile = readAppFile("App.jsx");
const shell = shellFile.slice(shellFile.indexOf("export default function App()"));
const dashboardFile = readAppFile("pages/Dashboard.jsx");
const dashboard = dashboardFile.slice(dashboardFile.indexOf("function Dashboard("));

test("the phone layout lives in MobileNav.jsx and App.jsx uses it with the split navigation", () => {
  assert.match(app, /import \{ MobileTopBar, MobileBottomNav \} from "\.\/MobileNav\.jsx";/);
  assert.match(app, /import \{ splitMobileNav \} from "\.\/mobileNav\.js";/);
  assert.match(app, /const mobileNav = splitMobileNav\(navItems\);/);
  assert.match(app, /<MobileTopBar /);
  assert.match(app, /<MobileBottomNav /);
  assert.match(app, /primary=\{mobileNav\.primary\} more=\{mobileNav\.more\}/);
});

test("on a phone the sidebar drawer and its hamburger are gone: the sidebar and desktop header only show on large screens", () => {
  assert.match(app, /<aside className="hidden lg:flex sticky top-0 z-30 h-screen w-64/);
  assert.match(app, /<header className="hidden lg:block sticky top-0 z-10 border-b"/);
  assert.doesNotMatch(shell, /-translate-x-full|setOpen\(|<Menu size/);
  assert.doesNotMatch(shell, /useState\(false\);\s*\n\s*const \[open, setOpen\]/);
});

test("the page leaves room under the fixed bar, including the iPhone home-indicator area", () => {
  assert.match(app, /<main className=\{`eai-main /);
  assert.match(app, /@media \(max-width:1023\.98px\)\{ \.eai-main\{ padding-bottom:calc\(5rem \+ env\(safe-area-inset-bottom\)\) !important; \} \}/);
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1\.0, viewport-fit=cover" \/>/);
});

test("the top bar is sticky, only on phones, with the wordmark logo, the streak and XP pill, the dark toggle and the avatar", () => {
  const bar = nav.slice(nav.indexOf("export function MobileTopBar("), nav.indexOf("function MoreSheet("));
  assert.match(bar, /className="lg:hidden sticky top-0 z-40 border-b"/);
  assert.match(bar, /\{logo\}/);
  assert.doesNotMatch(bar, />Bondus</, "the name is in the wordmark picture, not repeated as text beside it");
  assert.match(bar, /<StreakFlame /);
  assert.match(bar, /<Zap /);
  assert.match(bar, /onClick=\{onToggleDark\}/);
  assert.match(bar, /\{initials\}/);
  // The language switch moved into More; the running-exam chip gets its own strip so it is never lost.
  assert.doesNotMatch(bar, /LangToggle|onToggleLang/);
  assert.match(bar, /\{examChip && /);
});

test("the bottom bar is fixed, translucent and blurred, clear of the home indicator, only on phones", () => {
  const bottom = nav.slice(nav.indexOf("export function MobileBottomNav("));
  assert.match(bottom, /fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t/);
  assert.match(bottom, /backdropFilter: "blur\(12px\)"/);
  assert.match(bottom, /color-mix\(in srgb, var\(--card\) 80%, transparent\)/);
  assert.match(bottom, /paddingBottom: "env\(safe-area-inset-bottom\)"/);
  assert.match(bottom, /aria-current=\{on \? "page" : undefined\}/);
  assert.match(bottom, /moreIsActive\(tab, more\)/);
});

test("the More sheet is a modal dialog that closes on the backdrop, Escape and choosing a page, and holds language and log out", () => {
  const sheet = nav.slice(nav.indexOf("function MoreSheet("), nav.indexOf("export function MobileBottomNav("));
  assert.match(sheet, /role="dialog"/);
  assert.match(sheet, /aria-modal="true"/);
  assert.match(sheet, /e\.key === "Escape"/);
  assert.match(sheet, /document\.body\.style\.overflow = "hidden"/);
  assert.match(sheet, /onClick=\{onClose\}/);
  assert.match(sheet, /onGo\(n\.id\); onClose\(\)/);
  assert.match(sheet, /onClick=\{onToggleLang\}/);
  assert.match(sheet, /onClick=\{onLogout\}/);
  assert.match(sheet, /n\.premium/);
});

test("the new strings exist once in English and once in Khmer", () => {
  for (const key of ["navMore", "moreLanguage"]) assert.equal(defined(key), 2, `${key} should be defined in both languages, found ${defined(key)}`);
});

test("the dashboard puts the streak and level cards in a two-column row before today's exercises", () => {
  assert.match(app, /function StreakStat\(/);
  assert.match(app, /function LevelStat\(/);
  const mobileStats = dashboard.indexOf('grid grid-cols-2 gap-3 lg:hidden');
  assert.ok(mobileStats > 0, "the two-column stats row is missing");
  assert.ok(mobileStats < dashboard.indexOf("<TodaysExercisesCard"), "the stats row must come before today's exercises");
  // Desktop keeps its single combined card.
  assert.match(dashboard, /eai-card p-6 hidden lg:flex flex-col gap-5 justify-center/);
});

test("today's exercises are full-width rows on a phone, each tall enough for Khmer", () => {
  const card = readFileSync(new URL("./TodaysExercisesCard.jsx", import.meta.url), "utf8");
  assert.match(card, /<ul className="eai-todo-list">/);
  assert.match(card, /className=\{`eai-todo-row eai-focus/);
  const row = app.slice(app.indexOf(".eai-todo-row{"), app.indexOf("}", app.indexOf(".eai-todo-row{")));
  assert.match(row, /width:100%/);
  assert.match(row, /min-height:68px/);
  assert.match(row, /padding:14px 16px/);
});

test("the hero's buttons are full width and stacked on a phone", () => {
  assert.match(app, /@media \(max-width:639px\)\{ \.eai-hero-actions\{ flex-direction:column; align-items:stretch; \} \.eai-hero-actions button\{ width:100%; justify-content:center; \} \}/);
});

test("the brand is the 'bondus' wordmark in the sidebar and the phone's top bar, coloured by the theme", () => {
  // Breaks if: the owl-and-text lockup comes back, or the wordmark stops following the theme (it is one white picture used as a mask
  // over var(--ink), so it is dark on light and cream on dark).
  const app = readAppSource();
  assert.match(app, /function BondusWordmark\(\{ height = 28 \}\)/);
  assert.match(app, /<MobileTopBar logo=\{<BondusWordmark height=\{22\} \/>\}/);
  assert.match(app, /<aside[\s\S]{0,600}<BondusWordmark height=\{30\} \/>/);
  assert.doesNotMatch(app, /Bondus \{t\(lang, isUniProfile \? "trackUniversity" : "trackHighschool"\)\}/);
  assert.match(app, /\.eai-wordmark\{[^}]*background:var\(--ink\);[^}]*mask:url\(\/logos\/bondus-wordmark\.png\)/);
  assert.ok(existsSync(new URL("../public/logos/bondus-wordmark.png", import.meta.url)));
});
