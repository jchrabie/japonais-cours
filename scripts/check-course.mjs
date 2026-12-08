#!/usr/bin/env node
/*
 * Vérifie qu'un cours est correctement intégré au site.
 * Usage : node scripts/check-course.mjs <numéro> [--warn-only] [--any-course] [--any-course]
 * Aucune dépendance : Node ≥ 18 uniquement.
 *
 * Contrôles :
 *  1. Banque de phrases : AU MOINS 50 phrases pour le cours, champs complets, ids uniques.
 *  2. Périmètre : chaque mot du champ « kana » doit appartenir au vocabulaire des cours ≤ N
 *     (catalogue course-catalog.js), aux mots-outils cumulés (scripts/course-scope.json) ou aux noms propres.
 *  3. Fausses réponses : exactement 3, distinctes, différentes de la bonne réponse et proches d'elle.
 *  4. Intégration : page coursN.html, catalogue, vocabulaire rattaché, sélecteurs des jeux, statistiques.
 * Les notions grammaticales sont bornées par les mots-outils déclarés par cours ; le reste
 * (sens des fausses réponses, pertinence pédagogique) est relu par le skill add-course.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const courseId = Number(args.find((a) => /^\d+$/.test(a)));
const warnOnly = args.includes("--warn-only");
const anyCourse = args.includes("--any-course"); // audit : ignore le rattachement aux cours (distingue « mot absent du glossaire » de « mot non rattaché »)
if (!courseId) { console.error("Usage : node scripts/check-course.mjs <numéro> [--warn-only] [--any-course]"); process.exit(2); }

const MIN_PHRASES = 50;
const MIN_DICE = 0.3; // proximité minimale (mots communs) entre fausse et bonne réponse

const errors = [];
const warnings = [];
const fail = (msg) => errors.push(msg);

function load(file) {
  const context = { window: {}, console };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8").replace(/^const /gm, "var "), context);
  return context.window;
}
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

const vocabulary = load("assets/js/vocabulary-data.js").JAPONAIS_VOCABULARY;
const catalog = load("assets/js/course-catalog.js").JAPONAIS_COURSES;
const bank = load("assets/js/phrase-bank.js");
const phrases = [...bank.JAPONAIS_PHRASE_BANK];
const scope = JSON.parse(read("scripts/course-scope.json"));

/* ---------- 1. Banque de phrases ---------- */
const mine = phrases.filter((p) => p.course === courseId);
if (mine.length < MIN_PHRASES) fail(`Banque de phrases : ${mine.length} phrase(s) pour le cours ${courseId}, minimum ${MIN_PHRASES}.`);
const seen = new Set();
for (const p of phrases) { if (seen.has(p.id)) fail(`Id de phrase en double : ${p.id}`); seen.add(p.id); }
const seenText = new Set();
for (const p of mine) {
  for (const field of ["fr", "romaji", "kana", "kanji"]) {
    if (!String(p[field] || "").trim()) fail(`${p.id} : champ « ${field} » vide.`);
  }
  const key = `${p.fr}|${p.kana}`;
  if (seenText.has(key)) fail(`${p.id} : phrase en double (${p.fr}).`);
  seenText.add(key);
}

/* ---------- 2. Périmètre : vocabulaire + mots-outils ---------- */
const kanaOnly = (s) => String(s || "").split(/[\/／・、,\s]+/).filter(Boolean);
const upTo = (id) => anyCourse || (catalog.coursesForVocabulary(id) || []).some((c) => c <= courseId);
const units = new Set();
const addUnit = (u) => { if (u) units.add(u); };
const godanA = { う: "わ", く: "か", ぐ: "が", す: "さ", つ: "た", ぬ: "な", ぶ: "ば", む: "ま", る: "ら" };
const godanI = { う: "い", く: "き", ぐ: "ぎ", す: "し", つ: "ち", ぬ: "に", ぶ: "び", む: "み", る: "り" };

function addVerb(kana) {
  addUnit(kana);
  const last = kana.slice(-1), base = kana.slice(0, -1);
  const stems = [], negs = [];
  if (kana.endsWith("する")) { const noun = kana.slice(0, -2); stems.push(noun + "し"); negs.push(noun + "し"); addUnit(noun); }
  else if (kana === "くる") { stems.push("き"); negs.push("こ"); }
  else if (kana === "いく") { stems.push("いき"); negs.push("いか"); }
  else {
    if (last === "る") { stems.push(base); negs.push(base); }
    stems.push(base + (godanI[last] || "")); negs.push(base + (godanA[last] || ""));
  }
  for (const s of stems) for (const e of ["ます", "ません", "ました", "ませんでした", "ましょう"]) addUnit(s + e);
  for (const n of negs) for (const e of ["ない", "なかった"]) addUnit(n + e);
}

for (const [key, list] of Object.entries(vocabulary)) {
  for (const w of list) {
    if (!upTo(w.id)) continue;
    for (const kana of kanaOnly(w.kana)) {
      if (key === "verbes") addVerb(kana);
      else if (key === "adj" && w.typeAdjectif === "い" && kana.endsWith("い")) {
        const stem = kana.slice(0, -1);
        for (const e of ["い", "くない", "くて", "かった", "くなかった", "く"]) addUnit(stem + e);
      } else addUnit(kana);
    }
    if (w.kanaPolie) addUnit(w.kanaPolie);
  }
}
const functionWords = new Set();
for (const [id, list] of Object.entries(scope.functionWordsByCourse)) if (Number(id) <= courseId) list.forEach((w) => functionWords.add(w));
const names = new Set(scope.properNames);
for (const w of [...functionWords, ...names]) addUnit(w);

