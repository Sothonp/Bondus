/* Test helper (not a test). The app's screens used to live in one file, Frontend/App.jsx. They are now split into
   App.jsx (the shell) plus the files under pages/, components/ and shared/. The "wiring" tests read the code as text
   because the app has no DOM test harness, so this returns all of those files joined together, App.jsx first.

     const app = readAppSource();   // then assert on `app` exactly as before */
import { readFileSync, readdirSync } from "node:fs";

const FRONTEND = new URL("./", import.meta.url);
const FOLDERS = ["components", "pages", "shared"];

function sourceFilesIn(folder) {
  const found = [];
  for (const entry of readdirSync(new URL(`${folder}/`, FRONTEND), { withFileTypes: true })) {
    const path = `${folder}/${entry.name}`;
    if (entry.isDirectory()) found.push(...sourceFilesIn(path));
    else if (/\.jsx?$/.test(entry.name) && !/\.test\.js$/.test(entry.name)) found.push(path);
  }
  return found.sort();
}

/* One file's text, for a test about a single page or component:  readAppFile("pages/Exercises.jsx") */
export function readAppFile(file) {
  return readFileSync(new URL(file, FRONTEND), "utf8");
}

export function readAppSource() {
  const files = ["App.jsx", ...FOLDERS.flatMap(sourceFilesIn)];
  return files.map((file) => readFileSync(new URL(file, FRONTEND), "utf8")).join("\n");
}
