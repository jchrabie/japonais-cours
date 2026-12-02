---
name: add-course
description: Ajoute un nouveau cours de japonais au site Manabi no Michi à partir d'un PDF et d'une vidéo (page de cours, glossaires, banque de phrases des jeux de grammaire et de particules, catalogue). Utiliser quand l'utilisateur dit « ajoute le cours N » en fournissant un PDF / une vidéo de cours.
---

# Ajouter un cours

Entrées à obtenir de l'utilisateur : **numéro du cours N**, **chemin du PDF**, **URL de la vidéo**. Si l'un manque, le demander avant de commencer.

Le modèle de référence est le cours 8 (`cours8.html`, `PB8001+`, `noms-416+`). Lis-le avant d'écrire quoi que ce soit.

## 0. Préparation

1. Vérifie la branche (`git branch --show-current`). Sur `main`, propose une branche `feat/cours-N` (outil `propose_branch`) puis crée-la avant toute édition.
2. Ne commite jamais sans demande explicite.

## 1. Lire les sources

- **PDF** : essaie l'outil Read. S'il échoue (poppler absent), extrais le texte dans un venv **dans le scratchpad**, avec une version épinglée : `pypdf==5.1.0` (licence BSD-3, maintenu). Ne rien installer dans le projet.
- **Vidéo** : essaie `youtube-transcript-api==0.6.3` (licence MIT) dans le même venv. Si YouTube bloque la transcription, **dis-le à l'utilisateur** et travaille avec le PDF seul ; ne déduis jamais le contenu d'une vidéo que tu n'as pas pu lire. Propose-lui de coller la transcription.
- Liste explicitement : les **notions** du cours (particules, structures, adverbes…), le **vocabulaire** (avec kanji / kana / romaji / sens), les **exemples** et les **exercices + corrigé**.

## 2. Fichiers à modifier

| Fichier | Quoi |
|---|---|
| `coursN.html` | Nouvelle page, même structure que `cours7.html` / `cours8.html` (`data-page="coursN"`, sections numérotées, « À retenir », exercices + corrigé dans un `<details>`, liens vers les jeux). |
| `assets/js/vocabulary-data.js` | Nouveaux mots uniquement (vérifie d'abord qu'ils n'existent pas : même kana + même sens). Ids suivants (`noms-…`, `verbes-…`, `adj-…`), champ `cours: N`. Les adverbes vont dans `noms` avec « (adverbe) » dans la signification. |
| `assets/js/course-catalog.js` | Entrée dans `courses`, commentaire d'en-tête (« cours 1 à N »), `addCourses([...], N)` avec **tous** les mots enseignés ou pratiqués (nouveaux + anciens réutilisés). |
| `assets/js/phrase-bank.js` | Phrases `PB{N}001…` (voir §3) et ajout de N dans la liste `[1,2,…]` de `JAPONAIS_PHRASE_BANK_STATS`. |
| `grammaire-jeu.html`, `particules.html` | Option « Cours N » dans les deux sélecteurs. |
| `scripts/course-scope.json` | `functionWordsByCourse["N"]` : mots-outils / terminaisons **introduits** par le cours ; `properNames` : nouveaux prénoms / personnages utilisés dans les phrases. |

Ne touche pas aux pages `cours1-5.html` (gitignorées, locales). Ne change rien d'autre : pas de refactor des jeux.

## 3. Banque de phrases — règles strictes

**Au moins 50 phrases** pour le cours N (vise 55 pour garder de la marge), ajoutées dans `phrase-bank.js` :

```json
{ "id": "PB8001", "fr": "…", "romaji": "…", "kana": "…", "kanji": "…", "course": 8, "wrongAnswers": ["…", "…", "…"] }
```

**Périmètre (vocabulaire et notions)**
- Uniquement le vocabulaire déjà disponible : mots rattachés aux cours ≤ N dans le catalogue. Un mot manquant doit d'abord être ajouté au glossaire et rattaché au bon cours — jamais une phrase avec un mot hors glossaire.
- Uniquement les notions vues aux cours ≤ N. Pas de forme verbale, de particule ni de structure qui n'a pas été enseignée (ex. pas de forme en て au cours 8).
- Couvre **chaque notion du cours** (reprends tous les exemples du PDF et les exercices corrigés, puis des variantes proches), pas seulement la plus facile.
- Le champ `kana` sépare les mots par des espaces (`なるとは レストランで ラーメンを たべる。`). Le `kanji` suit l'écriture usuelle sans espaces. `romaji` suit l'Hepburn et les conventions des phrases existantes.
- Pas de doublon (même `fr`, même `kana`).

**Fausses réponses (`wrongAnswers`) : exactement 3, qui se rapprochent de la bonne réponse**
- Pars de la bonne traduction et change **un seul élément** : le lieu, le sujet, la particule (に ↔ で : destination vs action), la polarité (affirmatif ↔ négatif), l'intensité (aimer ↔ adorer, あまり ↔ ぜんぜん), le verbe ou l'objet.
- Chaque fausse réponse doit être **clairement fausse** pour la phrase japonaise (jamais une traduction acceptable), plausible, et distincte des deux autres.
- Garde le même sujet / la même structure autant que possible : une fausse réponse sans mot commun avec la bonne est refusée par le script (proximité minimale mesurée sur les mots communs).
- Aucune fausse réponse ne contient une information qui pourrait être vraie de la phrase (ex. ajouter « à la maison » à une phrase sans lieu est ambigu : évite).

**Jeu des particules** : il détecte les particules par recherche de texte (は が を の か に と で) et écarte les phrases dont le romaji contient « o », « no », « ka »… à l'intérieur d'autres mots. Seule une partie des phrases y est donc jouable ; c'est une limite connue du jeu. Privilégie des mots courts quand tu as le choix, sans fausser la phrase.

## 4. Vérification (obligatoire, à chaque ajout)

1. `node scripts/check-course.mjs N` doit se terminer par ✓ (exit 0). Il contrôle : ≥ 50 phrases, champs complets, ids uniques, vocabulaire ≤ N et mots-outils déclarés, 3 fausses réponses distinctes et proches, catalogue, page, sélecteurs, statistiques. Corrige les causes, **n'assouplis jamais le script ni `MIN_PHRASES` pour faire passer** ; ajoute à `course-scope.json` uniquement un mot-outil réellement enseigné dans le cours.
2. `node --check` sur chaque `.js` modifié.
3. **Relecture sémantique indépendante** (le script ne sait pas juger le sens) : lance un sous-agent en contexte neuf avec le contenu du PDF et la liste des phrases `PB{N}xxx` — pas ton avis. Demande-lui, pour chaque phrase : (a) la traduction française est-elle exacte ? (b) chaque fausse réponse est-elle fausse mais proche ? (c) le japonais n'utilise-t-il que des notions des cours ≤ N ? Corrige tout ce qu'il signale, puis relance le script.
4. Si possible, ouvre `grammaire-jeu.html` et `particules.html` avec le cours N sélectionné et vérifie qu'ils démarrent sans erreur console.

## 5. Rapport final à l'utilisateur

Indique : nombre de phrases ajoutées, nombre jouables dans le jeu des particules, mots ajoutés et mots existants rattachés, tout ce que tu n'as pas pu lire (vidéo), toute correction apportée à un cours antérieur, et le résultat du script. Termine en proposant le commit (jamais sans accord).