function segmentable(token) {
  const reach = new Array(token.length + 1).fill(false);
  reach[0] = true;
  for (let i = 0; i < token.length; i++) {
    if (!reach[i]) continue;
    for (let j = i + 1; j <= token.length; j++) if (units.has(token.slice(i, j))) reach[j] = true;
  }
  return reach[token.length];
}
const unknownByWord = new Map();
for (const p of mine) {
  for (const token of String(p.kana).split(/[\s。、！？!?.,「」]+/).filter(Boolean)) {
    if (!segmentable(token)) {
      if (!unknownByWord.has(token)) unknownByWord.set(token, []);
      unknownByWord.get(token).push(p.id);
    }
  }
}
for (const [token, ids] of unknownByWord) {
  fail(`Périmètre : « ${token} » n'est ni du vocabulaire des cours ≤ ${courseId} ni un mot-outil déclaré (${ids.slice(0, 4).join(", ")}${ids.length > 4 ? "…" : ""}).`);
}

/* ---------- 3. Fausses réponses ---------- */
const words = (s) => new Set(String(s).toLowerCase().replace(/[’']/g, " ").split(/[^a-zàâçéèêëîïôûùüÿœ0-9]+/i).filter(Boolean));
const dice = (a, b) => { const A = words(a), B = words(b); let c = 0; for (const w of A) if (B.has(w)) c++; return (2 * c) / (A.size + B.size || 1); };
for (const p of mine) {
  const wrong = p.wrongAnswers || [];
  if (wrong.length !== 3) fail(`${p.id} : ${wrong.length} fausse(s) réponse(s) au lieu de 3.`);
  if (new Set(wrong.map((w) => w.trim().toLowerCase())).size !== wrong.length) fail(`${p.id} : fausses réponses en double.`);
  for (const w of wrong) {
    if (w.trim().toLowerCase() === p.fr.trim().toLowerCase()) fail(`${p.id} : une fausse réponse est identique à la bonne.`);
    const d = dice(p.fr, w);
    if (d < MIN_DICE) fail(`${p.id} : fausse réponse trop éloignée (${d.toFixed(2)} < ${MIN_DICE}) : « ${w} » vs « ${p.fr} ».`);
  }
}

/* ---------- 4. Intégration ---------- */
if (!catalog.courses.some((c) => c.id === courseId)) fail(`Catalogue : le cours ${courseId} n'est pas déclaré dans course-catalog.js.`);
if (!fs.existsSync(path.join(root, `cours${courseId}.html`))) {
  // Les pages de cours sont locales (gitignorées) : sur un clone propre, leur absence n'est qu'un avertissement.
  if (read(".gitignore").split("\n").includes(`/cours${courseId}.html`)) warnings.push(`Page cours${courseId}.html absente (locale, gitignorée) : non vérifiée.`);
  else fail(`Page cours${courseId}.html introuvable.`);
}
else if (!read(`cours${courseId}.html`).includes(`data-page="cours${courseId}"`)) fail(`cours${courseId}.html : attribut data-page="cours${courseId}" manquant.`);
const assigned = Object.entries(catalog.vocabularyCourses).filter(([, c]) => c.includes(courseId)).map(([id]) => id);
if (!assigned.length) fail(`Catalogue : aucun mot rattaché au cours ${courseId} (addCourses).`);
const dataIds = new Set(Object.values(vocabulary).flat().map((w) => w.id));
for (const id of assigned) if (!dataIds.has(id)) fail(`Catalogue : l'id ${id} n'existe pas dans vocabulary-data.js.`);
for (const [key, list] of Object.entries(vocabulary)) {
  for (const w of list) if (w.cours === courseId && !assigned.includes(w.id)) fail(`${w.id} (${key}) a « cours: ${courseId} » mais n'est pas rattaché dans course-catalog.js.`);
}
for (const [file, re] of [["grammaire-jeu.html", `<option value="${courseId}">`], ["particules.html", `<option value="${courseId}">`]]) {
  if (!read(file).includes(re)) fail(`${file} : option « Cours ${courseId} » absente du sélecteur.`);
}
if (!bank.JAPONAIS_PHRASE_BANK_STATS.perCourse[courseId]) fail(`Statistiques : phrase-bank.js ne compte pas le cours ${courseId} (liste [1,2,…] de JAPONAIS_PHRASE_BANK_STATS).`);

/* ---------- Rapport ---------- */
console.log(`Cours ${courseId} : ${mine.length} phrase(s), ${assigned.length} mot(s) rattaché(s), ${units.size} formes autorisées.`);
for (const w of warnings) console.warn("⚠ " + w);
if (errors.length) {
  console.error(`\n${errors.length} problème(s) :`);
  for (const e of errors) console.error("✗ " + e);
  process.exit(warnOnly ? 0 : 1);
}
console.log("✓ Tous les contrôles automatiques passent. Reste la relecture sémantique (voir le skill add-course).");
