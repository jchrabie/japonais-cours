/* Exercice grammatical généré à partir des mots des glossaires existants. */
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const find = (list, id) => {
    const entry = list.find((item) => item.id === id);
    if (!entry) throw new Error(`Entrée de glossaire introuvable : ${id}`);
    return entry;
  };

  // Les entrées sont référencées par leur identifiant dans vocabulary-data.js :
  // aucun mot lexical n'est redéfini dans ce fichier.
  const A = (id) => find(adj, id);
  const N = (id) => find(noms, id);
  const V = (id) => find(verbes, id);
  const politeKana = {
    "verbes-001": "たべます",
    "verbes-002": "のみます",
    "verbes-003": "よみます",
    "verbes-004": "みます",
    "verbes-005": "かいます",
    "verbes-006": "べんきょうします",
    "verbes-007": "たたかいます",
    "verbes-008": "いきます",
    "verbes-009": "はしります",
    "verbes-010": "ねます",
    "verbes-011": "きります",
    "verbes-012": "します",
    "verbes-013": "よやくします",
    "verbes-014": "りょうりします",
    "verbes-015": "りょこうします",
    "verbes-016": "おきます",
    "verbes-017": "あけます",
    "verbes-018": "しめます",
    "verbes-019": "おしえます",
    "verbes-020": "かんがえます",
    "verbes-021": "こたえます",
    "verbes-022": "はじめます",
    "verbes-023": "やめます",
    "verbes-024": "つけます",
    "verbes-025": "きめます",
    "verbes-026": "かります",
    "verbes-027": "おります",
    "verbes-028": "あげます",
    "verbes-029": "にげます",
    "verbes-030": "つかれます",
    "verbes-031": "かきます",
    "verbes-032": "はなします",
    "verbes-033": "ききます",
    "verbes-034": "およぎます",
    "verbes-035": "あるきます",
    "verbes-036": "たちます",
    "verbes-037": "しにます",
    "verbes-038": "とびます",
    "verbes-039": "まちます",
    "verbes-040": "あそびます",
    "verbes-041": "あつまります",
    "verbes-042": "かえります",
    "verbes-043": "なります",
    "verbes-044": "いります",
    "verbes-045": "とります",
    "verbes-046": "はいります",
    "verbes-047": "いそぎます",
    "verbes-048": "ぬぎます",
    "verbes-049": "さがします",
    "verbes-050": "はらいます",
    "verbes-051": "とまります",
    "verbes-052": "わかります",
  };

  const form = (entry, script) =>
    script === "kana" ? entry.kana : entry.kanji;
  const noun = (id, script) => form(N(id), script);
  const adjective = (id, script) => form(A(id), script);
  const adjectiveBeforeNoun = (adjId, nounId, script) => {
    const entry = A(adjId);
    const isNa = (entry.typeAdjectif || "").startsWith("な");
    return `${form(entry, script)}${isNa ? "な" : ""}${noun(nounId, script)}`;
  };
  const particle = (key) =>
    ({ topic: "は", subjectOfLike: "が", object: "を", possessive: "の" }[key]);
  const nan = (script) => (script === "kana" ? "なん" : "何");
  const questionWord = (id, script) => form(N(id), script);
  const verb = (id, script, register) => {
    const entry = V(id);
    if (register !== "polite") return form(entry, script);
    if (script === "kana") return politeKana[id] || entry.kana;
    return (entry.formePolie || "").split(" (")[0] || entry.kanji;
  };
  const negativePoliteVerb = (id, script) => {
    const entry = V(id);
    const polite =
      script === "kana"
        ? entry.kanaPolie || politeKana[id]
        : (entry.formePolie || "").split(" (")[0];
    return polite ? polite.replace(/ます$/u, "ません") : form(entry, script);
  };
  const displaySukiOrKirai = (liked, script) =>
    adjective(liked ? "adj-015" : "adj-016", script);
  const sukiNegative = (script, register, politeEnding = "じゃないです") =>
    `${adjective("adj-015", script)}${
      register === "polite" ? politeEnding : "じゃない"
    }`;
  const intensifiedSukiOrKirai = (liked, script) =>
    `${script === "kana" ? "だい" : "大"}${adjective(
      liked ? "adj-015" : "adj-016",
      script
    )}`;
  const addCopula = (base, register, type = "desu") => {
    if (type === "na-predicate")
      return `${base}${register === "polite" ? "です" : "だ"}`;
    if (type === "na-negative")
      return `${base}じゃない${register === "polite" ? "です" : ""}`;
    if (type === "i-negative")
      return `${base}${register === "polite" ? "です" : ""}`;
    return `${base}${register === "polite" ? "です" : ""}`;
  };
  const negativeAdjectiveI = (id, script) =>
    id === "adj-049"
      ? "よくない"
      : form(A(id), script).replace(/い$/u, "くない");
  const adjectiveBeforeNounNegative = (adjId, nounId, script) => {
    const entry = A(adjId);
    const isNa = (entry.typeAdjectif || "").startsWith("な");
    const base = form(entry, script);
    const negative = isNa
      ? `${base}じゃない`
      : negativeAdjectiveI(adjId, script);
    return `${negative}${noun(nounId, script)}`;
  };
  const nominalNegative = (id, script, register) =>
    `${noun(id, script)}${
      register === "polite" ? "じゃありません" : "じゃない"
    }`;

  function makeSentence(id, french, build) {
    return {
      id,
      french,
      japanese(script, register) {
        return build(script, register);
      },
    };
  }

  const sentences = [
    makeSentence(
      "likes-pretty-cat",
      "Le beau chat aime les sushis.",
      (s, r) =>
        `${adjectiveBeforeNoun("adj-013", "noms-025", s)}は${noun(
          "noms-017",
          s
        )}${particle("subjectOfLike")}${displaySukiOrKirai(true, s)}${
          r === "polite" ? "です" : ""
        }`
    ),
    makeSentence(
      "does-not-like-sushi",
      "Je n’aime pas les sushis.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-017", s)}が${sukiNegative(
          s,
          r,
          "じゃないです"
        )}`
    ),
    makeSentence(
      "hates-vegetables",
      "Je déteste les légumes.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-047", s)}が${displaySukiOrKirai(
          false,
          s
        )}${r === "polite" ? "です" : ""}`
    ),
    makeSentence(
      "really-hates-rain",
      "Je déteste vraiment la pluie.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun(
          "noms-027",
          s
        )}が${intensifiedSukiOrKirai(false, s)}${r === "polite" ? "です" : ""}`
    ),
    makeSentence(
      "adores-cats",
      "J’adore les chats.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun(
          "noms-025",
          s
        )}が${intensifiedSukiOrKirai(true, s)}${r === "polite" ? "です" : ""}`
    ),
    makeSentence(
      "read-interesting-manga",
      "Je lis un manga intéressant.",
      (s, r) =>
        `${noun("noms-043", s)}は${adjectiveBeforeNoun(
          "adj-017",
          "noms-041",
          s
        )}${particle("object")}${verb("verbes-003", s, r)}`
    ),
    makeSentence(
      "eat-delicious-ramen",
      "Je mange des ramen délicieux.",
      (s, r) =>
        `${noun("noms-043", s)}は${adjectiveBeforeNoun(
          "adj-024",
          "noms-018",
          s
        )}${particle("object")}${verb("verbes-001", s, r)}`
    ),
    makeSentence(
      "drink-water",
      "Je bois de l’eau.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-037", s)}${particle(
          "object"
        )}${verb("verbes-002", s, r)}`
    ),
    makeSentence(
      "buy-new-book",
      "J’achète un livre neuf.",
      (s, r) =>
        `${noun("noms-043", s)}は${adjectiveBeforeNoun(
          "adj-036",
          "noms-005",
          s
        )}${particle("object")}${verb("verbes-005", s, r)}`
    ),
    makeSentence(
      "watch-famous-film",
      "Je regarde un film célèbre.",
      (s, r) =>
        `${noun("noms-043", s)}は${adjectiveBeforeNoun(
          "adj-006",
          "noms-013",
          s
        )}${particle("object")}${verb("verbes-004", s, r)}`
    ),
    makeSentence("film-interesting", "Le film est intéressant.", (s, r) =>
      addCopula(`${noun("noms-013", s)}は${adjective("adj-017", s)}`, r)
    ),
    makeSentence(
      "film-not-interesting",
      "Le film n’est pas intéressant.",
      (s, r) => {
        const adj = A("adj-017");
        const negKana = `${adj.kana.replace(/い$/, "くない")}`;
        const negKanji = `${adj.kanji.replace(/い$/, "くない")}`;
        return addCopula(
          `${noun("noms-013", s)}は${s === "kana" ? negKana : negKanji}`,
          r,
          "i-negative"
        );
      }
    ),
    makeSentence("anime-not-strange", "L’animé n’est pas bizarre.", (s, r) =>
      addCopula(
        `${noun("noms-035", s)}は${adjective("adj-005", s)}`,
        r,
        "na-negative"
      )
    ),
    makeSentence(
      "not-good-at-japanese",
      "Je ne suis pas doué en japonais.",
      (s, r) =>
        addCopula(
          `${noun("noms-043", s)}は${noun("noms-008", s)}が${adjective(
            "adj-001",
            s
          )}`,
          r,
          "na-negative"
        )
    ),
    makeSentence("room-not-quiet", "La pièce n’est pas calme.", (s, r) =>
      addCopula(
        `${noun("noms-010", s)}は${adjective("adj-011", s)}`,
        r,
        "na-negative"
      )
    ),
    makeSentence("room-quiet", "La pièce est calme.", (s, r) =>
      addCopula(
        `${noun("noms-010", s)}は${adjective("adj-011", s)}`,
        r,
        "na-predicate"
      )
    ),
    makeSentence("cat-small", "Le chat est petit.", (s, r) =>
      addCopula(`${noun("noms-025", s)}は${adjective("adj-033", s)}`, r)
    ),
    makeSentence("dog-big", "Le chien est grand.", (s, r) =>
      addCopula(`${noun("noms-026", s)}は${adjective("adj-034", s)}`, r)
    ),
    makeSentence("book-old", "Le livre est vieux.", (s, r) =>
      addCopula(`${noun("noms-005", s)}は${adjective("adj-037", s)}`, r)
    ),
    makeSentence(
      "black-onigiri-delicious",
      "Les onigiris noirs sont délicieux.",
      (s, r) =>
        addCopula(
          `${adjectiveBeforeNoun("adj-065", "noms-040", s)}は${adjective(
            "adj-024",
            s
          )}`,
          r
        )
    ),
    makeSentence(
      "drink-coffee",
      "Je bois du café.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-019", s)}${particle(
          "object"
        )}${verb("verbes-002", s, r)}`
    ),
    makeSentence(
      "study-japanese",
      "J’étudie le japonais.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-008", s)}${particle(
          "object"
        )}${verb("verbes-006", s, r)}`
    ),
    makeSentence(
      "watch-strange-anime",
      "Je regarde un animé bizarre.",
      (s, r) =>
        `${noun("noms-043", s)}は${adjectiveBeforeNoun(
          "adj-005",
          "noms-035",
          s
        )}${particle("object")}${verb("verbes-004", s, r)}`
    ),
    makeSentence(
      "read-old-book",
      "Je lis un vieux livre.",
      (s, r) =>
        `${noun("noms-043", s)}は${adjectiveBeforeNoun(
          "adj-037",
          "noms-005",
          s
        )}${particle("object")}${verb("verbes-003", s, r)}`
    ),
    makeSentence("ramen-delicious", "Les ramen sont délicieux.", (s, r) =>
      addCopula(`${noun("noms-018", s)}は${adjective("adj-024", s)}`, r)
    ),
    makeSentence(
      "dog-likes-sushi",
      "Le chien aime les sushis.",
      (s, r) =>
        `${noun("noms-026", s)}は${noun("noms-017", s)}${particle(
          "subjectOfLike"
        )}${displaySukiOrKirai(true, s)}${r === "polite" ? "です" : ""}`
    ),
    makeSentence(
      "cat-does-not-like-coffee",
      "Le chat n’aime pas le café.",
      (s, r) =>
        `${noun("noms-025", s)}は${noun("noms-019", s)}が${sukiNegative(
          s,
          r,
          "じゃありません"
        )}`
    ),
    makeSentence(
      "cat-hates-rain",
      "Le chat déteste la pluie.",
      (s, r) =>
        `${noun("noms-025", s)}は${noun("noms-027", s)}が${displaySukiOrKirai(
          false,
          s
        )}${r === "polite" ? "です" : ""}`
    ),
    makeSentence(
      "film-interesting-question",
      "Le film est-il intéressant ?",
      (s, r) =>
        `${noun("noms-013", s)}は${adjective("adj-017", s)}${
          r === "polite" ? "です" : ""
        }か`
    ),
    makeSentence(
      "anime-strange-question",
      "L’animé est-il bizarre ?",
      (s, r) =>
        `${noun("noms-035", s)}は${adjective("adj-005", s)}${
          r === "polite" ? "です" : ""
        }か`
    ),
    makeSentence(
      "japanese-skill-question",
      "Es-tu doué en japonais ?",
      (s, r) =>
        `${noun("noms-008", s)}が${adjective("adj-001", s)}${
          r === "polite" ? "です" : ""
        }か`
    ),
    makeSentence(
      "study-japanese-question",
      "Étudies-tu le japonais ?",
      (s, r) => `${noun("noms-008", s)}を${verb("verbes-006", s, r)}か`
    ),
    makeSentence(
      "cat-likes-sushi-question",
      "Le chat aime-t-il les sushis ?",
      (s, r) =>
        `${noun("noms-025", s)}は${noun("noms-017", s)}が${displaySukiOrKirai(
          true,
          s
        )}${r === "polite" ? "です" : ""}か`
    ),
    makeSentence(
      "course1-japanese-person",
      "Je suis japonais.",
      (s, r) => `${noun("noms-001", s)}${r === "polite" ? "です" : "だ"}`
    ),
    makeSentence(
      "course1-student",
      "Je suis étudiant.",
      (s, r) => `${noun("noms-003", s)}${r === "polite" ? "です" : "だ"}`
    ),
    makeSentence(
      "course1-not-teacher",
      "Je ne suis pas professeur.",
      (s, r) =>
        `${noun("noms-004", s)}${
          r === "polite" ? "じゃありません" : "じゃない"
        }`
    ),
    makeSentence("town-quiet", "La ville est calme.", (s, r) =>
      addCopula(
        `${noun("noms-012", s)}は${adjective("adj-011", s)}`,
        r,
        "na-predicate"
      )
    ),
    makeSentence("town-not-quiet", "La ville n’est pas calme.", (s, r) =>
      addCopula(
        `${noun("noms-012", s)}は${adjective("adj-011", s)}`,
        r,
        "na-negative"
      )
    ),
    makeSentence(
      "course1-country",
      "Je suis français(e).",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-009", s)}${
          r === "polite" ? "です" : "だ"
        }`
    ),
    makeSentence(
      "course1-manga-question",
      "Le manga est-il intéressant ?",
      (s, r) =>
        `${noun("noms-041", s)}は${adjective("adj-017", s)}${
          r === "polite" ? "です" : ""
        }か`
    ),
    makeSentence(
      "course1-manga-statement",
      "Le manga est intéressant.",
      (s, r) =>
        addCopula(`${noun("noms-041", s)}は${adjective("adj-017", s)}`, r)
    ),
    makeSentence("course1-kawaii-cat", "Le chat est mignon.", (s, r) =>
      addCopula(`${noun("noms-025", s)}は${adjective("adj-067", s)}`, r)
    ),
    makeSentence(
      "course1-pan-question",
      "Manges-tu du pain ?",
      (s, r) => `${noun("noms-071", s)}を${verb("verbes-001", s, r)}か`
    ),
    makeSentence(
      "course1-go-school",
      "Je vais à l’école.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-065", s)}に${verb(
          "verbes-008",
          s,
          r
        )}`
    ),
    makeSentence(
      "course1-ninja-fights",
      "Le ninja combat.",
      (s, r) => `${noun("noms-075", s)}は${verb("verbes-007", s, r)}`
    ),
    makeSentence(
      "course2-drink-milk",
      "Je bois du lait.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-046", s)}${particle(
          "object"
        )}${verb("verbes-002", s, r)}`
    ),
    makeSentence(
      "course2-buy-meat",
      "J’achète de la viande.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-038", s)}${particle(
          "object"
        )}${verb("verbes-005", s, r)}`
    ),
    makeSentence(
      "course2-buy-beautiful-fish",
      "J’achète un beau poisson.",
      (s, r) =>
        `${noun("noms-043", s)}は${adjectiveBeforeNoun(
          "adj-013",
          "noms-048",
          s
        )}${particle("object")}${verb("verbes-005", s, r)}`
    ),
    makeSentence(
      "course2-blue-sword",
      "J’achète un sabre bleu.",
      (s, r) =>
        `${noun("noms-043", s)}は${adjectiveBeforeNoun(
          "adj-062",
          "noms-078",
          s
        )}${particle("object")}${verb("verbes-005", s, r)}`
    ),
    makeSentence(
      "course2-red-mountain",
      "Je regarde une montagne rouge.",
      (s, r) =>
        `${noun("noms-043", s)}は${adjectiveBeforeNoun(
          "adj-061",
          "noms-079",
          s
        )}${particle("object")}${verb("verbes-004", s, r)}`
    ),
    makeSentence(
      "course2-like-cats",
      "J’aime les chats.",
      (s, r) =>
        `${noun("noms-025", s)}が${displaySukiOrKirai(true, s)}${
          r === "polite" ? "です" : ""
        }`
    ),
    makeSentence(
      "course2-hate-rain",
      "Je déteste la pluie.",
      (s, r) =>
        `${noun("noms-027", s)}が${displaySukiOrKirai(false, s)}${
          r === "polite" ? "です" : ""
        }`
    ),
    makeSentence(
      "course2-not-like-vegetables",
      "Je n’aime pas les légumes.",
      (s, r) => `${noun("noms-047", s)}が${sukiNegative(s, r, "じゃないです")}`
    ),
    makeSentence(
      "course2-like-coffee",
      "J’aime le café.",
      (s, r) =>
        `${noun("noms-019", s)}が${displaySukiOrKirai(true, s)}${
          r === "polite" ? "です" : ""
        }`
    ),
    makeSentence(
      "course2-what-do-you-like",
      "Qu’est-ce que tu aimes ?",
      (s, r) =>
        `${noun("noms-042", s)}が${displaySukiOrKirai(true, s)}${
          r === "polite" ? "です" : ""
        }か`
    ),
    makeSentence("course1-not-student", "Je ne suis pas étudiant.", (s, r) =>
      nominalNegative("noms-003", s, r)
    ),
    makeSentence(
      "course1-teacher",
      "Je suis professeur.",
      (s, r) => `${noun("noms-004", s)}${r === "polite" ? "です" : "だ"}`
    ),
    makeSentence("course1-not-japanese", "Je ne suis pas japonais.", (s, r) =>
      nominalNegative("noms-001", s, r)
    ),
    makeSentence(
      "course1-not-french",
      "Je ne suis pas français(e).",
      (s, r) => `${noun("noms-043", s)}は${nominalNegative("noms-009", s, r)}`
    ),
    makeSentence("course1-cat-not-small", "Le chat n’est pas petit.", (s, r) =>
      addCopula(
        `${noun("noms-025", s)}は${negativeAdjectiveI("adj-033", s)}`,
        r,
        "i-negative"
      )
    ),
    makeSentence("course1-dog-not-big", "Le chien n’est pas grand.", (s, r) =>
      addCopula(
        `${noun("noms-026", s)}は${negativeAdjectiveI("adj-034", s)}`,
        r,
        "i-negative"
      )
    ),
    makeSentence("course1-book-not-old", "Le livre n’est pas vieux.", (s, r) =>
      addCopula(
        `${noun("noms-005", s)}は${negativeAdjectiveI("adj-037", s)}`,
        r,
        "i-negative"
      )
    ),
    makeSentence("course1-book-good", "Le livre est bon.", (s, r) =>
      addCopula(`${noun("noms-005", s)}は${adjective("adj-049", s)}`, r)
    ),
    makeSentence("course1-book-not-good", "Le livre n’est pas bon.", (s, r) =>
      addCopula(
        `${noun("noms-005", s)}は${negativeAdjectiveI("adj-049", s)}`,
        r,
        "i-negative"
      )
    ),
    makeSentence(
      "course1-manga-not-interesting",
      "Le manga n’est pas intéressant.",
      (s, r) =>
        addCopula(
          `${noun("noms-041", s)}は${negativeAdjectiveI("adj-017", s)}`,
          r,
          "i-negative"
        )
    ),
    makeSentence(
      "course1-japanese-difficult",
      "Le japonais est difficile.",
      (s, r) =>
        addCopula(`${noun("noms-008", s)}は${adjective("adj-020", s)}`, r)
    ),
    makeSentence(
      "course1-japanese-not-difficult",
      "Le japonais n’est pas difficile.",
      (s, r) =>
        addCopula(
          `${noun("noms-008", s)}は${negativeAdjectiveI("adj-020", s)}`,
          r,
          "i-negative"
        )
    ),
    makeSentence("course1-cat-not-cute", "Le chat n’est pas mignon.", (s, r) =>
      addCopula(
        `${noun("noms-025", s)}は${negativeAdjectiveI("adj-067", s)}`,
        r,
        "i-negative"
      )
    ),
    makeSentence("course1-cat-big", "Le chat est grand.", (s, r) =>
      addCopula(`${noun("noms-025", s)}は${adjective("adj-034", s)}`, r)
    ),
    makeSentence(
      "course1-student-question",
      "Es-tu étudiant ?",
      (s, r) => `${noun("noms-003", s)}${r === "polite" ? "です" : ""}か`
    ),
    makeSentence(
      "course1-country-question",
      "Es-tu français(e) ?",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-009", s)}${
          r === "polite" ? "です" : ""
        }か`
    ),
    makeSentence(
      "course2-not-like-cats",
      "Je n’aime pas les chats.",
      (s, r) => `${noun("noms-025", s)}が${sukiNegative(s, r)}`
    ),
    makeSentence(
      "course2-not-like-ramen",
      "Je n’aime pas les ramen.",
      (s, r) => `${noun("noms-018", s)}が${sukiNegative(s, r)}`
    ),
    makeSentence(
      "course2-love-ramen",
      "J’adore les ramen.",
      (s, r) =>
        `${noun("noms-018", s)}が${intensifiedSukiOrKirai(true, s)}${
          r === "polite" ? "です" : ""
        }`
    ),
    makeSentence(
      "course2-really-hate-coffee",
      "Je déteste vraiment le café.",
      (s, r) =>
        `${noun("noms-019", s)}が${intensifiedSukiOrKirai(false, s)}${
          r === "polite" ? "です" : ""
        }`
    ),
    makeSentence(
      "course2-not-hate-vegetables",
      "Je ne déteste pas les légumes.",
      (s, r) =>
        `${noun("noms-047", s)}が${adjective("adj-016", s)}じゃない${
          r === "polite" ? "です" : ""
        }`
    ),
    makeSentence(
      "course2-love-music",
      "J’adore la musique.",
      (s, r) =>
        `${noun("noms-020", s)}が${intensifiedSukiOrKirai(true, s)}${
          r === "polite" ? "です" : ""
        }`
    ),
    makeSentence(
      "course2-hate-study",
      "Je déteste étudier.",
      (s, r) =>
        `${noun("noms-031", s)}が${displaySukiOrKirai(false, s)}${
          r === "polite" ? "です" : ""
        }`
    ),
    makeSentence(
      "course2-love-anime",
      "J’adore les animés.",
      (s, r) =>
        `${noun("noms-035", s)}が${intensifiedSukiOrKirai(true, s)}${
          r === "polite" ? "です" : ""
        }`
    ),
    makeSentence(
      "course2-not-like-anime",
      "Je n’aime pas les animés.",
      (s, r) => `${noun("noms-035", s)}が${sukiNegative(s, r)}`
    ),
    makeSentence(
      "course2-read-book",
      "Je lis un livre.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-005", s)}を${verb(
          "verbes-003",
          s,
          r
        )}`
    ),
    makeSentence(
      "course2-eat-onigiri",
      "Je mange un onigiri.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-040", s)}を${verb(
          "verbes-001",
          s,
          r
        )}`
    ),
    makeSentence(
      "course2-watch-film",
      "Je regarde un film.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-013", s)}を${verb(
          "verbes-004",
          s,
          r
        )}`
    ),
    makeSentence(
      "course2-buy-fish",
      "J’achète du poisson.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-048", s)}を${verb(
          "verbes-005",
          s,
          r
        )}`
    ),
    makeSentence(
      "course2-drink-beer",
      "Je bois de la bière.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-076", s)}を${verb(
          "verbes-002",
          s,
          r
        )}`
    ),
    makeSentence(
      "course2-buy-not-new-book",
      "J’achète un livre qui n’est pas neuf.",
      (s, r) =>
        `${noun("noms-043", s)}は${negativeAdjectiveI("adj-036", s)}${noun(
          "noms-005",
          s
        )}を${verb("verbes-005", s, r)}`
    ),
    makeSentence(
      "course2-buy-not-blue-sword",
      "J’achète un sabre qui n’est pas bleu.",
      (s, r) =>
        `${noun("noms-043", s)}は${negativeAdjectiveI("adj-062", s)}${noun(
          "noms-078",
          s
        )}を${verb("verbes-005", s, r)}`
    ),
    makeSentence(
      "course2-drink-delicious-coffee",
      "Je bois un café délicieux.",
      (s, r) =>
        `${noun("noms-043", s)}は${adjectiveBeforeNoun(
          "adj-024",
          "noms-019",
          s
        )}を${verb("verbes-002", s, r)}`
    ),
    makeSentence(
      "course2-love-travel",
      "J’aime voyager.",
      (s, r) =>
        `${noun("noms-023", s)}が${displaySukiOrKirai(true, s)}${
          r === "polite" ? "です" : ""
        }`
    ),
    makeSentence(
      "course2-hate-work",
      "Je déteste le travail.",
      (s, r) =>
        `${noun("noms-030", s)}が${displaySukiOrKirai(false, s)}${
          r === "polite" ? "です" : ""
        }`
    ),
    makeSentence(
      "course2-love-games",
      "J’adore les jeux vidéo.",
      (s, r) =>
        `${noun("noms-024", s)}が${intensifiedSukiOrKirai(true, s)}${
          r === "polite" ? "です" : ""
        }`
    ),
    makeSentence(
      "course2-what-do-you-hate",
      "Qu’est-ce que tu détestes ?",
      (s, r) =>
        `${noun("noms-042", s)}が${displaySukiOrKirai(false, s)}${
          r === "polite" ? "です" : ""
        }か`
    ),
    makeSentence(
      "course2-do-you-like-cats",
      "Aimes-tu les chats ?",
      (s, r) =>
        `${noun("noms-025", s)}が${displaySukiOrKirai(true, s)}${
          r === "polite" ? "です" : ""
        }か`
    ),
    makeSentence(
      "course2-do-you-hate-coffee",
      "Détestes-tu le café ?",
      (s, r) =>
        `${noun("noms-019", s)}が${displaySukiOrKirai(false, s)}${
          r === "polite" ? "です" : ""
        }か`
    ),
    makeSentence(
      "course2-do-you-read-manga",
      "Lis-tu un manga ?",
      (s, r) => `${noun("noms-041", s)}を${verb("verbes-003", s, r)}か`
    ),
    makeSentence(
      "course2-drink-cola-question",
      "Bois-tu du cola ?",
      (s, r) => `${noun("noms-077", s)}を${verb("verbes-002", s, r)}か`
    ),
    makeSentence(
      "course2-dog-eats-meat",
      "Le chien mange de la viande.",
      (s, r) =>
        `${noun("noms-026", s)}は${noun("noms-038", s)}を${verb(
          "verbes-001",
          s,
          r
        )}`
    ),
    makeSentence(
      "course2-cat-drinks-water",
      "Le chat boit de l’eau.",
      (s, r) =>
        `${noun("noms-025", s)}は${noun("noms-037", s)}を${verb(
          "verbes-002",
          s,
          r
        )}`
    ),

    // Cours 3 — combinaisons は・を, adjectifs devant un nom, の et couleurs.
    makeSentence(
      "course3-luffy-eats-ramen",
      "Luffy mange des ramens.",
      (s, r) =>
        `${noun("noms-114", s)}は${noun("noms-018", s)}${particle(
          "object"
        )}${verb("verbes-001", s, "casual")}`
    ),
    makeSentence(
      "course3-naruto-delicious-ramen",
      "Naruto mange des ramens délicieux.",
      (s, r) =>
        `${noun("noms-115", s)}は${adjectiveBeforeNoun(
          "adj-024",
          "noms-018",
          s
        )}${particle("object")}${verb("verbes-001", s, "casual")}`
    ),
    makeSentence(
      "course3-sakura-long-hair",
      "Sakura coupe ses longs cheveux.",
      (s, r) =>
        `${noun("noms-116", s)}は${adjectiveBeforeNoun(
          "adj-070",
          "noms-080",
          s
        )}${particle("object")}${verb("verbes-011", s, "casual")}`
    ),
    makeSentence(
      "course3-small-luffy-large-meat",
      "Le petit Luffy achète un gros morceau de viande.",
      (s, r) =>
        `${adjectiveBeforeNoun(
          "adj-033",
          "noms-114",
          s
        )}は${adjectiveBeforeNoun("adj-034", "noms-038", s)}${particle(
          "object"
        )}${verb("verbes-005", s, "casual")}`
    ),
    makeSentence(
      "course3-edward-old-book",
      "Edward lit un vieux livre.",
      (s, r) =>
        `${noun("noms-117", s)}は${adjectiveBeforeNoun(
          "adj-037",
          "noms-005",
          s
        )}${particle("object")}${verb("verbes-003", s, "casual")}`
    ),
    makeSentence(
      "course3-tanjiro-tough-demon",
      "Tanjiro tranche un démon coriace.",
      (s, r) =>
        `${noun("noms-118", s)}は${adjectiveBeforeNoun(
          "adj-071",
          "noms-085",
          s
        )}${particle("object")}${verb("verbes-011", s, "casual")}`
    ),
    makeSentence(
      "course3-luffy-delicious-meat",
      "Luffy mange de la viande délicieuse.",
      (s, r) =>
        `${noun("noms-114", s)}は${adjectiveBeforeNoun(
          "adj-024",
          "noms-038",
          s
        )}${particle("object")}${verb("verbes-001", s, "casual")}`
    ),
    makeSentence(
      "course3-sakura-sweet-cake",
      "Sakura mange un gâteau sucré.",
      (s, r) =>
        `${noun("noms-116", s)}は${adjectiveBeforeNoun(
          "adj-026",
          "noms-081",
          s
        )}${particle("object")}${verb("verbes-001", s, "casual")}`
    ),
    makeSentence(
      "course3-goku-expensive-drink",
      "Goku boit une boisson chère.",
      (s, r) =>
        `${noun("noms-119", s)}は${adjectiveBeforeNoun(
          "adj-032",
          "noms-082",
          s
        )}${particle("object")}${verb("verbes-002", s, "casual")}`
    ),
    makeSentence(
      "course3-zoro-strange-book",
      "Zoro lit un livre bizarre.",
      (s, r) =>
        `${noun("noms-120", s)}は${adjectiveBeforeNoun(
          "adj-005",
          "noms-005",
          s
        )}${particle("object")}${verb("verbes-003", s, "casual")}`
    ),
    makeSentence(
      "course3-nami-practical-bag",
      "Nami achète un sac pratique.",
      (s, r) =>
        `${noun("noms-121", s)}は${adjectiveBeforeNoun(
          "adj-003",
          "noms-105",
          s
        )}${particle("object")}${verb("verbes-005", s, "casual")}`
    ),
    makeSentence(
      "course3-eren-scary-film",
      "Eren regarde un film effrayant.",
      (s, r) =>
        `${noun("noms-122", s)}は${adjectiveBeforeNoun(
          "adj-031",
          "noms-013",
          s
        )}${particle("object")}${verb("verbes-004", s, "casual")}`
    ),
    makeSentence(
      "course3-hinata-sad-book",
      "Hinata lit un livre triste.",
      (s, r) =>
        `${noun("noms-123", s)}は${adjectiveBeforeNoun(
          "adj-029",
          "noms-005",
          s
        )}${particle("object")}${verb("verbes-003", s, "casual")}`
    ),
    makeSentence(
      "course3-luffy-small-shop",
      "Luffy achète une petite boutique.",
      (s, r) =>
        `${noun("noms-114", s)}は${adjectiveBeforeNoun(
          "adj-033",
          "noms-083",
          s
        )}${particle("object")}${verb("verbes-005", s, "casual")}`
    ),
    makeSentence(
      "course3-sanji-not-delicious-food",
      "Sanji mange un plat qui n’est pas bon.",
      (s, r) =>
        `${noun("noms-126", s)}は${adjectiveBeforeNounNegative(
          "adj-024",
          "noms-032",
          s
        )}${particle("object")}${verb("verbes-001", s, "casual")}`
    ),
    makeSentence(
      "course3-naruto-energetic-dog",
      "Naruto regarde un chien plein d’énergie.",
      (s, r) =>
        `${noun("noms-115", s)}は${adjectiveBeforeNoun(
          "adj-008",
          "noms-026",
          s
        )}${particle("object")}${verb("verbes-004", s, "casual")}`
    ),
    makeSentence(
      "course3-gon-not-easy-book",
      "Gon lit un livre qui n’est pas facile.",
      (s, r) =>
        `${noun("noms-124", s)}は${adjectiveBeforeNounNegative(
          "adj-009",
          "noms-005",
          s
        )}${particle("object")}${verb("verbes-003", s, "casual")}`
    ),
    makeSentence(
      "course3-killua-difficult-book",
      "Killua lit un livre difficile.",
      (s, r) =>
        `${noun("noms-125", s)}は${adjectiveBeforeNoun(
          "adj-020",
          "noms-005",
          s
        )}${particle("object")}${verb("verbes-003", s, "casual")}`
    ),
    makeSentence(
      "course3-luffy-not-heavy-meat",
      "Luffy mange une viande qui n’est pas lourde.",
      (s, r) =>
        `${noun("noms-114", s)}は${adjectiveBeforeNounNegative(
          "adj-028",
          "noms-038",
          s
        )}${particle("object")}${verb("verbes-001", s, "casual")}`
    ),
    makeSentence(
      "course3-nami-famous-shop",
      "Nami achète une boutique célèbre.",
      (s, r) =>
        `${noun("noms-121", s)}は${adjectiveBeforeNoun(
          "adj-006",
          "noms-083",
          s
        )}${particle("object")}${verb("verbes-005", s, "casual")}`
    ),
    makeSentence(
      "course3-eren-dirty-water",
      "Eren boit de l’eau sale.",
      (s, r) =>
        `${noun("noms-122", s)}は${adjectiveBeforeNoun(
          "adj-030",
          "noms-037",
          s
        )}${particle("object")}${verb("verbes-002", s, "casual")}`
    ),
    makeSentence(
      "course3-sakura-unimportant-book",
      "Sakura achète un livre sans importance.",
      (s, r) =>
        `${noun("noms-116", s)}は${adjectiveBeforeNounNegative(
          "adj-007",
          "noms-005",
          s
        )}${particle("object")}${verb("verbes-005", s, "casual")}`
    ),
    makeSentence(
      "course3-hisoka-scary-book",
      "Hisoka lit un livre effrayant.",
      (s, r) =>
        `${noun("noms-127", s)}は${adjectiveBeforeNoun(
          "adj-031",
          "noms-005",
          s
        )}${particle("object")}${verb("verbes-003", s, "casual")}`
    ),
    makeSentence(
      "course3-naruto-practical-hotel",
      "Naruto réserve un hôtel pratique.",
      (s, r) =>
        `${noun("noms-115", s)}は${adjectiveBeforeNoun(
          "adj-003",
          "noms-084",
          s
        )}${particle("object")}${verb("verbes-013", s, "casual")}`
    ),
    makeSentence(
      "course3-kakashi-sharingan",
      "C’est le Sharingan de Kakashi.",
      (s, r) => `${noun("noms-128", s)}の${noun("noms-087", s)}です`
    ),
    makeSentence(
      "course3-hero-legend",
      "C’est la légende du héros.",
      (s, r) => `${noun("noms-089", s)}の${noun("noms-088", s)}です`
    ),
    makeSentence(
      "course3-legend-hero",
      "C’est le héros de la légende.",
      (s, r) => `${noun("noms-088", s)}の${noun("noms-089", s)}です`
    ),
    makeSentence(
      "course3-naruto-kunai",
      "C’est le kunai de Naruto.",
      (s, r) => `${noun("noms-115", s)}の${noun("noms-086", s)}です`
    ),
    makeSentence(
      "course3-konoha-shinobi",
      "C’est le ninja de Konoha.",
      (s, r) => `${noun("noms-090", s)}の${noun("noms-091", s)}です`
    ),
    makeSentence(
      "course3-magic-power",
      "Le pouvoir de la magie.",
      (s, r) => `${noun("noms-092", s)}の${noun("noms-093", s)}`
    ),
    makeSentence(
      "course3-east-blue-pirates",
      "Les pirates d’East Blue.",
      (s, r) => `${noun("noms-129", s)}の${noun("noms-074", s)}`
    ),
    makeSentence(
      "course3-strawhat-crew",
      "L’équipage du Chapeau de paille.",
      (s, r) => `${noun("noms-112", s)}の${noun("noms-113", s)}`
    ),
    makeSentence(
      "course3-naruto-dream",
      "C’est le rêve de Naruto.",
      (s, r) => `${noun("noms-115", s)}の${noun("noms-094", s)}です`
    ),
    makeSentence(
      "course3-tanjiro-sword",
      "C’est l’épée de Tanjiro.",
      (s, r) => `${noun("noms-118", s)}の${noun("noms-095", s)}です`
    ),
    makeSentence(
      "course3-luffy-red-hat",
      "Le chapeau de Luffy est rouge.",
      (s, r) =>
        `${noun("noms-114", s)}の${noun("noms-053", s)}は${adjective(
          "adj-061",
          s
        )}です`
    ),
    makeSentence(
      "course3-goku-power-amazing",
      "La puissance de Goku est incroyable.",
      (s, r) =>
        `${noun("noms-119", s)}の${noun("noms-093", s)}は${adjective(
          "adj-025",
          s
        )}です`
    ),
    makeSentence(
      "course3-moon-princess",
      "C’est la princesse de la Lune.",
      (s, r) => `${noun("noms-130", s)}の${noun("noms-096", s)}です`
    ),
    makeSentence(
      "course3-hero-school",
      "L’école des héros est le lycée Yuei.",
      (s, r) =>
        `${noun("noms-089", s)}の${noun("noms-065", s)}は${noun(
          "noms-097",
          s
        )}です`
    ),
    makeSentence(
      "course3-akatsuki-members",
      "Les membres de l’Akatsuki sont des personnes mauvaises.",
      (s, r) =>
        `${noun("noms-098", s)}の${noun("noms-099", s)}は${adjectiveBeforeNoun(
          "adj-040",
          "noms-016",
          s
        )}です`
    ),
    makeSentence(
      "course3-dark-magic-dangerous",
      "La magie des ténèbres est dangereuse.",
      (s, r) =>
        addCopula(
          `${noun("noms-100", s)}の${noun("noms-092", s)}は${adjective(
            "adj-072",
            s
          )}`,
          r,
          "na-predicate"
        )
    ),
    makeSentence(
      "course3-steel-alchemist-strong",
      "L’alchimiste d’acier est fort.",
      (s, r) =>
        `${noun("noms-133", s)}の${noun("noms-101", s)}は${adjective(
          "adj-022",
          s
        )}`
    ),
    makeSentence(
      "course3-luffy-friend-eats-meat",
      "L’ami de Luffy mange de la viande.",
      (s, r) =>
        `${noun("noms-114", s)}の${noun("noms-064", s)}は${noun(
          "noms-038",
          s
        )}${particle("object")}${verb("verbes-001", s, "casual")}`
    ),
    makeSentence(
      "course3-usopp-town",
      "La ville d’Usopp.",
      (s, r) => `${noun("noms-147", s)}の${noun("noms-012", s)}`
    ),
    makeSentence(
      "course3-usopp-town-people",
      "Les habitants de la ville d’Usopp.",
      (s, r) =>
        `${noun("noms-147", s)}の${noun("noms-012", s)}の${noun("noms-016", s)}`
    ),
    makeSentence(
      "course3-usopp-town-people-money",
      "L’argent des habitants de la ville d’Usopp.",
      (s, r) =>
        `${noun("noms-147", s)}の${noun("noms-012", s)}の${noun(
          "noms-016",
          s
        )}の${noun("noms-033", s)}`
    ),
    makeSentence(
      "course3-luffy-father",
      "C’est le père de Luffy.",
      (s, r) => `${noun("noms-114", s)}の${noun("noms-103", s)}です`
    ),
    makeSentence(
      "course3-happy-fish",
      "C’est le poisson de Happy.",
      (s, r) => `${noun("noms-104", s)}の${noun("noms-048", s)}です`
    ),
    makeSentence(
      "course3-pink-shoes",
      "Ce sont des chaussures roses.",
      (s, r) => `${noun("noms-108", s)}の${noun("noms-102", s)}です`
    ),
    makeSentence(
      "course3-green-car-fast",
      "La voiture verte est rapide.",
      (s, r) =>
        `${noun("noms-106", s)}の${noun("noms-015", s)}は${adjective(
          "adj-038",
          s
        )}です`
    ),
    makeSentence(
      "course3-pink-phone-expensive",
      "Le téléphone rose est cher.",
      (s, r) =>
        `${noun("noms-108", s)}の${noun("noms-131", s)}は${adjective(
          "adj-032",
          s
        )}です`
    ),
    makeSentence(
      "course3-red-pirate-orange-vegetable",
      "Le pirate rouge mange un légume orange.",
      (s, r) =>
        `${adjectiveBeforeNoun("adj-061", "noms-074", s)}は${noun(
          "noms-107",
          s
        )}の${noun("noms-047", s)}${particle("object")}${verb(
          "verbes-001",
          s,
          "casual"
        )}`
    ),
    makeSentence(
      "course3-green-car-question",
      "La voiture verte est-elle rapide ?",
      (s, r) =>
        `${noun("noms-106", s)}の${noun("noms-015", s)}は${adjective(
          "adj-038",
          s
        )}ですか`
    ),
    makeSentence(
      "course3-not-new-pink-phone",
      "Nami achète un téléphone qui n’est pas cher.",
      (s, r) =>
        `${noun("noms-121", s)}は${adjectiveBeforeNounNegative(
          "adj-032",
          "noms-131",
          s
        )}${particle("object")}${verb("verbes-005", s, "casual")}`
    ),
    makeSentence(
      "course3-hotel-reservation-question",
      "Naruto réserve-t-il un hôtel ?",
      (s, r) =>
        `${noun("noms-115", s)}は${noun("noms-084", s)}${particle(
          "object"
        )}${verb("verbes-013", s, "casual")}か`
    ),
    makeSentence(
      "course3-cook-ramen",
      "Goku cuisine des ramens.",
      (s, r) =>
        `${noun("noms-119", s)}は${noun("noms-018", s)}${particle(
          "object"
        )}${verb("verbes-014", s, "casual")}`
    ),
    makeSentence(
      "course3-travel-to-moon",
      "L’équipage voyage.",
      (s, r) => `${noun("noms-113", s)}は${verb("verbes-015", s, "casual")}`
    ),
    makeSentence(
      "course3-hero-reads-old-book",
      "Le héros lit un vieux livre.",
      (s, r) =>
        `${noun("noms-089", s)}は${adjectiveBeforeNoun(
          "adj-037",
          "noms-005",
          s
        )}${particle("object")}${verb("verbes-003", s, "casual")}`
    ),
    makeSentence(
      "course3-happy-drinks-orange",
      "Happy boit une boisson à l’orange.",
      (s, r) =>
        `${noun("noms-104", s)}は${noun("noms-107", s)}の${noun(
          "noms-082",
          s
        )}${particle("object")}${verb("verbes-002", s, "casual")}`
    ),
    makeSentence(
      "course3-naruto-buys-green-car",
      "Naruto achète une voiture verte.",
      (s, r) =>
        `${noun("noms-115", s)}は${noun("noms-106", s)}の${noun(
          "noms-015",
          s
        )}${particle("object")}${verb("verbes-005", s, "casual")}`
    ),
    makeSentence(
      "course3-sakura-cuts-hair-question",
      "Sakura coupe-t-elle les cheveux longs ?",
      (s, r) =>
        `${noun("noms-116", s)}は${adjectiveBeforeNoun(
          "adj-070",
          "noms-080",
          s
        )}${particle("object")}${verb("verbes-011", s, "casual")}か`
    ),
    makeSentence(
      "c4-nani-yomimasu",
      "Que lis-tu ?",
      (s, r) => `${noun("noms-042", s)}を${verb("verbes-003", s, r)}か`
    ),
    makeSentence(
      "c4-nan-no-eiga",
      "De quel genre de film s’agit-il ?",
      (s, r) => `${nan(s)}の${noun("noms-013", s)}ですか`
    ),
    makeSentence(
      "c4-nani-sagashimasu",
      "Que cherches-tu ?",
      (s, r) => `${noun("noms-042", s)}を${verb("verbes-049", s, r)}か`
    ),
    makeSentence(
      "c4-nani-kaimasu",
      "Qu’achètes-tu ?",
      (s, r) => `${noun("noms-042", s)}を${verb("verbes-005", s, r)}か`
    ),
    makeSentence(
      "c4-doko-eki",
      "Où est la gare ?",
      (s, r) => `${noun("noms-011", s)}は${questionWord("noms-148", s)}ですか`
    ),
    makeSentence(
      "c4-dore-gurai-eki",
      "À quelle distance / combien de temps se trouve la gare ?",
      (s, r) => `${noun("noms-011", s)}は${questionWord("noms-152", s)}ですか`
    ),
    makeSentence(
      "c4-ikura-harau",
      "Combien paies-tu ?",
      (s, r) => `${questionWord("noms-150", s)}を${verb("verbes-050", s, r)}か`
    ),
    makeSentence(
      "c4-nedan-ikura",
      "Quel est le prix ?",
      (s, r) => `${noun("noms-156", s)}は${questionWord("noms-150", s)}ですか`
    ),
    makeSentence(
      "c4-ikutsu-taberu",
      "Combien en manges-tu ?",
      (s, r) => `${questionWord("noms-151", s)}${verb("verbes-001", s, r)}か`
    ),
    makeSentence(
      "c4-hoteru-dore-gurai",
      "Combien de temps dure le séjour à l’hôtel ?",
      (s, r) => `${noun("noms-084", s)}は${questionWord("noms-152", s)}ですか`
    ),
    makeSentence(
      "c4-resutoran-nan-no",
      "Quel type de restaurant cherches-tu ?",
      (s, r) =>
        `${nan(s)}の${noun("noms-155", s)}を${verb("verbes-049", s, r)}か`
    ),
    makeSentence(
      "c4-nani-ga-suki",
      "Qu’est-ce que tu aimes ?",
      (s, r) => `${noun("noms-042", s)}が${displaySukiOrKirai(true, s)}ですか`
    ),
    makeSentence(
      "c4-nani-desu",
      "Qu’est-ce que c’est ?",
      (s, r) => `${nan(s)}ですか`
    ),
    makeSentence(
      "c4-dore-kaimasu",
      "Lequel achètes-tu ?",
      (s, r) => `${questionWord("noms-149", s)}を${verb("verbes-005", s, r)}か`
    ),
    makeSentence(
      "c4-ikura-desu",
      "Combien ça coûte ?",
      (s, r) => `${questionWord("noms-150", s)}ですか`
    ),
    makeSentence(
      "c4-ikutsu-desu",
      "Combien y en a-t-il ?",
      (s, r) => `${questionWord("noms-151", s)}ですか`
    ),
    makeSentence(
      "c4-hanasu-masu",
      "Je parle japonais.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-008", s)}を${verb(
          "verbes-032",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-kaku-masu",
      "J’écris un livre.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-005", s)}を${verb(
          "verbes-031",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-mimasen-anime",
      "Je ne regarde pas d’animé.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-035", s)}を${
          r === "polite"
            ? negativePoliteVerb("verbes-004", s)
            : s === "kana"
            ? "みない"
            : "見ない"
        }`
    ),
    makeSentence(
      "c4-nomimasen-mizu",
      "Je ne bois pas d’eau.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-037", s)}を${
          r === "polite"
            ? negativePoliteVerb("verbes-002", s)
            : s === "kana"
            ? "のまない"
            : "飲まない"
        }`
    ),
    makeSentence(
      "c4-akemasu-doa",
      "J’ouvre la porte.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-161", s)}を${verb(
          "verbes-017",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-shimemasu-doa",
      "Je ferme la porte.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-161", s)}を${verb(
          "verbes-018",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-oshieru-nihongo",
      "J’enseigne le japonais.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-008", s)}を${verb(
          "verbes-019",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-matsu-train",
      "J’attends le train.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-067", s)}を${verb(
          "verbes-039",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-hairu-chikatetsu",
      "J’entre dans le métro.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-154", s)}に${verb(
          "verbes-046",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-tomaru-hoteru",
      "Je séjourne à l’hôtel.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-084", s)}に${verb(
          "verbes-051",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-kangaeru-book",
      "Je réfléchis à un livre.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-005", s)}を${verb(
          "verbes-020",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-oyogu-sakana",
      "Le poisson nage.",
      (s, r) => `${noun("noms-048", s)}は${verb("verbes-034", s, r)}`
    ),
    makeSentence(
      "c4-kaeru-eki",
      "Je rentre de la gare.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-011", s)}から${verb(
          "verbes-042",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-nugu-kutsu",
      "J’enlève mes chaussures.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-102", s)}を${verb(
          "verbes-048",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-nihonjin-anime",
      "Les Japonais regardent des animés.",
      (s, r) =>
        `${noun("noms-001", s)}は${noun("noms-035", s)}を${verb(
          "verbes-004",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-train-ticket-search",
      "Je cherche un billet de train.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-067", s)}の${noun(
          "noms-160",
          s
        )}を${verb("verbes-049", s, r)}`
    ),
    makeSentence(
      "c4-cook-fish",
      "Je cuisine du poisson délicieux.",
      (s, r) =>
        `${noun("noms-043", s)}は${adjectiveBeforeNoun(
          "adj-024",
          "noms-048",
          s
        )}を${verb("verbes-014", s, r)}`
    ),
    makeSentence(
      "c4-get-up",
      "Je me lève.",
      (s, r) => `${noun("noms-043", s)}は${verb("verbes-016", s, r)}`
    ),
    makeSentence(
      "c4-sleep",
      "Je dors.",
      (s, r) => `${noun("noms-043", s)}は${verb("verbes-010", s, r)}`
    ),
    makeSentence(
      "c4-walk",
      "Je marche.",
      (s, r) => `${noun("noms-043", s)}は${verb("verbes-035", s, r)}`
    ),
    makeSentence(
      "c4-answer",
      "Je réponds.",
      (s, r) => `${noun("noms-043", s)}は${verb("verbes-021", s, r)}`
    ),
    makeSentence(
      "c4-decide",
      "Je décide.",
      (s, r) => `${noun("noms-043", s)}は${verb("verbes-025", s, r)}`
    ),
    makeSentence(
      "c4-begin",
      "Je commence.",
      (s, r) => `${noun("noms-043", s)}は${verb("verbes-022", s, r)}`
    ),
    makeSentence(
      "c4-play",
      "Je joue.",
      (s, r) => `${noun("noms-043", s)}は${verb("verbes-040", s, r)}`
    ),
    makeSentence(
      "c4-hurry",
      "Je me dépêche.",
      (s, r) => `${noun("noms-043", s)}は${verb("verbes-047", s, r)}`
    ),
    makeSentence(
      "c4-take-ticket",
      "Je prends un billet.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-160", s)}を${verb(
          "verbes-045",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-borrow-book",
      "J’emprunte un livre.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-005", s)}を${verb(
          "verbes-026",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-give-book",
      "Je donne un livre.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-005", s)}を${verb(
          "verbes-028",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-enter-building",
      "J’entre dans le bâtiment.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-153", s)}に${verb(
          "verbes-046",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-how-many-anime",
      "Combien d’animés regardes-tu ?",
      (s, r) =>
        `${questionWord("noms-151", s)}${noun("noms-035", s)}を${verb(
          "verbes-004",
          s,
          r
        )}か`
    ),
    makeSentence(
      "c4-wakaru",
      "Je comprends le japonais.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-008", s)}が${verb(
          "verbes-052",
          s,
          r
        )}`
    ),
    makeSentence(
      "c4-wakaru-negative",
      "Je ne comprends pas le japonais.",
      (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-008", s)}が${
          r === "polite"
            ? negativePoliteVerb("verbes-052", s)
            : s === "kana"
            ? "わからない"
            : "分からない"
        }`
    ),
    makeSentence("c5-kosoado-01", "Je lis ce livre (près de moi).", (s) =>
      s === "kana" ? "わたしはこのほんをよむ。" : "私はこの本を読む。"
    ),
    makeSentence("c5-kosoado-02", "Tu bois cette eau (près de toi).", (s) =>
      s === "kana" ? "あなたはそのみずをのむ。" : "あなたはその水を飲む。"
    ),
    makeSentence(
      "c5-kosoado-03",
      "Cette personne (loin de nous) chante une chanson.",
      (s) => (s === "kana" ? "あのひとはうたをうたう。" : "あの人は歌を歌う。")
    ),
    makeSentence(
      "c5-kosoado-04",
      "L’enfant mange cette friandise (près de moi).",
      (s) =>
        s === "kana"
          ? "こどもはこのおかしをたべる。"
          : "子供はこのお菓子を食べる。"
    ),
    makeSentence("c5-kosoado-05", "J’écris cette lettre (près de toi).", (s) =>
      s === "kana" ? "わたしはそのてがみをかく。" : "私はその手紙を書く。"
    ),
    makeSentence(
      "c5-kosoado-06",
      "Ce chat (loin de nous) mange du poisson.",
      (s) =>
        s === "kana" ? "あのねこはさかなをたべる。" : "あの猫は魚を食べる。"
    ),
    makeSentence("c5-kosoado-07", "Tu connais cette gare (près de moi).", (s) =>
      s === "kana" ? "あなたはこのえきをしる。" : "あなたはこの駅を知る。"
    ),
    makeSentence(
      "c5-kosoado-08",
      "J’écoute cette chanson (près de toi).",
      (s) => (s === "kana" ? "わたしはそのうたをきく。" : "私はその歌を聞く。")
    ),
    makeSentence(
      "c5-kosoado-09",
      "Cette personne (loin de nous) lit ce livre (près de moi).",
      (s) =>
        s === "kana" ? "あのひとはこのほんをよむ。" : "あの人はこの本を読む。"
    ),
    makeSentence(
      "c5-kosoado-10",
      "L’enfant boit cette eau (près de toi).",
      (s) =>
        s === "kana" ? "こどもはそのみずをのむ。" : "子供はその水を飲む。"
    ),
    makeSentence(
      "c5-kosoado-11",
      "Je regarde cet oiseau (loin de nous).",
      (s) => (s === "kana" ? "わたしはあのとりをみる。" : "私はあの鳥を見る。")
    ),
    makeSentence("c5-kosoado-12", "Tu bois ce thé (près de moi).", (s) =>
      s === "kana" ? "あなたはこのおちゃをのむ。" : "あなたはこのお茶を飲む。"
    ),
    makeSentence(
      "c5-kosoado-13",
      "Cette personne (loin de nous) écrit cette lettre (près de toi).",
      (s) =>
        s === "kana"
          ? "あのひとはそのてがみをかく。"
          : "あの人はその手紙を書く。"
    ),
    makeSentence("c5-kosoado-14", "Je mange ce poisson (près de moi).", (s) =>
      s === "kana" ? "わたしはこのさかなをたべる。" : "私はこの魚を食べる。"
    ),
    makeSentence(
      "c5-kosoado-15",
      "L’enfant écoute cette chanson (loin de nous).",
      (s) =>
        s === "kana" ? "こどもはあのうたをきく。" : "子供はあの歌を聞く。"
    ),
    makeSentence(
      "c5-kosoado-16",
      "Tu manges cette friandise (près de toi).",
      (s) =>
        s === "kana"
          ? "あなたはそのおかしをたべる。"
          : "あなたはそのお菓子を食べる。"
    ),
    makeSentence(
      "c5-kosoado-17",
      "Je connais cette ville (près de moi).",
      (s) => (s === "kana" ? "わたしはこのまちをしる。" : "私はこの町を知る。")
    ),
    makeSentence(
      "c5-kosoado-18",
      "Ce chat (loin de nous) mange ce poisson (près de toi).",
      (s) =>
        s === "kana"
          ? "あのねこはそのさかなをたべる。"
          : "あの猫はその魚を食べる。"
    ),
    makeSentence("c5-kosoado-19", "Tu lis cette lettre (loin de nous).", (s) =>
      s === "kana" ? "あなたはあのてがみをよむ。" : "あなたはあの手紙を読む。"
    ),
    makeSentence(
      "c5-kosoado-20",
      "Je regarde cette étoile (loin de nous).",
      (s) => (s === "kana" ? "わたしはあのほしをみる。" : "私はあの星を見る。")
    ),
    makeSentence(
      "c5-kosoado-21",
      "L’enfant regarde ce nuage (près de moi).",
      (s) =>
        s === "kana" ? "こどもはこのくもをみる。" : "子供はこの雲を見る。"
    ),
    makeSentence(
      "c5-kosoado-22",
      "Cette personne (loin de nous) connaît cette gare (près de toi).",
      (s) =>
        s === "kana" ? "あのひとはそのえきをしる。" : "あの人はその駅を知る。"
    ),
    makeSentence("c5-kosoado-23", "Je tiens ce parapluie (près de moi).", (s) =>
      s === "kana" ? "わたしはこのかさをもつ。" : "私はこの傘を持つ。"
    ),
    makeSentence(
      "c5-kosoado-24",
      "Tu marches dans cette forêt (loin de nous).",
      (s) =>
        s === "kana" ? "あなたはあのもりをあるく。" : "あなたはあの森を歩く。"
    ),
    makeSentence(
      "c5-kosoado-25",
      "L’enfant regarde cette fleur (près de toi).",
      (s) =>
        s === "kana" ? "こどもはそのはなをみる。" : "子供はその花を見る。"
    ),
    makeSentence(
      "c5-kosoado-26",
      "Je chante cette chanson (près de moi).",
      (s) =>
        s === "kana" ? "わたしはこのうたをうたう。" : "私はこの歌を歌う。"
    ),
    makeSentence(
      "c5-kosoado-27",
      "Cette personne (loin de nous) boit ce thé (près de toi).",
      (s) =>
        s === "kana"
          ? "あのひとはそのおちゃをのむ。"
          : "あの人はそのお茶を飲む。"
    ),
    makeSentence("c5-kosoado-28", "Tu manges cet œuf (près de moi).", (s) =>
      s === "kana" ? "あなたはこのたまごをたべる。" : "あなたはこの卵を食べる。"
    ),
    makeSentence("c5-kosoado-29", "Je lis ce livre (loin de nous).", (s) =>
      s === "kana" ? "わたしはあのほんをよむ。" : "私はあの本を読む。"
    ),
    makeSentence(
      "c5-kosoado-30",
      "L’enfant boit cette eau (près de moi).",
      (s) =>
        s === "kana" ? "こどもはこのみずをのむ。" : "子供はこの水を飲む。"
    ),
    makeSentence("c5-nani-nan", "Qu’est-ce que c’est ?", (s) =>
      s === "kana" ? "それはなんですか。" : "それは何ですか。"
    ),
    makeSentence("c5-doko-hotel", "Où se trouve l’hôtel ?", (s) =>
      s === "kana" ? "ホテルはどこにありますか。" : "ホテルはどこにありますか。"
    ),
    makeSentence("c5-dore-choice", "Lequel achètes-tu ?", (s) =>
      s === "kana" ? "どれをかいますか。" : "どれを買いますか。"
    ),
    makeSentence(
      "c5-dore-gurai-duration",
      "Combien de temps cela prend-il environ ?",
      (s) =>
        s === "kana" ? "どれぐらいかかりますか。" : "どれぐらいかかりますか。"
    ),
    makeSentence("c5-gozen-seven", "Il est sept heures du matin.", (s) =>
      s === "kana" ? "ごぜんしちじです。" : "午前七時です。"
    ),
    makeSentence(
      "c5-gozen-seven-okiru",
      "Je me lève à sept heures du matin.",
      (s) =>
        s === "kana" ? "ごぜんしちじにおきます。" : "午前七時に起きます。"
    ),
    makeSentence(
      "c5-gogo-seven-cook",
      "Je cuisine à sept heures du soir.",
      (s) =>
        s === "kana" ? "ごごしちじにりょうりします。" : "午後七時に料理します。"
    ),
    makeSentence("c5-eleven-oh-two", "Il est onze heures deux du matin.", (s) =>
      s === "kana" ? "ごぜんじゅういちじにふんです。" : "午前十一時二分です。"
    ),
    makeSentence("c5-six-oh-two", "Il est six heures deux du matin.", (s) =>
      s === "kana" ? "ごぜんろくじにふんです。" : "午前六時二分です。"
    ),
    makeSentence(
      "c5-six-forty-three",
      "Il est six heures quarante-trois.",
      (s) =>
        s === "kana" ? "ろくじよんじゅうさんぷんです。" : "六時四十三分です。"
    ),
    makeSentence("c5-gogo-ten", "Il est dix heures du soir.", (s) =>
      s === "kana" ? "ごごじゅうじです。" : "午後十時です。"
    ),
    makeSentence("c5-eki-doko", "Où est la gare ?", (s) =>
      s === "kana" ? "えきはどこですか。" : "駅はどこですか。"
    ),
    makeSentence("c5-toire-doko", "Où sont les toilettes ?", (s) =>
      s === "kana" ? "トイレはどこですか。" : "トイレはどこですか。"
    ),
    makeSentence("c5-konbini-doko", "Où est le konbini ?", (s) =>
      s === "kana" ? "コンビニはどこですか。" : "コンビニはどこですか。"
    ),
    makeSentence("c5-doko-ikeba", "Où devrais-je aller ?", (s) =>
      s === "kana" ? "どこにいけばいいですか。" : "どこに行けばいいですか。"
    ),
    makeSentence("c5-bus-tei-doko", "Où est l’arrêt de bus ?", (s) =>
      s === "kana" ? "バスていはどこですか。" : "バス停はどこですか。"
    ),
    makeSentence("c5-kore-ikura", "Combien coûte ceci ?", (s) =>
      s === "kana" ? "これはいくらですか。" : "これはいくらですか。"
    ),
    makeSentence("c5-kippu-ikura", "Combien coûte le ticket ?", (s) =>
      s === "kana" ? "きっぷはいくらですか。" : "切符はいくらですか。"
    ),
    makeSentence("c5-zenbu-ikura", "Combien ça coûte en tout ?", (s) =>
      s === "kana" ? "ぜんぶでいくらですか。" : "全部でいくらですか。"
    ),
    makeSentence("c5-ikutsu-kaimasu", "Vous en achetez combien ?", (s) =>
      s === "kana" ? "いくつかいますか。" : "いくつ買いますか。"
    ),
    makeSentence("c5-ikutsu-tabemasu", "Tu en manges combien ?", (s) =>
      s === "kana" ? "いくつたべますか。" : "いくつ食べますか。"
    ),
    makeSentence(
      "c5-aruite-doregurai",
      "C’est à combien de minutes à pied ?",
      (s) =>
        s === "kana" ? "あるいてどれぐらいですか。" : "歩いてどれぐらいですか。"
    ),
    makeSentence("c5-chikatetsu-doregurai", "C’est à combien en métro ?", (s) =>
      s === "kana"
        ? "ちかてつでどれぐらいですか。"
        : "地下鉄でどれぐらいですか。"
    ),
    makeSentence(
      "c5-konbini-doregurai",
      "Le konbini est à environ combien ?",
      (s) =>
        s === "kana"
          ? "コンビニはどれぐらいですか。"
          : "コンビニはどれぐらいですか。"
    ),
    makeSentence("c5-gofun-gurai", "C’est environ cinq minutes.", (s) =>
      s === "kana" ? "ごふんぐらいです。" : "五分ぐらいです。"
    ),
    makeSentence("c5-tooi-desuka", "Est-ce loin ?", (s) =>
      s === "kana" ? "とおいですか。" : "遠いですか。"
    ),
  ];

  const particles = [
    {
      id: "p-course1-manga-question",
      answer: "か",
      hint: "か se place à la fin pour former une question fermée.",
      build: (s, r) =>
        `${noun("noms-041", s)}は${adjective("adj-017", s)}${
          r === "polite" ? "です" : ""
        }□`,
    },
    {
      id: "p-topic-cat",
      answer: "は",
      hint: "は marque le thème de la phrase.",
      build: (s) =>
        `${adjectiveBeforeNoun("adj-013", "noms-025", s)}□${noun(
          "noms-017",
          s
        )}が${displaySukiOrKirai(true, s)}です`,
    },
    {
      id: "p-like-sushi",
      answer: "が",
      hint: "Avec 好き・嫌い, le mot aimé ou détesté se marque avec が.",
      build: (s) =>
        `${noun("noms-025", s)}は${noun("noms-017", s)}□${displaySukiOrKirai(
          true,
          s
        )}です`,
    },
    {
      id: "p-object-manga",
      answer: "を",
      hint: "を marque l’objet direct du verbe.",
      build: (s) =>
        `${noun("noms-043", s)}は${adjectiveBeforeNoun(
          "adj-017",
          "noms-041",
          s
        )}□${verb("verbes-003", s, "casual")}`,
    },
    {
      id: "p-topic-water",
      answer: "は",
      hint: "Le thème de la phrase se place avant は.",
      build: (s) =>
        `${noun("noms-043", s)}□${noun("noms-037", s)}を${verb(
          "verbes-002",
          s,
          "casual"
        )}`,
    },
    {
      id: "p-topic-film",
      answer: "は",
      hint: "La phrase décrit le film : c’est le thème.",
      build: (s) => `${noun("noms-013", s)}□${adjective("adj-017", s)}`,
    },
    {
      id: "p-topic-dislike",
      answer: "は",
      hint: "Le sujet de la phrase est le thème annoncé.",
      build: (s) =>
        `${noun("noms-043", s)}□${noun("noms-017", s)}が${displaySukiOrKirai(
          false,
          s
        )}`,
    },
    {
      id: "p-topic-onigiri",
      answer: "は",
      hint: "La phrase parle des onigiris noirs : は marque le thème.",
      build: (s) =>
        `${adjectiveBeforeNoun("adj-065", "noms-040", s)}□${adjective(
          "adj-024",
          s
        )}`,
    },
    {
      id: "p-object-book",
      answer: "を",
      hint: "Le livre est ce que l’on achète.",
      build: (s) =>
        `${noun("noms-043", s)}は${adjectiveBeforeNoun(
          "adj-036",
          "noms-005",
          s
        )}□${verb("verbes-005", s, "casual")}`,
    },
    {
      id: "p-like-rain",
      answer: "が",
      hint: "Avec 嫌い, la chose détestée est marquée par が.",
      build: (s) =>
        `${noun("noms-025", s)}は${noun("noms-027", s)}□${displaySukiOrKirai(
          false,
          s
        )}`,
    },
    {
      id: "p-object-study",
      answer: "を",
      hint: "Le japonais est le contenu de l’action d’étudier.",
      build: (s) =>
        `${noun("noms-043", s)}は${noun("noms-008", s)}□${verb(
          "verbes-006",
          s,
          "casual"
        )}`,
    },
    {
      id: "p-topic-anime",
      answer: "は",
      hint: "L’animé est ce dont on parle dans cette phrase.",
      build: (s) => `${noun("noms-035", s)}□${adjective("adj-005", s)}じゃない`,
    },
    {
      id: "p-object-coffee",
      answer: "を",
      hint: "Le café est ce que l’on boit.",
      build: (s) =>
        `${noun("noms-043", s)}は${noun("noms-019", s)}□${verb(
          "verbes-002",
          s,
          "casual"
        )}`,
    },
    {
      id: "p-like-cat",
      answer: "が",
      hint: "Avec 好き, ce que l’on aime est marqué par が.",
      build: (s) =>
        `${noun("noms-043", s)}は${noun("noms-025", s)}□${displaySukiOrKirai(
          true,
          s
        )}`,
    },
    {
      id: "p-subject-japanese",
      answer: "は",
      hint: "は annonce le thème : ici, on parle de la langue japonaise.",
      build: (s) => `${noun("noms-008", s)}□${adjective("adj-010", s)}じゃない`,
    },
    {
      id: "p-object-sushi",
      answer: "を",
      hint: "Les sushis sont ce que l’on mange ; l’objet direct prend を.",
      build: (s) =>
        `${noun("noms-043", s)}は${noun("noms-017", s)}□${verb(
          "verbes-001",
          s,
          "casual"
        )}`,
    },
    {
      id: "p-question-film",
      answer: "か",
      hint: "か se place à la fin de la phrase pour former une question fermée : 映画は面白いですか。",
      build: (s, r) =>
        `${noun("noms-013", s)}は${adjective("adj-017", s)}${
          r === "polite" ? "です" : ""
        }□`,
    },
    {
      id: "p-question-skill",
      answer: "か",
      hint: "上手（じょうず） signifie doué ; か se place à la fin de la question : 日本語が上手ですか。",
      build: (s, r) =>
        `${noun("noms-008", s)}が${adjective("adj-001", s)}${
          r === "polite" ? "です" : ""
        }□`,
    },
    {
      id: "p-question-study",
      answer: "か",
      hint: "か arrive après le verbe : 勉強しますか。",
      build: (s, r) => `${noun("noms-008", s)}を${verb("verbes-006", s, r)}□`,
    },
    {
      id: "p-question-negative",
      answer: "か",
      hint: "Une question peut aussi porter sur une forme négative : 上手じゃありませんか。",
      build: (s, r) =>
        `${adjective("adj-001", s)}${
          r === "polite" ? "じゃありません" : "じゃない"
        }□`,
    },
    {
      id: "p-question-like",
      answer: "か",
      hint: "Dans une question avec 好き, garde が puis ajoute か à la fin.",
      build: (s, r) =>
        `${noun("noms-025", s)}は${noun("noms-017", s)}が${displaySukiOrKirai(
          true,
          s
        )}${r === "polite" ? "です" : ""}□`,
    },
    {
      id: "p-topic-room",
      answer: "は",
      hint: "La pièce est le thème de la phrase ; on place は après 部屋.",
      build: (s) => `${noun("noms-010", s)}□${adjective("adj-011", s)}です`,
    },
    {
      id: "p-object-japanese",
      answer: "を",
      hint: "勉強する est l’action d’étudier : 日本語 est ce qu’on étudie.",
      build: (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-008", s)}□${verb(
          "verbes-006",
          s,
          r
        )}`,
    },
    {
      id: "p-like-vegetables",
      answer: "が",
      hint: "Avec 嫌い, la chose détestée est marquée par が.",
      build: (s) =>
        `${noun("noms-026", s)}は${noun("noms-047", s)}□${displaySukiOrKirai(
          false,
          s
        )}`,
    },
    {
      id: "p-question-anime",
      answer: "か",
      hint: "Pour demander si l’animé est bizarre, ajoute か à la fin : アニメは変ですか。",
      build: (s, r) =>
        `${noun("noms-035", s)}は${adjective("adj-005", s)}${
          r === "polite" ? "です" : ""
        }□`,
    },
    {
      id: "p-course2-like-cats",
      answer: "が",
      hint: "Avec 好き, l’élément aimé est marqué par が : ねこがすきです。",
      build: (s, r) =>
        `${noun("noms-025", s)}□${displaySukiOrKirai(true, s)}${
          r === "polite" ? "です" : ""
        }`,
    },
    {
      id: "p-course2-question-nani",
      answer: "か",
      hint: "か se place à la fin pour transformer la phrase en question : なにがすきですか。",
      build: (s, r) =>
        `${noun("noms-042", s)}が${displaySukiOrKirai(true, s)}${
          r === "polite" ? "です" : ""
        }□`,
    },
    {
      id: "p-course2-object-book",
      answer: "を",
      hint: "を marque ce que l’on lit : ほんをよみます。",
      build: (s, r) => `${noun("noms-005", s)}□${verb("verbes-003", s, r)}`,
    },
    {
      id: "p-object-milk",
      answer: "を",
      hint: "Le lait est ce que l’on boit : を marque l’objet direct.",
      build: (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-046", s)}□${verb(
          "verbes-002",
          s,
          r
        )}`,
    },
    {
      id: "p-object-meat",
      answer: "を",
      hint: "La viande est ce que l’on achète dans cet exemple.",
      build: (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-038", s)}□${verb(
          "verbes-005",
          s,
          r
        )}`,
    },
    {
      id: "p-object-fish",
      answer: "を",
      hint: "Le poisson est ce que l’on achète : を se place après le nom.",
      build: (s, r) =>
        `${noun("noms-043", s)}は${adjectiveBeforeNoun(
          "adj-013",
          "noms-048",
          s
        )}□${verb("verbes-005", s, r)}`,
    },
    {
      id: "p-course1-student-topic",
      answer: "は",
      hint: "は se place après le thème de la phrase : ici, l’étudiant.",
      build: (s, r) =>
        `${noun("noms-003", s)}□${r === "polite" ? "です" : "だ"}`,
    },
    {
      id: "p-course1-manga-topic",
      answer: "は",
      hint: "は marque ce dont on parle : le manga.",
      build: (s, r) =>
        `${noun("noms-041", s)}□${adjective("adj-017", s)}${
          r === "polite" ? "です" : ""
        }`,
    },
    {
      id: "p-course2-object-beer",
      answer: "を",
      hint: "La bière est ce que l’on boit : を marque l’objet direct.",
      build: (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-076", s)}□${verb(
          "verbes-002",
          s,
          r
        )}`,
    },
    {
      id: "p-course2-object-ramen",
      answer: "を",
      hint: "Le ramen est ce que l’on mange : を marque l’objet direct.",
      build: (s, r) =>
        `${noun("noms-043", s)}は${noun("noms-018", s)}□${verb(
          "verbes-001",
          s,
          r
        )}`,
    },
    {
      id: "p-course2-like-music",
      answer: "が",
      hint: "Avec 好き, ce qu’on aime est marqué par が.",
      build: (s, r) =>
        `${noun("noms-020", s)}□${displaySukiOrKirai(true, s)}${
          r === "polite" ? "です" : ""
        }`,
    },
    {
      id: "p-course2-question-negative-like",
      answer: "か",
      hint: "Une question fermée se termine ici par か.",
      build: (s, r) =>
        `${noun("noms-047", s)}が${adjective("adj-016", s)}じゃない${
          r === "polite" ? "です" : ""
        }□`,
    },
    {
      id: "p-course2-question-drink-cola",
      answer: "か",
      hint: "か se place après le verbe pour former une question : コーラを飲みますか。",
      build: (s, r) => `${noun("noms-077", s)}を${verb("verbes-002", s, r)}□`,
    },
    // Cours 3 — la particule の, les couleurs et les phrases avec を.
    {
      id: "p-course3-no-kakashi",
      answer: "の",
      hint: "の relie le possesseur Kakashi à ce qui lui appartient.",
      build: (s) => `${noun("noms-128", s)}□${noun("noms-087", s)}`,
    },
    {
      id: "p-course3-no-konoha",
      answer: "の",
      hint: "の marque l’appartenance au groupe ou au lieu de Konoha.",
      build: (s) => `${noun("noms-090", s)}□${noun("noms-091", s)}`,
    },
    {
      id: "p-course3-no-magic",
      answer: "の",
      hint: "魔法の力 : « la puissance de la magie ».",
      build: (s) => `${noun("noms-092", s)}□${noun("noms-093", s)}`,
    },
    {
      id: "p-course3-no-hat",
      answer: "の",
      hint: "の relie Luffy à son chapeau : ルフィのぼうし.",
      build: (s) =>
        `${noun("noms-114", s)}□${noun("noms-053", s)}は${adjective(
          "adj-061",
          s
        )}です`,
    },
    {
      id: "p-course3-no-green-car",
      answer: "の",
      hint: "みどりのくるま : une voiture verte ; la couleur-nom prend の.",
      build: (s) =>
        `${noun("noms-106", s)}□${noun("noms-015", s)}は${adjective(
          "adj-038",
          s
        )}です`,
    },
    {
      id: "p-course3-no-pink-shoes",
      answer: "の",
      hint: "ピンクのくつ : des chaussures roses.",
      build: (s) => `${noun("noms-108", s)}□${noun("noms-102", s)}です`,
    },
    {
      id: "p-course3-no-phone",
      answer: "の",
      hint: "ピンクのけいたい : le téléphone rose.",
      build: (s) =>
        `${noun("noms-108", s)}□${noun("noms-131", s)}は${adjective(
          "adj-032",
          s
        )}です`,
    },
    {
      id: "p-course3-no-happy-fish",
      answer: "の",
      hint: "の indique que le poisson est celui de Happy.",
      build: (s) => `${noun("noms-104", s)}□${noun("noms-048", s)}です`,
    },
    {
      id: "p-course3-no-strawhat-crew",
      answer: "の",
      hint: "麦わらの一味 : l’équipage du Chapeau de paille.",
      build: (s) => `${noun("noms-112", s)}□${noun("noms-113", s)}`,
    },
    {
      id: "p-course3-no-usopp-town",
      answer: "の",
      hint: "Usoppu no machi : la ville d’Usopp.",
      build: (s) => `${noun("noms-147", s)}□${noun("noms-012", s)}`,
    },
    {
      id: "p-course3-no-nested-town",
      answer: "の",
      hint: "La particule の peut s’enchaîner entre plusieurs noms.",
      build: (s) =>
        `${noun("noms-147", s)}の${noun("noms-012", s)}□${noun("noms-016", s)}`,
    },
    {
      id: "p-course3-wo-hair",
      answer: "を",
      hint: "髪を切る : les cheveux sont l’objet direct de l’action de couper.",
      build: (s) =>
        `${noun("noms-116", s)}は${adjectiveBeforeNoun(
          "adj-070",
          "noms-080",
          s
        )}□${verb("verbes-011", s, "casual")}`,
    },
    {
      id: "p-course3-wo-cake",
      answer: "を",
      hint: "Le gâteau est l’objet que Sakura mange ; place を après le nom.",
      build: (s) =>
        `${noun("noms-116", s)}は${adjectiveBeforeNoun(
          "adj-026",
          "noms-081",
          s
        )}□${verb("verbes-001", s, "casual")}`,
    },
    {
      id: "p-course3-topic-luffy",
      answer: "は",
      hint: "は indique le thème de la phrase : Luffy.",
      build: (s) =>
        `${noun("noms-114", s)}□${noun("noms-038", s)}を${verb(
          "verbes-005",
          s,
          "casual"
        )}`,
    },
    {
      id: "p-course3-wo-hotel",
      answer: "を",
      hint: "を marque l’objet de l’action よやくする : l’hôtel réservé.",
      build: (s) =>
        `${noun("noms-115", s)}は${noun("noms-084", s)}□${verb(
          "verbes-013",
          s,
          "casual"
        )}`,
    },
    {
      id: "p-course3-no-luffy-father",
      answer: "の",
      hint: "の relie Luffy à son père : ルフィのお父さん.",
      build: (s) => `${noun("noms-114", s)}□${noun("noms-103", s)}です`,
    },
    {
      id: "p-course3-wo-orange-vegetable",
      answer: "を",
      hint: "を se place après le légume que le pirate mange.",
      build: (s) =>
        `${adjectiveBeforeNoun("adj-061", "noms-074", s)}は${noun(
          "noms-107",
          s
        )}の${noun("noms-047", s)}□${verb("verbes-001", s, "casual")}`,
    },
    {
      id: "p-course3-no-hero-school",
      answer: "の",
      hint: "の relie le héros à son école : ヒーローの学校.",
      build: (s) =>
        `${noun("noms-089", s)}□${noun("noms-065", s)}は${noun(
          "noms-097",
          s
        )}です`,
    },
    {
      id: "p-course3-no-legend",
      answer: "の",
      hint: "Dans 伝説のヒーロー, の relie « légende » et « héros ».",
      build: (s) => `${noun("noms-088", s)}□${noun("noms-089", s)}`,
    },
    {
      id: "p-course3-no-dark-magic",
      answer: "の",
      hint: "闇の魔法 : « la magie des ténèbres ».",
      build: (s) =>
        `${noun("noms-100", s)}□${noun("noms-092", s)}は${adjective(
          "adj-072",
          s
        )}です`,
    },
  ];

  const sharedBank = window.JAPONAIS_PHRASE_BANK || [];
  const courseFilter = $("grammar-course-filter");
  const bankSentences = sharedBank.map((item) => ({
    id: item.id,
    french: item.fr,
    conceptCourse: item.course,
    vocabularyCourse: item.course,
    wrongAnswers: item.wrongAnswers || [],
    japanese(script) { return script === "kanji" ? item.kanji : item.kana; },
    romaji: item.romaji,
  }));
  function questionsForSelectedCourses(source) {
    const selected = courseFilter?.value || "all";
    return source.filter((question) => selected === "all" ||
      (String(question.conceptCourse) === selected && String(question.vocabularyCourse) === selected));
  }

  const state = {
    deck: [],
    index: 0,
    results: [],
    resolved: false,
    attempts: 0,
  };
  let autoAdvanceTimer = null;
  let mode = "fr-ja";
  let listenOnly = false; // question en « écoute seule » : la phrase japonaise est lue, jamais affichée avant la réponse
  let listenMode = "off"; // "off" | "only" (toutes les questions) | "hybrid" (mélange texte français / japonais / écoute)
  let displayScript = "kana";
  let questionRegister = "polite";
  let activeOptions = [];
  let selectedChoiceKey = null;
  let activeSentencePool = sentences;
  let distractorUsage = new Map();

  const shuffle = (items) => {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };

  const normalizeChoice = (value) =>
    String(value || "")
      .normalize("NFKC")
      .toLocaleLowerCase("fr")
      .replace(/[\s　。、！？!?.,，．]/g, "")
      .trim();

  const normalizeFrench = (value) =>
    String(value || "")
      .toLocaleLowerCase("fr")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[’']/g, " ")
      .replace(/[^a-z0-9\s-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const frenchTokens = (value) =>
    new Set(
      normalizeFrench(value)
        .split(/\s+/)
        .filter((token) => token.length > 1)
    );

  function sentenceSimilarity(left, right) {
    const leftTokens = frenchTokens(left.french);
    const rightTokens = frenchTokens(right.french);
    let score = 0;
    leftTokens.forEach((token) => {
      if (rightTokens.has(token)) score += token.length > 3 ? 10 : 4;
    });
    // Garde ensemble les phrases qui travaillent une opposition sémantique proche.
    const relation = (text) => {
      const normalized = normalizeFrench(text);
      if (normalized.includes("deteste") || normalized.includes("n aime pas"))
        return "dislike";
      if (normalized.includes("adore") || normalized.includes("aime"))
        return "like";
      if (
        normalized.includes("interessant") ||
        normalized.includes("bizarre") ||
        normalized.includes("calme")
      )
        return "adjective";
      if (normalized.includes("question") || normalized.endsWith(" ?"))
        return "question";
      return "";
    };
    if (
      relation(left.french) &&
      relation(left.french) === relation(right.french)
    )
      score += 8;
    return score;
  }

  function nearestSentences(question) {
    const ranked = activeSentencePool
      .filter(
        (candidate) =>
          candidate.id !== question.id && candidate.french !== question.french
      )
      .map((candidate) => ({
        candidate,
        score:
          sentenceSimilarity(candidate, question) -
          (distractorUsage.get(candidate.id) || 0) * 12 +
          Math.random() * 4,
      }))
      .sort((a, b) => b.score - a.score)
      .map((item) => item.candidate);
    // Les meilleurs distracteurs restent sémantiquement proches, mais le choix
    // varie entre plusieurs candidats pour éviter le même QCM à chaque session.
    const shortlistSize = Math.min(20, ranked.length);
    return [
      ...shuffle(ranked.slice(0, shortlistSize)),
      ...shuffle(ranked.slice(shortlistSize)),
    ];
  }

  function optionKey(label, index) {
    return `${index}:${normalizeChoice(label)}`;
  }

  function buildSentenceOptions(question) {
    if (mode === "ja-fr") {
      const options = [{ label: question.french, correct: true }];
      for (const wrong of (question.wrongAnswers || [])) {
        if (options.length >= 4) break;
        if (!options.some((o) => normalizeChoice(o.label) === normalizeChoice(wrong))) options.push({label: wrong, correct: false});
      }
      for (const candidate of nearestSentences(question)) {
        if (options.length >= 4) break;
        const label = candidate.french;
        if (
          options.some(
            (option) => normalizeChoice(option.label) === normalizeChoice(label)
          )
        )
          continue;
        options.push({ label, correct: false, sourceId: candidate.id });
      }
      return shuffle(options).map((option, index) => ({
        ...option,
        key: optionKey(option.label, index),
      }));
    }

    const options = [
      {
        label: question.japanese(displayScript, questionRegister),
        correct: true,
      },
    ];
    const seen = new Set([normalizeChoice(options[0].label)]);
    for (const candidate of nearestSentences(question)) {
      if (options.length >= 4) break;
      const label = candidate.japanese(displayScript, questionRegister);
      const key = normalizeChoice(label);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      options.push({ label, correct: false, sourceId: candidate.id });
    }
    return shuffle(options).map((option, index) => ({
      ...option,
      key: optionKey(option.label, index),
    }));
  }

  function renderChoices(options) {
    activeOptions = options;
    selectedChoiceKey = null;
    for (const option of options) {
      if (option.correct || !option.sourceId) continue;
      distractorUsage.set(
        option.sourceId,
        (distractorUsage.get(option.sourceId) || 0) + 1
      );
    }
    const container = $("choiceArea");
    container.replaceChildren();
    options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "grammar-choice";
      button.textContent = option.label;
      button.dataset.choiceKey = option.key;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        if (state.resolved) return;
        selectedChoiceKey = option.key;
        for (const choice of container.querySelectorAll("button")) {
          const isSelected = choice.dataset.choiceKey === selectedChoiceKey;
          choice.classList.toggle("is-selected", isSelected);
          choice.classList.remove("is-wrong");
          choice.setAttribute("aria-pressed", String(isSelected));
        }
        // Comme dans le jeu de vocabulaire, une réponse unique est
        // vérifiée immédiatement au clic, sans bouton de validation.
        validateChoice();
      });
      container.appendChild(button);
    });
  }

  function renderSentenceChoices(question) {
    renderChoices(buildSentenceOptions(question));
  }

  function renderParticleChoices(question) {
    const options = shuffle(
      ["は", "が", "を", "か", "の"].map((label) => ({
        label,
        correct: label === question.answer,
      }))
    ).map((option, index) => ({
      ...option,
      key: optionKey(option.label, index),
    }));
    renderChoices(options);
  }

  function currentRegister() {
    // Les formes polies et familières alternent automatiquement pendant la session.
    return Math.random() < 0.5 ? "polite" : "casual";
  }

  function startSession(replayItems, forcedMode) {
    window.JAPONAIS_GAME_TIMER?.start();
    if (!replayItems) {
      mode =
        forcedMode ||
        document.querySelector('input[name="exerciseMode"]:checked').value;
      displayScript = document.querySelector(
        'input[name="writingMode"]:checked'
      ).value;
      // L'écoute seule porte sur la phrase japonaise à traduire : elle impose japonais → français.
      listenMode = mode !== "particles" && window.JAPONAIS_AUDIO?.available() ? $("listenMode")?.value || "off" : "off";
      if (listenMode !== "off") mode = "ja-fr"; // l'écoute porte sur la phrase japonaise à traduire
      listenOnly = listenMode === "only";
    }
    let source;
    if (replayItems) {
      source = replayItems;
    } else if (mode === "particles") {
      source = particles;
    } else {
      activeSentencePool = questionsForSelectedCourses(bankSentences);
      source = activeSentencePool;
    }
    const messageElement = $(
      mode === "particles" ? "particleSetupMessage" : "setupMessage"
    );
    if (!source.length) {
      if (messageElement)
        messageElement.textContent =
          "Aucune phrase de la banque ne correspond à ce cours pour les notions et le vocabulaire. Essaie un autre cours ou « Tous les cours ».";
      return;
    }
    if (!replayItems && mode !== "particles") {
      const checkedModes = listenMode === "hybrid" ? ["ja-fr", "fr-ja"] : [mode];
      const hasFourDistinctChoices = ["polite", "casual"].every((register) =>
        checkedModes.every((checkedMode) => {
          const labels = source.map((question) =>
            checkedMode === "ja-fr"
              ? normalizeChoice(question.french)
              : normalizeChoice(question.japanese(displayScript, register))
          );
          return new Set(labels).size >= 4;
        })
      );
      if (!hasFourDistinctChoices) {
        if (messageElement)
          messageElement.textContent =
            "Cette sélection ne contient pas assez de phrases avec quatre réponses différentes. Choisis « Tous les cours » ou un autre cours.";
        return;
      }
    }
    if (messageElement) messageElement.textContent = "";
    const shuffled = shuffle(source);
    const desired = $("questionCount").value;
    const count = replayItems
      ? replayItems.length
      : desired === "all"
      ? shuffled.length
      : Math.min(Number(desired), shuffled.length);
    state.deck = shuffled.slice(0, count);
    state.index = 0;
    state.results = [];
    state.progressRecorded = false;
    state.resolved = false;
    state.attempts = 0;
    activeOptions = [];
    selectedChoiceKey = null;
    distractorUsage = new Map();
    $("results").hidden = true;
    $("setup").hidden = true;
    const particleSetup = $("particleSetup");
    if (particleSetup) particleSetup.hidden = true;
    const progressPanel = $("progressPanel");
    if (progressPanel) progressPanel.hidden = true;
    $("game").hidden = false;
    $("setupMessage").textContent = "";
    showCurrent();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showAnswerModeForPrompt(question) {
    $("choiceArea").hidden = false;
    $("promptText").classList.toggle("is-listen", mode === "ja-fr" && listenOnly);
    // Each QCM choice is evaluated immediately when selected.
    $("choiceValidateButton").hidden = true;
    $("choiceValidateButton").disabled = false;

    if (mode === "fr-ja") {
      $("promptText").textContent = question.french;
      window.JAPONAIS_AUDIO?.unbind($("promptText")); $("promptText").removeAttribute("lang");
      $("promptHelp").textContent =
        "Choisis la phrase japonaise correcte parmi les quatre propositions. Les formes polies et familières alternent automatiquement.";
      renderSentenceChoices(question);
    } else if (mode === "ja-fr") {
      const audio = window.JAPONAIS_AUDIO;
      if (listenOnly) {
        // Texte masqué : seul le bouton 🔊 donne la phrase (lue une première fois automatiquement).
        const heard = question.japanese("kana", questionRegister);
        $("promptText").textContent = "🎧 Écoute la phrase";
        audio?.bind($("promptText"), heard, { label: "Réécouter la phrase", lang: false });
        audio?.speak(heard);
        $("promptHelp").textContent =
          "Appuie sur 🔊 pour réécouter, puis choisis la traduction française qui correspond.";
      } else {
        $("promptText").textContent = question.japanese(
          displayScript,
          questionRegister
        );
        audio?.bind($("promptText"), question.japanese("kana", questionRegister));
        $("promptHelp").textContent =
          "Choisis la traduction française qui correspond à cette phrase.";
      }
      renderSentenceChoices(question);
    } else {
      $("promptText").textContent = question
        .build(displayScript, questionRegister)
        .replace("□", "＿＿");
      $("promptHelp").textContent =
        "Choisis la bonne particule parmi は, が, を, か et の.";
      renderParticleChoices(question);
    }
  }

  function showCurrent() {
    clearTimeout(autoAdvanceTimer);
    const question = state.deck[state.index];
    if (!question) return showResults();
    state.resolved = false;
    state.attempts = 0;
    selectedChoiceKey = null;
    questionRegister = currentRegister();
    if (listenMode === "hybrid") {
      // Mode hybride : chaque question tire au hasard entre français → japonais, japonais → français et écoute seule.
      const kind = ["fr-ja", "ja-fr", "listen"][Math.floor(Math.random() * 3)];
      mode = kind === "fr-ja" ? "fr-ja" : "ja-fr";
      listenOnly = kind === "listen";
    }
    $("progressText").textContent = `Question ${state.index + 1} / ${
      state.deck.length
    }`;
    $("scoreText").textContent = `${
      state.results.filter(
        (result) => result.correct && result.wrongAttempts === 0
      ).length
    } réussite(s) au premier essai`;
    $("progressBar").style.width = `${
      (state.index / state.deck.length) * 100
    }%`;
    $("questionType").textContent =
      mode === "particles"
        ? "Jeu des particules · は・が・を・か・の"
        : mode === "ja-fr"
        ? listenOnly
          ? "Écoute seule → français"
          : "Japonais → français"
        : "Français → japonais";
    $("feedback").textContent = "";
    window.JAPONAIS_AUDIO?.unbind($("feedback"));
    $("feedback").className = "message";
    $("nextButton").hidden = true;
    $("skipButton").hidden = false;
    // Each QCM choice is evaluated immediately when selected.
    $("choiceValidateButton").hidden = true;
    $("choiceValidateButton").disabled = false;
    showAnswerModeForPrompt(question);
  }

  function settleQuestion(correct, userAnswer, message) {
    if (state.resolved) return;
    state.resolved = true;
    const question = state.deck[state.index];
    state.results.push({
      question,
      index: state.index,
      correct,
      wrongAttempts: state.attempts,
      userAnswer: userAnswer || "(passé)",
      mode,
      register: questionRegister,
      script: displayScript,
    });
    $("feedback").textContent = message;
    if (mode === "fr-ja") window.JAPONAIS_AUDIO?.bind($("feedback"), question.japanese("kana", questionRegister), { label: "Écouter la phrase", lang: false });
    if (listenOnly) {
      // Après la réponse, on révèle la phrase entendue.
      $("promptText").classList.remove("is-listen"); // la phrase est révélée : bouton de taille normale
      $("promptText").textContent = question.japanese(displayScript, questionRegister);
      window.JAPONAIS_AUDIO?.bind($("promptText"), question.japanese("kana", questionRegister));
    }
    $("feedback").className = `message ${correct ? "good" : "bad"}`;
    $("nextButton").hidden = false;
    $("skipButton").hidden = true;
    if (correct) {
      clearTimeout(autoAdvanceTimer);
      autoAdvanceTimer = setTimeout(() => {
        if (state.resolved && state.results[state.results.length - 1]?.correct)
          nextQuestion();
      }, 4000);
    }
    $("choiceValidateButton").hidden = true;
    for (const button of $("choiceArea").querySelectorAll("button")) {
      button.disabled = true;
      const option = activeOptions.find(
        (item) => item.key === button.dataset.choiceKey
      );

      if (option?.correct) {
        button.classList.remove("is-selected");
        button.classList.add("is-correct");
      } else if (option?.key === selectedChoiceKey && !correct) {
        button.classList.add("is-wrong");
        button.classList.remove("is-selected");
      }
    }
  }

  function validateChoice() {
    if (state.resolved) return;
    if (!selectedChoiceKey) {
      $("feedback").textContent =
        "Sélectionne une proposition avant de valider.";
      $("feedback").className = "message bad";
      return;
    }
    const selected = activeOptions.find(
      (option) => option.key === selectedChoiceKey
    );
    if (!selected) return;
    if (selected.correct) {
      const message =
        mode === "particles"
          ? `Bonne réponse ! ${state.deck[state.index].hint}`
          : "Bonne réponse !";
      settleQuestion(true, selected.label, message);
      return;
    }
    state.attempts += 1;
    const button = [...$("choiceArea").querySelectorAll("button")].find(
      (item) => item.dataset.choiceKey === selectedChoiceKey
    );
    if (button) {
      button.classList.add("is-wrong");
      button.classList.remove("is-selected");
    }
    $("feedback").textContent =
      mode === "particles"
        ? `Pas tout à fait. Indice : ${
            state.deck[state.index].hint
          } Tu peux choisir une autre réponse.`
        : "Pas tout à fait. Essaie une autre proposition : chaque choix est vérifié automatiquement.";
    $("feedback").className = "message bad";
  }

  function skipQuestion() {
    if (state.resolved) return;
    const question = state.deck[state.index];
    let message;
    if (mode === "particles") {
      message = `La bonne réponse est ${question.answer}. ${question.hint}`;
    } else if (mode === "ja-fr") {
      message = `La traduction attendue est : ${question.french}`;
    } else {
      message = `Une réponse possible : ${question.japanese(
        displayScript,
        questionRegister
      )}`;
    }
    settleQuestion(false, "(passé)", message);
  }

  function nextQuestion() {
    clearTimeout(autoAdvanceTimer);
    state.index += 1;
    if (state.index >= state.deck.length) showResults();
    else showCurrent();
  }

  function showResults() {
    if (!state.progressRecorded) {
      window.JAPONAIS_PROGRESS?.recordSession({
        game: "grammaire",
        mode,
        courseIds: courseFilter?.value === "all" ? [] : [Number(courseFilter.value)],
        results: state.results.map((result) => ({
          question: result.question,
          label: result.question.french || result.question.id,
          correct: result.correct,
          firstTryCorrect: result.correct && result.wrongAttempts === 0,
          attempts: result.wrongAttempts + (result.correct ? 1 : 0),
          wrongAttempts: result.wrongAttempts,
          skipped: result.userAnswer === "(passé)",
        })),
      });
      window.JAPONAIS_PROGRESS?.renderSummary(
        "progressSummary",
        "progressHistory",
        "grammaire",
        "clearProgressButton"
      );
      state.progressRecorded = true;
    }
    $("game").hidden = true;
    const progressPanel = $("progressPanel");
    if (progressPanel) progressPanel.hidden = false;
    $("results").hidden = false;
    $("progressBar").style.width = "100%";
    const correctCount = state.results.filter(
      (result) => result.correct && result.wrongAttempts === 0
    ).length;
    const elapsed = window.JAPONAIS_GAME_TIMER?.stop() || "0 s";
    $(
      "summaryText"
    ).textContent = `${correctCount} réussite(s) au premier essai sur ${state.results.length} questions · Durée : ${elapsed}. Les questions ratées ou passées peuvent être rejouées.`;
    renderResults();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderResults() {
    const sort = $("resultSort").value;
    const rows = [...state.results];
    if (sort === "errors")
      rows.sort(
        (a, b) =>
          Number(a.correct && a.wrongAttempts === 0) -
          Number(b.correct && b.wrongAttempts === 0)
      );
    if (sort === "success")
      rows.sort(
        (a, b) =>
          Number(b.correct && b.wrongAttempts === 0) -
          Number(a.correct && a.wrongAttempts === 0)
      );
    const container = $("resultRows");
    container.replaceChildren();
    rows.forEach((result) => {
      const row = document.createElement("div");
      const needsReview = !result.correct || result.wrongAttempts > 0;
      row.className = `grammar-result-row ${
        needsReview ? "is-missed" : "is-correct"
      }`;
      const title = document.createElement("div");
      title.className = "grammar-result-title";
      const questionTitle = result.question.french || "Compléter une particule";
      title.textContent = `${
        needsReview ? "À revoir" : "Réussi"
      } — ${questionTitle}`;
      const detail = document.createElement("div");
      detail.className = "grammar-result-detail";
      if (result.mode === "particles") {
        const completed = result.question
          .build(result.script, result.register)
          .replace("□", result.question.answer);
        detail.textContent = `${completed} · Ta réponse : ${result.userAnswer} · Bonne particule : ${result.question.answer} · ${result.question.hint}`;
      } else if (result.mode === "fr-ja") {
        detail.textContent = `Ta réponse : ${
          result.userAnswer
        } · Phrase japonaise : ${result.question.japanese(
          result.script,
          result.register
        )}`;
      } else {
        detail.textContent = `Ta réponse : ${result.userAnswer} · Traduction : ${result.question.french}`;
      }
      row.append(title, detail);
      container.appendChild(row);
    });
    $("replayMissedButton").disabled = !state.results.some(
      (result) => !result.correct || result.wrongAttempts > 0
    );
  }

  window.JAPONAIS_PROGRESS?.renderSummary(
    "progressSummary",
    "progressHistory",
    "grammaire",
    "clearProgressButton"
  );
  $("startButton").addEventListener("click", () => startSession());
  // L'option « Écoute seule » n'apparaît que si le navigateur a une voix japonaise.
  const syncListenOption = () => {
    const label = $("listenModeLabel");
    if (label) label.hidden = !window.JAPONAIS_AUDIO?.available();
  };
  syncListenOption();
  window.speechSynthesis?.addEventListener?.("voiceschanged", syncListenOption);
  $("choiceValidateButton").addEventListener("click", validateChoice);
  $("answerForm").addEventListener("submit", (event) => event.preventDefault());
  $("skipButton").addEventListener("click", skipQuestion);
  $("nextButton").addEventListener("click", nextQuestion);
  $("resultSort").addEventListener("change", renderResults);
  $("replayMissedButton").addEventListener("click", () => {
    const missed = state.results
      .filter((result) => !result.correct || result.wrongAttempts > 0)
      .map((result) => result.question);
    if (missed.length) startSession(missed);
  });
  $("replayAllButton").addEventListener("click", () =>
    startSession(state.results.map((result) => result.question))
  );
  $("newSessionButton").addEventListener("click", () => {
    $("results").hidden = true;
    const progressPanel = $("progressPanel");
    if (progressPanel) progressPanel.hidden = false;
    $("setup").hidden = false;
    const particleSetup = $("particleSetup");
    if (particleSetup) particleSetup.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
