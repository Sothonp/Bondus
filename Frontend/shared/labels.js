/* SHARED — Khmer digits and the English-to-Khmer names for topics, levels and fields. */

import { RAW_EXERCISES } from "../../src/data/bacExercises.js";

/* Auto-detects Khmer script in a string so shared low-level components (CardHead, FormField,
   SelectField, OnboardingOptionCard, Pill…) can switch to the Kantumruy Pro font (.eai-km)
   without every call site needing to thread a `lang` prop through just for this. */
const KHMER_RE = /[ក-៿]/;

export const kmClass = (s) => (typeof s === "string" && KHMER_RE.test(s) ? "eai-km" : "");

// Display-only Khmer labels for the canonical (English) mastery-level keys used above for
// color/difficulty lookups — those keys stay English internally so LEVEL_COLOR/levelToDifficulty
// never need to know about lang; only the rendered text changes.
const LEVEL_LABEL_KM = {
  "Not assessed": "មិនទាន់វាយតម្លៃ", Beginner: "ចាប់ផ្តើម", Developing: "កំពុងរីកចម្រើន",
  Intermediate: "មធ្យម", Proficient: "ស្ទាត់ជំនាញ", "Exam Ready": "ត្រៀមរួចប្រឡង",
};

export const levelLabel = (level, lang) => (lang === "km" ? (LEVEL_LABEL_KM[level] ?? level) : level);

/* Canonical (English) topic key → Khmer display label, built once from the data above. Internal
   tracking (topicMastery, SUBJECT_TOPICS, weak/strong subject lookups) always keys on the English
   topic string; only rendered UI text goes through topicLabel(). */
const TOPIC_LABEL_KM = {};

Object.values(RAW_EXERCISES).flat().forEach((r) => { if (r.topicKm) TOPIC_LABEL_KM[r.topic] = r.topicKm; });

export const topicLabel = (topic, lang) => (lang === "km" ? (TOPIC_LABEL_KM[topic] ?? topic) : topic);

const KHMER_DIGITS = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];

// Converts any number/digit-string to Khmer numerals when lang is "km"; passes through
// unchanged (and non-km languages) otherwise, so callers can wrap any plain number for display.
export const localizeNum = (n, lang) => (lang === "km" ? String(n).replace(/[0-9]/g, (d) => KHMER_DIGITS[d]) : String(n));

export const fieldLabel = (f, lang) => (lang === "km" ? f?.labelKm ?? f?.label : f?.label);
