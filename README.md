# Manabi no Michi — 学びの道

Site personnel d’apprentissage du japonais : mini-jeux, glossaires et exercices organisés par thème.

## Navigation du site

L’accueil donne accès à quatre grandes catégories :

- **Écriture japonaise** : Hiragana, Katakana et Kanji.
- **Nombres et temps** : jeu des nombres et jeu des heures.
- **Vocabulaire** : jeu de vocabulaire et glossaires des adjectifs, noms et verbes.
- **Grammaire** : exercices de phrases et jeu des particules, regroupés sur la page Grammaire.

La navigation principale reprend ces quatre catégories sur toutes les pages. Les jeux conservent leurs propres pages et leurs fonctionnalités existantes.

## Structure

- `index.html` : accueil.
- `ecriture.html`, `nombres-temps.html`, `vocabulaire-jeux.html`, `grammaire-jeux.html` : pages des quatre catégories.
- `hiragana.html`, `katakana.html`, `kanji.html`, `heures.html`, `vocabulaire.html`, `grammaire.html` : jeux.
- `adjectifs.html`, `noms.html`, `verbes.html` : glossaires.
- `assets/css/` et `assets/js/` : styles et scripts partagés.

## Cours locaux

Les pages `cours1.html` à `cours10.html` sont conservées dans le projet local. Elles sont listées dans `.gitignore` et ne sont donc pas destinées à être publiées dans le dépôt.

## Propriété

Manabi no Michi est la propriété de Kanaeru. Toute reproduction, copie ou duplication non autorisée, totale ou partielle, est interdite.

## Audio

Un bouton 🔊 lit à voix haute les textes japonais (glossaires, jeux de vocabulaire, de grammaire, de particules, ある / いる, mots interrogatifs, kana, nombres et heures). Il utilise la synthèse vocale du navigateur (Web Speech API, `assets/js/audio.js`) : aucune dépendance, aucun enregistrement.

- La lecture est un peu ralentie (0,85) et privilégie une voix japonaise installée sur l'appareil (Kyoko sous macOS). Sans voix japonaise, les boutons sont masqués.
- Avec certains navigateurs (ex. voix « Google 日本語 » de Chrome), la voix peut être traitée par un service distant : seul le texte japonais du cours est alors transmis, jamais de donnée personnelle.
- Dans les jeux, la bonne réponse est prononcée après validation ; les kanji isolés ne sont pas lus (lecture ambiguë hors contexte).
- Jeu de grammaire, option « Écoute » : **écoute seule** (la phrase japonaise n'est jamais affichée avant la réponse, seulement lue) ou **hybride** (chaque question tire au hasard entre français → japonais, japonais → français et écoute seule). L'option n'apparaît que si une voix japonaise est disponible.
