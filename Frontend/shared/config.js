/* SHARED — Settings read once at start-up: the server connection, Google sign-in id, XP per correct answer. */

import { createApi } from "../api.js";

/* XP paid the first time an exercise is answered correctly. One constant, so the dashboard's lesson
   card can never promise a different number than the handlers below actually pay out. */
export const XP_PER_CORRECT = 30;

/* The backend (Laravel API, /api/v1). With VITE_API_URL set, students sign in on the server and their progress, XP,
   streak and daily plan live there. With it unset the app is the old browser-only prototype, unchanged. */
export const api = createApi({ baseUrl: import.meta.env.VITE_API_URL });

/* The AI functions (/api/major-guidance, /api/university-mentor, /api/ielts-grade) answer only signed-in students:
   they check this same token with the Laravel API. */
export const aiFetch = (url, init) => fetch(url, api.authorize(init));

export const SERVER_MODE = api.enabled;

// "Sign in with Google": public by design (also shipped to Google's own GSI script, which this app
// has no control over). Unset, the Google button simply doesn't render -- email/password still works.
export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

export const safeStorage = () => { try { return globalThis.localStorage ?? null; } catch { return null; } };
