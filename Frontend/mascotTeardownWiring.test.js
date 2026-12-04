/* Regression guards for the two mascot animation-teardown bugs the end-to-end check-up surfaced (console errors
   "StudyOwlScene stopped: ... reading 'style'" and an uncaught "... reading 'setAttribute'"). Both come from a passive
   effect's requestAnimationFrame firing after React detaches the SVG refs on unmount but before the cleanup cancels the
   loop. The fix skips a frame whose nodes are already gone. Read as text; the app has no DOM test harness.
   Run with:  node --test Frontend/mascotTeardownWiring.test.js */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { readAppSource } from "./appSource.js";

const app = readAppSource();
const scene = readFileSync(new URL("./StudyOwlScene.jsx", import.meta.url), "utf8");

test("OwlMascot skips a frame when its SVG nodes have detached, before writing to them", () => {
  // The guard must sit before the first per-frame setAttribute ($(\"move\")...).
  const guardAt = app.indexOf('if (!refs.current.move) { rafId = requestAnimationFrame(frame); return; }');
  const firstWriteAt = app.indexOf('$("move").setAttribute(');
  assert.ok(guardAt > 0, "OwlMascot null-ref guard is missing");
  assert.ok(guardAt < firstWriteAt, "the guard must precede the first setAttribute write");
});

test("StudyOwlScene skips a frame when its SVG nodes have detached, before rendering", () => {
  assert.match(scene, /if \(!refs\.current\.far\) return;\s*\n\s*try \{ render\(/);
});

test("the horizontal pill rows carry the scroll-shadow cue", () => {
  // Year selector (Browse) and the subject pills both opt into the cue.
  assert.equal((app.match(/eai-scroll eai-xscroll/g) || []).length >= 2, true);
  assert.match(app, /\.eai-xscroll\{/);
  assert.match(app, /--xscroll-shadow:/);
});
