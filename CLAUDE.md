# Manabi no Michi — site de cours de japonais

Site statique (HTML / CSS / JS sans build, sans dépendance) : cours, glossaires et mini-jeux. Voir `README.md` pour la structure.

## Conventions
- Langue : français (contenu, commentaires, messages).
- Pas de dépendance ni de build. Les scripts Node de `scripts/` n'utilisent que Node ≥ 18.
- Les données partagées sont dans `assets/js/` : `vocabulary-data.js` (mots), `course-catalog.js` (cours ↔ mots), `phrase-bank.js` (phrases des jeux de grammaire et de particules, un seul référentiel).
- `cours1.html` à `cours5.html` sont locaux et gitignorés : ne pas les créer ni les publier.
- Ne commite et ne pousse que sur demande explicite.

## Ajouter un cours
Utilise le skill **`add-course`** (`.claude/skills/add-course/SKILL.md`). Règle non négociable : la banque de phrases doit contenir **au moins 50 phrases** par cours, limitées au vocabulaire et aux notions des cours ≤ N, avec 3 fausses réponses proches de la bonne.

Après tout changement touchant un cours, la vérification doit passer :

```bash
node scripts/check-course.mjs <N>
```
