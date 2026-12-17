/* Banque commune de phrases pour les jeux de grammaire et de particules. */
(() => {
 "use strict";
 const phrases = [
  {
    "id": "PB1101",
    "fr": "Tanaka est professeur.",
    "romaji": "Tanaka-san wa sensei desu.",
    "kana": "たなかさんはせんせいです。",
    "kanji": "田中さんは先生です。",
    "course": 1,
    "wrongAnswers": [
      "Le professeur est gentil.",
      "Cette personne est un professeur.",
      "Goku est-il japonais ?"
    ]
  },
  {
    "id": "PB1102",
    "fr": "Yuki est étudiante.",
    "romaji": "Yuki-san wa gakusei desu.",
    "kana": "ゆきさんはがくせいです。",
    "kanji": "ゆきさんは学生です。",
    "course": 1,
    "wrongAnswers": [
      "Hachi est un chien.",
      "Le chat est mignon.",
      "Le chien est grand."
    ]
  },
  {
    "id": "PB1103",
    "fr": "Marc est français.",
    "romaji": "Maaku-san wa Furansujin desu.",
    "kana": "マークさんはフランスじんです。",
    "kanji": "マークさんはフランス人です。",
    "course": 1,
    "wrongAnswers": [
      "La gare est calme.",
      "Mika est en forme.",
      "Yuki est étudiante."
    ]
  },
  {
    "id": "PB1104",
    "fr": "Sakura est japonaise.",
    "romaji": "Sakura-san wa Nihonjin desu.",
    "kana": "さくらさんはにほんじんです。",
    "kanji": "さくらさんは日本人です。",
    "course": 1,
    "wrongAnswers": [
      "Le sac bleu est à Sakura.",
      "Le sac de Sakura est pratique.",
      "Doraemon est un chat."
    ]
  },
  {
    "id": "PB1105",
    "fr": "Nezuko est une amie.",
    "romaji": "Nezuko-chan wa tomodachi desu.",
    "kana": "ねずこちゃんはともだちです。",
    "kanji": "ねずこちゃんは友達です。",
    "course": 1,
    "wrongAnswers": [
      "Le train est rapide.",
      "Yuki est étudiante.",
      "Sakura est japonaise."
    ]
  },
  {
    "id": "PB1106",
    "fr": "Doraemon est un chat.",
    "romaji": "Doraemon wa neko desu.",
    "kana": "ドラえもんはねこです。",
    "kanji": "ドラえもんは猫です。",
    "course": 1,
    "wrongAnswers": [
      "Le chat est mignon.",
      "Le chat n’est pas petit.",
      "Le chat est dans la chambre."
    ]
  },
  {
    "id": "PB1107",
    "fr": "Hachi est un chien.",
    "romaji": "Hachi wa inu desu.",
    "kana": "はちはいぬです。",
    "kanji": "ハチは犬です。",
    "course": 1,
    "wrongAnswers": [
      "Le chien est grand.",
      "Yuki est étudiante.",
      "Le chat est mignon."
    ]
  },
  {
    "id": "PB1108",
    "fr": "Cette école est grande.",
    "romaji": "Kono gakkou wa ookii desu.",
    "kana": "このがっこうはおおきいです。",
    "kanji": "この学校は大きいです。",
    "course": 1,
    "wrongAnswers": [
      "Cette école est-elle grande ?",
      "Cette gare est grande.",
      "Cette eau est froide."
    ]
  },
  {
    "id": "PB1109",
    "fr": "Ce livre est intéressant.",
    "romaji": "Kono hon wa omoshiroi desu.",
    "kana": "このほんはおもしろいです。",
    "kanji": "この本は面白いです。",
    "course": 1,
    "wrongAnswers": [
      "Le livre n’est pas ancien.",
      "Le livre est sur le bureau.",
      "Le livre d’Edward est ancien."
    ]
  },
  {
    "id": "PB1110",
    "fr": "Cette eau est froide.",
    "romaji": "Kono mizu wa tsumetai desu.",
    "kana": "このみずはつめたいです。",
    "kanji": "この水は冷たいです。",
    "course": 1,
    "wrongAnswers": [
      "Cette école est grande.",
      "Cette école est-elle grande ?",
      "Cette gare est grande."
    ]
  },
  {
    "id": "PB1111",
    "fr": "Le chat est mignon.",
    "romaji": "Neko wa kawaii desu.",
    "kana": "ねこはかわいいです。",
    "kanji": "猫はかわいいです。",
    "course": 1,
    "wrongAnswers": [
      "Doraemon est un chat.",
      "Le chat n’est pas petit.",
      "Le chat est dans la chambre."
    ]
  },
  {
    "id": "PB1112",
    "fr": "Le chien est grand.",
    "romaji": "Inu wa ookii desu.",
    "kana": "いぬはおおきいです。",
    "kanji": "犬は大きいです。",
    "course": 1,
    "wrongAnswers": [
      "Hachi est un chien.",
      "Yuki est étudiante.",
      "Le chat est mignon."
    ]
  },
  {
    "id": "PB1113",
    "fr": "Le train est rapide.",
    "romaji": "Densha wa hayai desu.",
    "kana": "でんしゃははやいです。",
    "kanji": "電車は速いです。",
    "course": 1,
    "wrongAnswers": [
      "Ce train est rapide.",
      "Nezuko est une amie.",
      "Yuki est étudiante."
    ]
  },
  {
    "id": "PB1114",
    "fr": "La gare est calme.",
    "romaji": "Eki wa shizuka desu.",
    "kana": "えきはしずかです。",
    "kanji": "駅は静かです。",
    "course": 1,
    "wrongAnswers": [
      "Où est la gare ?",
      "Cette gare est grande.",
      "L’hôtel de Gon est calme."
    ]
  },
  {
    "id": "PB1115",
    "fr": "Mika est en forme.",
    "romaji": "Mika-san wa genki desu.",
    "kana": "みかさんはげんきです。",
    "kanji": "みかさんは元気です。",
    "course": 1,
    "wrongAnswers": [
      "Marc est français.",
      "La gare est calme.",
      "Yuki est étudiante."
    ]
  },
  {
    "id": "PB1116",
    "fr": "Le professeur est gentil.",
    "romaji": "Sensei wa shinsetsu desu.",
    "kana": "せんせいはしんせつです。",
    "kanji": "先生は親切です。",
    "course": 1,
    "wrongAnswers": [
      "Tanaka est professeur.",
      "Cette personne est un professeur.",
      "Ce livre est intéressant."
    ]
  },
  {
    "id": "PB1117",
    "fr": "Le livre n’est pas ancien.",
    "romaji": "Hon wa furukunai desu.",
    "kana": "ほんはふるくないです。",
    "kanji": "本は古くないです。",
    "course": 1,
    "wrongAnswers": [
      "Le livre d’Edward est ancien.",
      "Ce livre est intéressant.",
      "Le chat n’est pas petit."
    ]
  },
  {
    "id": "PB1118",
    "fr": "Le chat n’est pas petit.",
    "romaji": "Neko wa chiisakunai desu.",
    "kana": "ねこはちいさくないです。",
    "kanji": "猫は小さくないです。",
    "course": 1,
    "wrongAnswers": [
      "Le livre n’est pas ancien.",
      "Doraemon est un chat.",
      "Le chat est mignon."
    ]
  },
  {
    "id": "PB1119",
    "fr": "Goku est-il japonais ?",
    "romaji": "Gokuu wa Nihonjin desu ka.",
    "kana": "ごくうはにほんじんですか。",
    "kanji": "悟空は日本人ですか。",
    "course": 1,
    "wrongAnswers": [
      "Tanaka est professeur.",
      "Sakura est japonaise.",
      "Doraemon est un chat."
    ]
  },
  {
    "id": "PB1120",
    "fr": "Cette école est-elle grande ?",
    "romaji": "Kono gakkou wa ookii desu ka.",
    "kana": "このがっこうはおおきいですか。",
    "kanji": "この学校は大きいですか。",
    "course": 1,
    "wrongAnswers": [
      "Cette école est grande.",
      "Cette gare est grande.",
      "Cette eau est froide."
    ]
  },
  {
    "id": "PB2201",
    "fr": "Tanaka aime les sushis.",
    "romaji": "Tanaka-san wa sushi ga suki desu.",
    "kana": "たなかさんはすしがすきです。",
    "kanji": "田中さんはすしが好きです。",
    "course": 2,
    "wrongAnswers": [
      "Doraemon aime les dorayaki.",
      "Yuki n’aime pas le lait.",
      "Aimes-tu les gâteaux ?"
    ]
  },
  {
    "id": "PB2202",
    "fr": "Mina adore le chocolat.",
    "romaji": "Mina-san wa chokoreeto ga daisuki desu.",
    "kana": "みなさんはチョコレートがだいすきです。",
    "kanji": "みなさんはチョコレートが大好きです。",
    "course": 2,
    "wrongAnswers": [
      "Goku adore la viande.",
      "Le chocolat est délicieux.",
      "Tanaka aime les sushis."
    ]
  },
  {
    "id": "PB2203",
    "fr": "Doraemon aime les dorayaki.",
    "romaji": "Doraemon wa dorayaki ga suki desu.",
    "kana": "ドラえもんはどらやきがすきです。",
    "kanji": "ドラえもんはどら焼きが好きです。",
    "course": 2,
    "wrongAnswers": [
      "Tanaka aime les sushis.",
      "Sasuke déteste les légumes.",
      "Nezuko n’aime pas le café."
    ]
  },
  {
    "id": "PB2204",
    "fr": "Nezuko n’aime pas le café.",
    "romaji": "Nezuko-chan wa koohii ga suki ja arimasen.",
    "kana": "ねずこちゃんはコーヒーがすきじゃありません。",
    "kanji": "ねずこちゃんはコーヒーが好きじゃありません。",
    "course": 2,
    "wrongAnswers": [
      "Yuki n’aime pas le lait.",
      "Nezuko ne mange pas de viande.",
      "Doraemon aime les dorayaki."
    ]
  },
  {
    "id": "PB2205",
    "fr": "Sasuke déteste les légumes.",
    "romaji": "Sasuke wa yasai ga kirai desu.",
    "kana": "さすけはやさいがきらいです。",
    "kanji": "サスケは野菜が嫌いです。",
    "course": 2,
    "wrongAnswers": [
      "Les légumes ne sont pas mauvais.",
      "Doraemon aime les dorayaki.",
      "Sakura mange des légumes."
    ]
  },
  {
    "id": "PB2206",
    "fr": "Goku adore la viande.",
    "romaji": "Gokuu wa niku ga daisuki desu.",
    "kana": "ごくうはにくがだいすきです。",
    "kanji": "悟空は肉が大好きです。",
    "course": 2,
    "wrongAnswers": [
      "Goku mange de la viande.",
      "Mina adore le chocolat.",
      "Goku est-il japonais ?"
    ]
  },
  {
    "id": "PB2207",
    "fr": "Mika aime le poisson.",
    "romaji": "Mika-san wa sakana ga suki desu.",
    "kana": "みかさんはさかながすきです。",
    "kanji": "みかさんは魚が好きです。",
    "course": 2,
    "wrongAnswers": [
      "Tanaka aime les sushis.",
      "Yuki n’aime pas le lait.",
      "Mika boit du lait."
    ]
  },
  {
    "id": "PB2208",
    "fr": "Yuki n’aime pas le lait.",
    "romaji": "Yuki-san wa gyuunyuu ga suki ja arimasen.",
    "kana": "ゆきさんはぎゅうにゅうがすきじゃありません。",
    "kanji": "ゆきさんは牛乳が好きじゃありません。",
    "course": 2,
    "wrongAnswers": [
      "Nezuko n’aime pas le café.",
      "Tanaka aime les sushis.",
      "Doraemon aime les dorayaki."
    ]
  },
  {
    "id": "PB2209",
    "fr": "Je mange des sushis.",
    "romaji": "Watashi wa sushi o tabemasu.",
    "kana": "わたしはすしをたべます。",
    "kanji": "私は寿司を食べます。",
    "course": 2,
    "wrongAnswers": [
      "Naruto mange des ramens.",
      "Sakura mange des légumes.",
      "Je mange du poisson."
    ]
  },
  {
    "id": "PB2210",
    "fr": "Tanaka boit du café.",
    "romaji": "Tanaka-san wa koohii o nomimasu.",
    "kana": "たなかさんはコーヒーをのみます。",
    "kanji": "田中さんはコーヒーを飲みます。",
    "course": 2,
    "wrongAnswers": [
      "Doraemon boit du thé.",
      "Mika boit du lait.",
      "Tanaka aime les sushis."
    ]
  },
  {
    "id": "PB2211",
    "fr": "Sakura mange des légumes.",
    "romaji": "Sakura-san wa yasai o tabemasu.",
    "kana": "さくらさんはやさいをたべます。",
    "kanji": "さくらさんは野菜を食べます。",
    "course": 2,
    "wrongAnswers": [
      "Naruto mange des ramens.",
      "Je mange des sushis.",
      "Sakura a des médicaments."
    ]
  },
  {
    "id": "PB2212",
    "fr": "Naruto mange des ramens.",
    "romaji": "Naruto wa raamen o tabemasu.",
    "kana": "なるとはラーメンをたべます。",
    "kanji": "ナルトはラーメンを食べます。",
    "course": 2,
    "wrongAnswers": [
      "Naruto a des ramens.",
      "Sakura mange des légumes.",
      "Je mange des sushis."
    ]
  },
  {
    "id": "PB2213",
    "fr": "Mika boit du lait.",
    "romaji": "Mika-san wa gyuunyuu o nomimasu.",
    "kana": "みかさんはぎゅうにゅうをのみます。",
    "kanji": "みかさんは牛乳を飲みます。",
    "course": 2,
    "wrongAnswers": [
      "Tanaka boit du café.",
      "Mika aime le poisson.",
      "Doraemon boit du thé."
    ]
  },
  {
    "id": "PB2214",
    "fr": "Luffy achète du poisson.",
    "romaji": "Rufi wa sakana o kaimasu.",
    "kana": "るふぃはさかなをかいます。",
    "kanji": "ルフィは魚を買います。",
    "course": 2,
    "wrongAnswers": [
      "Luffy achète un livre.",
      "Mika aime le poisson.",
      "J’achète deux pommes."
    ]
  },
  {
    "id": "PB2215",
    "fr": "Goku mange de la viande.",
    "romaji": "Gokuu wa niku o tabemasu.",
    "kana": "ごくうはにくをたべます。",
    "kanji": "悟空は肉を食べます。",
    "course": 2,
    "wrongAnswers": [
      "Goku adore la viande.",
      "Nezuko ne mange pas de viande.",
      "Naruto mange des ramens."
    ]
  },
  {
    "id": "PB2216",
    "fr": "Doraemon boit du thé.",
    "romaji": "Doraemon wa ocha o nomimasu.",
    "kana": "ドラえもんはおちゃをのみます。",
    "kanji": "ドラえもんはお茶を飲みます。",
    "course": 2,
    "wrongAnswers": [
      "Tanaka boit du café.",
      "Mika boit du lait.",
      "Doraemon aime les dorayaki."
    ]
  },
  {
    "id": "PB2217",
    "fr": "Le chocolat est délicieux.",
    "romaji": "Chokoreeto wa oishii desu.",
    "kana": "チョコレートはおいしいです。",
    "kanji": "チョコレートはおいしいです。",
    "course": 2,
    "wrongAnswers": [
      "Le repas de Luffy est délicieux.",
      "Mina adore le chocolat.",
      "Le curry est épicé."
    ]
  },
  {
    "id": "PB2218",
    "fr": "Le curry est épicé.",
    "romaji": "Karee wa karai desu.",
    "kana": "カレーはからいです。",
    "kanji": "カレーは辛いです。",
    "course": 2,
    "wrongAnswers": [
      "Le chocolat est délicieux.",
      "Yuki est étudiante.",
      "Hachi est un chien."
    ]
  },
  {
    "id": "PB2219",
    "fr": "Les légumes ne sont pas mauvais.",
    "romaji": "Yasai wa warukunai desu.",
    "kana": "やさいはわるくないです。",
    "kanji": "野菜は悪くないです。",
    "course": 2,
    "wrongAnswers": [
      "Sasuke déteste les légumes.",
      "Où sont les toilettes ?",
      "Doraemon aime les dorayaki."
    ]
  },
  {
    "id": "PB2220",
    "fr": "Aimes-tu les gâteaux ?",
    "romaji": "Keeki ga suki desu ka.",
    "kana": "ケーキがすきですか。",
    "kanji": "ケーキが好きですか。",
    "course": 2,
    "wrongAnswers": [
      "Tanaka aime les sushis.",
      "Doraemon aime les dorayaki.",
      "Sasuke déteste les légumes."
    ]
  },
  {
    "id": "PB3301",
    "fr": "Le manga de Naruto est intéressant.",
    "romaji": "Naruto no manga wa omoshiroi desu.",
    "kana": "なるとのまんがはおもしろいです。",
    "kanji": "ナルトの漫画は面白いです。",
    "course": 3,
    "wrongAnswers": [
      "Naruto lit le manga de Sakura.",
      "Le restaurant de Naruto est-il célèbre ?",
      "Le manga vert est à Gon."
    ]
  },
  {
    "id": "PB3302",
    "fr": "Le sabre de Sasuke est long.",
    "romaji": "Sasuke no katana wa nagai desu.",
    "kana": "さすけのかたなはながいです。",
    "kanji": "サスケの刀は長いです。",
    "course": 3,
    "wrongAnswers": [
      "Le sabre rouge est à Sasuke.",
      "Sasuke achète le sabre de Kakashi.",
      "Sasuke n’est pas à la maison."
    ]
  },
  {
    "id": "PB3303",
    "fr": "Le sac de Sakura est pratique.",
    "romaji": "Sakura no kaban wa benri desu.",
    "kana": "さくらのかばんはべんりです。",
    "kanji": "サクラのかばんは便利です。",
    "course": 3,
    "wrongAnswers": [
      "Le sac bleu est à Sakura.",
      "La clé est dans le sac.",
      "Sakura est japonaise."
    ]
  },
  {
    "id": "PB3304",
    "fr": "Le livre d’Edward est ancien.",
    "romaji": "Edowaado no hon wa furui desu.",
    "kana": "えどわーどのほんはふるいです。",
    "kanji": "エドワードの本は古いです。",
    "course": 3,
    "wrongAnswers": [
      "Le livre n’est pas ancien.",
      "La magie d’Edward est mystérieuse.",
      "Le vieux livre de Kakashi est lourd."
    ]
  },
  {
    "id": "PB3305",
    "fr": "Le repas de Luffy est délicieux.",
    "romaji": "Rufi no ryouri wa oishii desu.",
    "kana": "るふぃのりょうりはおいしいです。",
    "kanji": "ルフィの料理はおいしいです。",
    "course": 3,
    "wrongAnswers": [
      "Le voyage de Luffy est amusant.",
      "Luffy mange le repas de Sanji.",
      "Le chocolat est délicieux."
    ]
  },
  {
    "id": "PB3306",
    "fr": "L’hôtel de Gon est calme.",
    "romaji": "Gon no hoteru wa shizuka desu.",
    "kana": "ごんのホテルはしずかです。",
    "kanji": "ゴンのホテルは静かです。",
    "course": 3,
    "wrongAnswers": [
      "Le manga vert est à Gon.",
      "La gare est calme.",
      "Le sac bleu est à Sakura."
    ]
  },
  {
    "id": "PB3307",
    "fr": "Le pouvoir de Kakashi est important.",
    "romaji": "Kakashi no chikara wa taisetsu desu.",
    "kana": "かかしのちからはたいせつです。",
    "kanji": "カカシの力は大切です。",
    "course": 3,
    "wrongAnswers": [
      "Le vieux livre de Kakashi est lourd.",
      "Le manga de Naruto est intéressant.",
      "La magie d’Edward est mystérieuse."
    ]
  },
  {
    "id": "PB3308",
    "fr": "La magie d’Edward est mystérieuse.",
    "romaji": "Edowaado no mahou wa fushigi desu.",
    "kana": "えどわーどのまほうはふしぎです。",
    "kanji": "エドワードの魔法は不思議です。",
    "course": 3,
    "wrongAnswers": [
      "Le livre d’Edward est ancien.",
      "Le manga de Naruto est intéressant.",
      "Le repas de Luffy est délicieux."
    ]
  },
  {
    "id": "PB3309",
    "fr": "Naruto lit le manga de Sakura.",
    "romaji": "Naruto wa Sakura no manga o yomu.",
    "kana": "なるとはさくらのまんがをよむ。",
    "kanji": "ナルトはサクラの漫画を読む。",
    "course": 3,
    "wrongAnswers": [
      "Le manga de Naruto est intéressant.",
      "Le sac de Sakura est pratique.",
      "Gon regarde le film de Naruto."
    ]
  },
  {
    "id": "PB3310",
    "fr": "Sasuke achète le sabre de Kakashi.",
    "romaji": "Sasuke wa Kakashi no katana o kau.",
    "kana": "さすけはかかしのかたなをかう。",
    "kanji": "サスケはカカシの刀を買う。",
    "course": 3,
    "wrongAnswers": [
      "Le sabre de Sasuke est long.",
      "Le sabre rouge est à Sasuke.",
      "Sasuke a un sabre."
    ]
  },
  {
    "id": "PB3311",
    "fr": "Gon regarde le film de Naruto.",
    "romaji": "Gon wa Naruto no eiga o miru.",
    "kana": "ごんはなるとのえいがをみる。",
    "kanji": "ゴンはナルトの映画を見る。",
    "course": 3,
    "wrongAnswers": [
      "Doraemon regarde un film.",
      "Naruto lit le manga de Sakura.",
      "Le manga de Naruto est intéressant."
    ]
  },
  {
    "id": "PB3312",
    "fr": "Luffy mange le repas de Sanji.",
    "romaji": "Rufi wa Sanji no ryouri o taberu.",
    "kana": "るふぃはさんじのりょうりをたべる。",
    "kanji": "ルフィはサンジの料理を食べる。",
    "course": 3,
    "wrongAnswers": [
      "Le repas de Luffy est délicieux.",
      "Le voyage de Luffy est amusant.",
      "Nezuko ne mange pas de viande."
    ]
  },
  {
    "id": "PB3313",
    "fr": "Kakashi réserve l’hôtel de Konoha.",
    "romaji": "Kakashi wa Konoha no hoteru o yoyaku suru.",
    "kana": "かかしはこのはのホテルをよやくする。",
    "kanji": "カカシは木ノ葉のホテルを予約する。",
    "course": 3,
    "wrongAnswers": [
      "Sasuke achète le sabre de Kakashi.",
      "Le pouvoir de Kakashi est important.",
      "Le vieux livre de Kakashi est lourd."
    ]
  },
  {
    "id": "PB3314",
    "fr": "Le ninja de Konoha est fort.",
    "romaji": "Konoha no shinobi wa tsuyoi desu.",
    "kana": "このはのしのびはつよいです。",
    "kanji": "木ノ葉の忍びは強いです。",
    "course": 3,
    "wrongAnswers": [
      "Le sabre de Sasuke est long.",
      "Le sabre rouge est à Sasuke.",
      "Le livre d’Edward est ancien."
    ]
  },
  {
    "id": "PB3315",
    "fr": "Le sabre rouge est à Sasuke.",
    "romaji": "Akai katana wa Sasuke no desu.",
    "kana": "あかいかたなはさすけのです。",
    "kanji": "赤い刀はサスケのです。",
    "course": 3,
    "wrongAnswers": [
      "Le sabre de Sasuke est long.",
      "Sasuke achète le sabre de Kakashi.",
      "Sasuke n’est pas à la maison."
    ]
  },
  {
    "id": "PB3316",
    "fr": "Le sac bleu est à Sakura.",
    "romaji": "Aoi kaban wa Sakura no desu.",
    "kana": "あおいかばんはさくらのです。",
    "kanji": "青いかばんはサクラのです。",
    "course": 3,
    "wrongAnswers": [
      "Le sac de Sakura est pratique.",
      "La clé est dans le sac.",
      "Sakura est japonaise."
    ]
  },
  {
    "id": "PB3317",
    "fr": "Le manga vert est à Gon.",
    "romaji": "Midori no manga wa Gon no desu.",
    "kana": "みどりのまんがはごんのです。",
    "kanji": "緑の漫画はゴンのです。",
    "course": 3,
    "wrongAnswers": [
      "L’hôtel de Gon est calme.",
      "Le manga de Naruto est intéressant.",
      "Le sac bleu est à Sakura."
    ]
  },
  {
    "id": "PB3318",
    "fr": "Le vieux livre de Kakashi est lourd.",
    "romaji": "Kakashi no furui hon wa omoi desu.",
    "kana": "かかしのふるいほんはおもいです。",
    "kanji": "カカシの古い本は重いです。",
    "course": 3,
    "wrongAnswers": [
      "Le pouvoir de Kakashi est important.",
      "Le livre d’Edward est ancien.",
      "Le livre est sur le bureau."
    ]
  },
  {
    "id": "PB3319",
    "fr": "Le voyage de Luffy est amusant.",
    "romaji": "Rufi no ryokou wa tanoshii desu.",
    "kana": "るふぃのりょこうはたのしいです。",
    "kanji": "ルフィの旅行は楽しいです。",
    "course": 3,
    "wrongAnswers": [
      "Le repas de Luffy est délicieux.",
      "Le sac de Sakura est pratique.",
      "Luffy mange le repas de Sanji."
    ]
  },
  {
    "id": "PB3320",
    "fr": "Le restaurant de Naruto est-il célèbre ?",
    "romaji": "Naruto no resutoran wa yuumei desu ka.",
    "kana": "なるとのレストランはゆうめいですか。",
    "kanji": "ナルトのレストランは有名ですか。",
    "course": 3,
    "wrongAnswers": [
      "Le manga de Naruto est intéressant.",
      "Le restaurant est là-bas.",
      "Naruto est à l’école."
    ]
  },
  {
    "id": "PB401",
    "fr": "Sakura boit de l'eau.",
    "romaji": "Sakura wa mizu o nomimasu.",
    "kana": "さくらはみずをのみます。",
    "kanji": "サクラは水を飲みます。",
    "course": 4,
    "wrongAnswers": [
      "Sakura boit du thé.",
      "Sakura ne boit pas d'eau.",
      "Naruto boit de l'eau."
    ]
  },
  {
    "id": "PB402",
    "fr": "Killua boit de l’eau.",
    "romaji": "Kirua wa mizu o nomimasu.",
    "kana": "キルアはみずをのみます。",
    "kanji": "キルアは水を飲みます。",
    "course": 4,
    "wrongAnswers": [
      "Konan ne boit pas d’alcool.",
      "Cette eau est froide.",
      "Doraemon boit du thé."
    ]
  },
  {
    "id": "PB403",
    "fr": "Konan ne boit pas d’alcool.",
    "romaji": "Konan wa osake o nomimasen.",
    "kana": "コナンはおさけをのみません。",
    "kanji": "コナンはお酒を飲みません。",
    "course": 4,
    "wrongAnswers": [
      "Nezuko ne mange pas de viande.",
      "Killua boit de l’eau.",
      "Le livre n’est pas ancien."
    ]
  },
  {
    "id": "PB404",
    "fr": "Sakura écrit une lettre.",
    "romaji": "Sakura wa tegami o kakimasu.",
    "kana": "さくらはてがみをかきます。",
    "kanji": "サクラは手紙を書きます。",
    "course": 4,
    "wrongAnswers": [
      "Sakura mange des légumes.",
      "Le sac bleu est à Sakura.",
      "Sakura a des médicaments."
    ]
  },
  {
    "id": "PB405",
    "fr": "Kakashi écoute de la musique.",
    "romaji": "Kakashi wa ongaku o kikimasu.",
    "kana": "カカシはおんがくをききます。",
    "kanji": "カカシは音楽を聞きます。",
    "course": 4,
    "wrongAnswers": [
      "Sasuke achète le sabre de Kakashi.",
      "Kakashi réserve l’hôtel de Konoha.",
      "Le pouvoir de Kakashi est important."
    ]
  },
  {
    "id": "PB406",
    "fr": "Luffy achète un livre.",
    "romaji": "Rufi wa hon o kaimasu.",
    "kana": "ルフィはほんをかいます。",
    "kanji": "ルフィは本を買います。",
    "course": 4,
    "wrongAnswers": [
      "Luffy achète du poisson.",
      "J’achète deux pommes.",
      "Ce livre est intéressant."
    ]
  },
  {
    "id": "PB407",
    "fr": "Je lis un manga.",
    "romaji": "Watashi wa manga o yomimasu.",
    "kana": "わたしはまんがをよみます。",
    "kanji": "私は漫画を読みます。",
    "course": 4,
    "wrongAnswers": [
      "Le manga vert est à Gon.",
      "Naruto lit le manga de Sakura.",
      "Le manga de Naruto est intéressant."
    ]
  },
  {
    "id": "PB408",
    "fr": "Tanaka parle japonais.",
    "romaji": "Tanaka-san wa nihongo o hanashimasu.",
    "kana": "たなかさんはにほんごをはなします。",
    "kanji": "田中さんは日本語を話します。",
    "course": 4,
    "wrongAnswers": [
      "Le professeur enseigne le japonais.",
      "Tanaka est professeur.",
      "Goku est-il japonais ?"
    ]
  },
  {
    "id": "PB409",
    "fr": "Yuki nage.",
    "romaji": "Yuki-san wa oyogimasu.",
    "kana": "ゆきさんはおよぎます。",
    "kanji": "ゆきさんは泳ぎます。",
    "course": 4,
    "wrongAnswers": [
      "Yuki est étudiante.",
      "Yuki n’aime pas le lait.",
      "Gon marche."
    ]
  },
  {
    "id": "PB410",
    "fr": "Gon marche.",
    "romaji": "Gon wa arukimasu.",
    "kana": "ゴンはあるきます。",
    "kanji": "ゴンは歩きます。",
    "course": 4,
    "wrongAnswers": [
      "Le manga vert est à Gon.",
      "L’hôtel de Gon est calme.",
      "Gon regarde le film de Naruto."
    ]
  },
  {
    "id": "PB411",
    "fr": "Nezuko ne mange pas de viande.",
    "romaji": "Nezuko-chan wa niku o tabemasen.",
    "kana": "ねずこちゃんはにくをたべません。",
    "kanji": "ねずこちゃんは肉を食べません。",
    "course": 4,
    "wrongAnswers": [
      "Nezuko n’aime pas le café.",
      "Goku mange de la viande.",
      "Konan ne boit pas d’alcool."
    ]
  },
  {
    "id": "PB412",
    "fr": "Doraemon regarde un film.",
    "romaji": "Doraemon wa eiga o mimasu.",
    "kana": "ドラえもんはえいがをみます。",
    "kanji": "ドラえもんは映画を見ます。",
    "course": 4,
    "wrongAnswers": [
      "Gon regarde le film de Naruto.",
      "Doraemon aime les dorayaki.",
      "Doraemon est un chat."
    ]
  },
  {
    "id": "PB413",
    "fr": "Je bois du thé.",
    "romaji": "Watashi wa ocha o nomimasu.",
    "kana": "わたしはおちゃをのみます。",
    "kanji": "私はお茶を飲みます。",
    "course": 4,
    "wrongAnswers": [
      "Doraemon boit du thé.",
      "Je lis un manga.",
      "Gon marche."
    ]
  },
  {
    "id": "PB414",
    "fr": "Sasuke va à l’école.",
    "romaji": "Sasuke wa gakkou e ikimasu.",
    "kana": "さすけはがっこうへいきます。",
    "kanji": "サスケは学校へ行きます。",
    "course": 4,
    "wrongAnswers": [
      "Naruto est à l’école.",
      "Sasuke a un sabre.",
      "Cette école est grande."
    ]
  },
  {
    "id": "PB415",
    "fr": "Mika rentre à la maison.",
    "romaji": "Mika-san wa uchi e kaerimasu.",
    "kana": "みかさんはうちへかえります。",
    "kanji": "みかさんは家へ帰ります。",
    "course": 4,
    "wrongAnswers": [
      "Mika aime le poisson.",
      "Sasuke n’est pas à la maison.",
      "Mika est en forme."
    ]
  },
  {
    "id": "PB416",
    "fr": "Le professeur enseigne le japonais.",
    "romaji": "Sensei wa nihongo o oshiemasu.",
    "kana": "せんせいはにほんごをおしえます。",
    "kanji": "先生は日本語を教えます。",
    "course": 4,
    "wrongAnswers": [
      "Tanaka parle japonais.",
      "Cette personne est un professeur.",
      "Le professeur est gentil."
    ]
  },
  {
    "id": "PB417",
    "fr": "Je me lève à sept heures.",
    "romaji": "Watashi wa shichi-ji ni okimasu.",
    "kana": "わたしはしちじにおきます。",
    "kanji": "私は七時に起きます。",
    "course": 4,
    "wrongAnswers": [
      "Il est sept heures.",
      "Il est sept heures et trente minutes.",
      "Le cours commence à neuf heures."
    ]
  },
  {
    "id": "PB418",
    "fr": "Le cours commence à neuf heures.",
    "romaji": "Jugyou wa ku-ji ni hajimarimasu.",
    "kana": "じゅぎょうはくじにはじまります。",
    "kanji": "授業は九時に始まります。",
    "course": 4,
    "wrongAnswers": [
      "Je me lève à sept heures.",
      "Il est sept heures et trente minutes.",
      "Il est sept heures."
    ]
  },
  {
    "id": "PB419",
    "fr": "Il y a trois livres.",
    "romaji": "Hon ga san-satsu arimasu.",
    "kana": "ほんがさんさつあります。",
    "kanji": "本が三冊あります。",
    "course": 4,
    "wrongAnswers": [
      "Sasuke va à l’école.",
      "Killua boit de l’eau.",
      "J’achète deux pommes."
    ]
  },
  {
    "id": "PB420",
    "fr": "J’achète deux pommes.",
    "romaji": "Ringo o futatsu kaimasu.",
    "kana": "りんごをふたつかいます。",
    "kanji": "りんごを二つ買います。",
    "course": 4,
    "wrongAnswers": [
      "Luffy achète un livre.",
      "Luffy achète du poisson.",
      "Sasuke achète le sabre de Kakashi."
    ]
  },
  {
    "id": "PB501",
    "fr": "Où est la gare ?",
    "romaji": "Eki wa doko desu ka.",
    "kana": "えきはどこですか。",
    "kanji": "駅はどこですか。",
    "course": 5,
    "wrongAnswers": [
      "Cette gare est grande.",
      "La gare est calme.",
      "Le bus est là-bas."
    ]
  },
  {
    "id": "PB502",
    "fr": "Où sont les toilettes ?",
    "romaji": "Toire wa doko desu ka.",
    "kana": "トイレはどこですか。",
    "kanji": "トイレはどこですか。",
    "course": 5,
    "wrongAnswers": [
      "Les légumes ne sont pas mauvais.",
      "Tanaka aime les sushis.",
      "Aimes-tu les gâteaux ?"
    ]
  },
  {
    "id": "PB503",
    "fr": "Où est le konbini ?",
    "romaji": "Konbini wa doko desu ka.",
    "kana": "コンビニはどこですか。",
    "kanji": "コンビニはどこですか。",
    "course": 5,
    "wrongAnswers": [
      "Quel livre est-ce ?",
      "Lequel est ton sac ?",
      "Ceci est mon billet."
    ]
  },
  {
    "id": "PB504",
    "fr": "Où se trouve l’hôtel ?",
    "romaji": "Hoteru wa doko ni arimasu ka.",
    "kana": "ホテルはどこにありますか。",
    "kanji": "ホテルはどこにありますか。",
    "course": 5,
    "wrongAnswers": [
      "L’hôtel de Gon est calme.",
      "Kakashi réserve l’hôtel de Konoha.",
      "Cette gare est grande."
    ]
  },
  {
    "id": "PB505",
    "fr": "Quel livre est-ce ?",
    "romaji": "Kore wa nan no hon desu ka.",
    "kana": "これはなんのほんですか。",
    "kanji": "これは何の本ですか。",
    "course": 5,
    "wrongAnswers": [
      "Ce livre est intéressant.",
      "Quel magasin est le tien ?",
      "De qui est ce livre ?"
    ]
  },
  {
    "id": "PB506",
    "fr": "Quel magasin est le tien ?",
    "romaji": "Anata no mise wa dono mise desu ka.",
    "kana": "あなたのみせはどのみせですか。",
    "kanji": "あなたの店はどの店ですか。",
    "course": 5,
    "wrongAnswers": [
      "Quel livre est-ce ?",
      "Le ballon est dans le magasin.",
      "Ce livre est intéressant."
    ]
  },
  {
    "id": "PB507",
    "fr": "Ce magasin est grand.",
    "romaji": "Kono mise wa ookii desu.",
    "kana": "このみせはおおきいです。",
    "kanji": "この店は大きいです。",
    "course": 5,
    "wrongAnswers": [
      "Ce magasin est petit.",
      "Ce magasin n'est pas grand.",
      "Ce train est grand."
    ]
  },
  {
    "id": "PB508",
    "fr": "Cette personne est un professeur.",
    "romaji": "Sono hito wa sensei desu.",
    "kana": "そのひとはせんせいです。",
    "kanji": "その人は先生です。",
    "course": 5,
    "wrongAnswers": [
      "Cette gare est grande.",
      "Cette école est-elle grande ?",
      "Le professeur est gentil."
    ]
  },
  {
    "id": "PB509",
    "fr": "Cette gare est grande.",
    "romaji": "Ano eki wa ookii desu.",
    "kana": "あのえきはおおきいです。",
    "kanji": "あの駅は大きいです。",
    "course": 5,
    "wrongAnswers": [
      "Cette école est grande.",
      "Cette école est-elle grande ?",
      "Où est la gare ?"
    ]
  },
  {
    "id": "PB510",
    "fr": "Lequel est ton sac ?",
    "romaji": "Anata no kaban wa dore desu ka.",
    "kana": "あなたのかばんはどれですか。",
    "kanji": "あなたのかばんはどれですか。",
    "course": 5,
    "wrongAnswers": [
      "La clé est dans le sac.",
      "Le sac bleu est à Sakura.",
      "Le sac de Sakura est pratique."
    ]
  },
  {
    "id": "PB511",
    "fr": "Ceci est mon billet.",
    "romaji": "Kore wa watashi no kippu desu.",
    "kana": "これはわたしのきっぷです。",
    "kanji": "これは私の切符です。",
    "course": 5,
    "wrongAnswers": [
      "Lequel est ton sac ?",
      "Ce train est rapide.",
      "Où est le konbini ?"
    ]
  },
  {
    "id": "PB512",
    "fr": "Ce train est rapide.",
    "romaji": "Kono densha wa hayai desu.",
    "kana": "このでんしゃははやいです。",
    "kanji": "この電車は速いです。",
    "course": 5,
    "wrongAnswers": [
      "Le train est rapide.",
      "Lequel est ton sac ?",
      "Ceci est mon billet."
    ]
  },
  {
    "id": "PB513",
    "fr": "Combien coûte ce vêtement ?",
    "romaji": "Kono fuku wa ikura desu ka.",
    "kana": "このふくはいくらですか。",
    "kanji": "この服はいくらですか。",
    "course": 5,
    "wrongAnswers": [
      "En métro, combien de temps ?",
      "Combien de chaussures ?",
      "Combien de temps cela prend-il ?"
    ]
  },
  {
    "id": "PB514",
    "fr": "Combien de chaussures ?",
    "romaji": "Kutsu wa ikutsu desu ka.",
    "kana": "くつはいくつですか。",
    "kanji": "靴はいくつですか。",
    "course": 5,
    "wrongAnswers": [
      "Combien coûte ce vêtement ?",
      "En métro, combien de temps ?",
      "Combien de temps cela prend-il ?"
    ]
  },
  {
    "id": "PB515",
    "fr": "Combien de temps cela prend-il ?",
    "romaji": "Dore gurai kakarimasu ka.",
    "kana": "どれぐらいかかりますか。",
    "kanji": "どれぐらいかかりますか。",
    "course": 5,
    "wrongAnswers": [
      "En métro, combien de temps ?",
      "Combien coûte ce vêtement ?",
      "Combien de chaussures ?"
    ]
  },
  {
    "id": "PB516",
    "fr": "C’est à environ cinq minutes à pied.",
    "romaji": "Aruite gofun gurai desu.",
    "kana": "あるいてごふんぐらいです。",
    "kanji": "歩いて五分ぐらいです。",
    "course": 5,
    "wrongAnswers": [
      "Il est sept heures et trente minutes.",
      "Cette personne est un professeur.",
      "Quel magasin est le tien ?"
    ]
  },
  {
    "id": "PB517",
    "fr": "En métro, combien de temps ?",
    "romaji": "Chikatetsu de dore gurai desu ka.",
    "kana": "ちかてつでどれぐらいですか。",
    "kanji": "地下鉄でどれぐらいですか。",
    "course": 5,
    "wrongAnswers": [
      "Combien de temps cela prend-il ?",
      "Combien coûte ce vêtement ?",
      "Combien de chaussures ?"
    ]
  },
  {
    "id": "PB518",
    "fr": "Le restaurant est là-bas.",
    "romaji": "Resutoran wa asoko desu.",
    "kana": "レストランはあそこです。",
    "kanji": "レストランはあそこです。",
    "course": 5,
    "wrongAnswers": [
      "Le bus est là-bas.",
      "Le restaurant de Naruto est-il célèbre ?",
      "Ce livre est intéressant."
    ]
  },
  {
    "id": "PB519",
    "fr": "La pharmacie est ici.",
    "romaji": "Yakkyoku wa koko desu.",
    "kana": "やっきょくはここです。",
    "kanji": "薬局はここです。",
    "course": 5,
    "wrongAnswers": [
      "Cette gare est grande.",
      "Lequel est ton sac ?",
      "Ceci est mon billet."
    ]
  },
  {
    "id": "PB520",
    "fr": "Le bus est là-bas.",
    "romaji": "Basu wa soko desu.",
    "kana": "バスはそこです。",
    "kanji": "バスはそこです。",
    "course": 5,
    "wrongAnswers": [
      "Le restaurant est là-bas.",
      "Où est le konbini ?",
      "Quel livre est-ce ?"
    ]
  },
  {
    "id": "PB601",
    "fr": "Sasuke est dans la ville.",
    "romaji": "Sasuke wa machi ni iru.",
    "kana": "さすけはまちにいる。",
    "kanji": "サスケは町にいる。",
    "course": 6,
    "wrongAnswers": [
      "La clé est dans le sac.",
      "Le chat est dans la chambre.",
      "Sasuke n’est pas à la maison."
    ]
  },
  {
    "id": "PB602",
    "fr": "Naruto est à l’école.",
    "romaji": "Naruto wa gakkou ni imasu.",
    "kana": "なるとはがっこうにいます。",
    "kanji": "ナルトは学校にいます。",
    "course": 6,
    "wrongAnswers": [
      "Cette école est grande.",
      "Cette école est-elle grande ?",
      "Le manga de Naruto est intéressant."
    ]
  },
  {
    "id": "PB603",
    "fr": "Le chat est dans la chambre.",
    "romaji": "Neko wa heya ni imasu.",
    "kana": "ねこはへやにいます。",
    "kanji": "猫は部屋にいます。",
    "course": 6,
    "wrongAnswers": [
      "Le ballon n’est pas dans la chambre.",
      "Le ballon est dans le magasin.",
      "Sasuke est dans la ville."
    ]
  },
  {
    "id": "PB604",
    "fr": "Le ballon est dans le magasin.",
    "romaji": "Booru wa mise ni aru.",
    "kana": "ボールはみせにある。",
    "kanji": "ボールは店にある。",
    "course": 6,
    "wrongAnswers": [
      "Le ballon n’est pas dans la chambre.",
      "Le chat est dans la chambre.",
      "Sasuke est dans la ville."
    ]
  },
  {
    "id": "PB605",
    "fr": "Le livre est sur le bureau.",
    "romaji": "Hon wa tsukue ni arimasu.",
    "kana": "ほんはつくえにあります。",
    "kanji": "本は机にあります。",
    "course": 6,
    "wrongAnswers": [
      "Le livre n’est pas ancien.",
      "Ce livre est intéressant.",
      "Le livre d’Edward est ancien."
    ]
  },
  {
    "id": "PB606",
    "fr": "La clé est dans le sac.",
    "romaji": "Kagi wa kaban ni arimasu.",
    "kana": "かぎはかばんにあります。",
    "kanji": "鍵はかばんにあります。",
    "course": 6,
    "wrongAnswers": [
      "Sasuke est dans la ville.",
      "Le chat est dans la chambre.",
      "Le ballon est dans le magasin."
    ]
  },
  {
    "id": "PB607",
    "fr": "Sasuke a un sabre.",
    "romaji": "Sasuke wa katana ga aru.",
    "kana": "さすけはかたながある。",
    "kanji": "サスケは刀がある。",
    "course": 6,
    "wrongAnswers": [
      "Le sabre de Sasuke est long.",
      "Le sabre rouge est à Sasuke.",
      "Sasuke achète le sabre de Kakashi."
    ]
  },
  {
    "id": "PB608",
    "fr": "Naruto a des ramens.",
    "romaji": "Naruto wa raamen ga arimasu.",
    "kana": "なるとはラーメンがあります。",
    "kanji": "ナルトはラーメンがあります。",
    "course": 6,
    "wrongAnswers": [
      "Naruto mange des ramens.",
      "Naruto a des amis.",
      "Naruto n'a pas de ramens."
    ]
  },
  {
    "id": "PB609",
    "fr": "J’ai de l’argent.",
    "romaji": "Watashi wa okane ga arimasu.",
    "kana": "わたしはおかねがあります。",
    "kanji": "私はお金があります。",
    "course": 6,
    "wrongAnswers": [
      "Naruto n’a pas d’argent.",
      "Sasuke a un sabre.",
      "Naruto a des amis."
    ]
  },
  {
    "id": "PB610",
    "fr": "Sakura a des médicaments.",
    "romaji": "Sakura wa kusuri ga arimasu.",
    "kana": "さくらはくすりがあります。",
    "kanji": "サクラは薬があります。",
    "course": 6,
    "wrongAnswers": [
      "Sakura mange des légumes.",
      "Naruto a des ramens.",
      "Naruto a des amis."
    ]
  },
  {
    "id": "PB611",
    "fr": "Naruto a des amis.",
    "romaji": "Naruto wa tomodachi ga iru.",
    "kana": "なるとはともだちがいる。",
    "kanji": "ナルトは友達がいる。",
    "course": 6,
    "wrongAnswers": [
      "Naruto a des ramens.",
      "Naruto mange des ramens.",
      "Naruto n'a pas d'amis."
    ]
  },
  {
    "id": "PB612",
    "fr": "Sakura a un chien.",
    "romaji": "Sakura wa inu ga imasu.",
    "kana": "さくらはいぬがいます。",
    "kanji": "サクラは犬がいます。",
    "course": 6,
    "wrongAnswers": [
      "Sakura a des médicaments.",
      "Hachi est un chien.",
      "Le chien est grand."
    ]
  },
  {
    "id": "PB613",
    "fr": "Je n’ai pas de chat.",
    "romaji": "Watashi wa neko ga imasen.",
    "kana": "わたしはねこがいません。",
    "kanji": "私は猫がいません。",
    "course": 6,
    "wrongAnswers": [
      "Le chat n’est pas petit.",
      "Naruto n’a pas d’argent.",
      "Le chat est dans la chambre."
    ]
  },
  {
    "id": "PB614",
    "fr": "Naruto n’a pas d’argent.",
    "romaji": "Naruto wa okane ga arimasen.",
    "kana": "なるとはおかねがありません。",
    "kanji": "ナルトはお金がありません。",
    "course": 6,
    "wrongAnswers": [
      "Naruto est à l’école.",
      "Naruto a des ramens.",
      "Je n’ai pas de chat."
    ]
  },
  {
    "id": "PB615",
    "fr": "Sasuke n’est pas à la maison.",
    "romaji": "Sasuke wa uchi ni imasen.",
    "kana": "さすけはうちにいません。",
    "kanji": "サスケは家にいません。",
    "course": 6,
    "wrongAnswers": [
      "Sasuke est dans la ville.",
      "Le ballon n’est pas dans la chambre.",
      "Le sabre de Sasuke est long."
    ]
  },
  {
    "id": "PB616",
    "fr": "Le ballon n’est pas dans la chambre.",
    "romaji": "Booru wa heya ni arimasen.",
    "kana": "ボールはへやにありません。",
    "kanji": "ボールは部屋にありません。",
    "course": 6,
    "wrongAnswers": [
      "Le ballon est dans le magasin.",
      "Le chat est dans la chambre.",
      "Sasuke n’est pas à la maison."
    ]
  },
  {
    "id": "PB617",
    "fr": "À Tokyo, il y a de grands bâtiments.",
    "romaji": "Toukyou ni ookii tatemono ga aru.",
    "kana": "とうきょうにおおきいたてものがある。",
    "kanji": "東京に大きい建物がある。",
    "course": 6,
    "wrongAnswers": [
      "Le ballon n’est pas dans la chambre.",
      "Il est sept heures et trente minutes.",
      "Le ballon est dans le magasin."
    ]
  },
  {
    "id": "PB618",
    "fr": "Il y a un konbini là-bas.",
    "romaji": "Asoko ni konbini ga arimasu.",
    "kana": "あそこにコンビニがあります。",
    "kanji": "あそこにコンビニがあります。",
    "course": 6,
    "wrongAnswers": [
      "Le restaurant est là-bas.",
      "Où est le konbini ?",
      "Le bus est là-bas."
    ]
  },
  {
    "id": "PB619",
    "fr": "Il est sept heures.",
    "romaji": "Shichi-ji desu.",
    "kana": "しちじです。",
    "kanji": "七時です。",
    "course": 6,
    "wrongAnswers": [
      "Il est sept heures et trente minutes.",
      "Je me lève à sept heures.",
      "Naruto est à l’école."
    ]
  },
  {
    "id": "PB620",
    "fr": "Il est sept heures et trente minutes.",
    "romaji": "Shichi-ji han desu.",
    "kana": "しちじはんです。",
    "kanji": "七時半です。",
    "course": 6,
    "wrongAnswers": [
      "Il est sept heures.",
      "C’est à environ cinq minutes à pied.",
      "Je me lève à sept heures."
    ]
  },
  {
    "id": "PB1121",
    "fr": "Tanaka n’est pas professeur.",
    "romaji": "Tanaka-san wa sensei ja arimasen.",
    "kana": "たなかさんはせんせいじゃありません。",
    "kanji": "田中さんは先生じゃありません。",
    "course": 1,
    "wrongAnswers": [
      "Tanaka est professeur.",
      "Tanaka n’est pas étudiant.",
      "Le professeur n’est pas japonais."
    ]
  },
  {
    "id": "PB1122",
    "fr": "Yuki n’est pas étudiante.",
    "romaji": "Yuki-san wa gakusei ja arimasen.",
    "kana": "ゆきさんはがくせいじゃありません。",
    "kanji": "ゆきさんは学生じゃありません。",
    "course": 1,
    "wrongAnswers": [
      "Yuki est étudiante.",
      "Yuki n’est pas professeur.",
      "L’étudiante n’est pas japonaise."
    ]
  },
  {
    "id": "PB1123",
    "fr": "Marc est-il français ?",
    "romaji": "Maaku-san wa Furansujin desu ka.",
    "kana": "マークさんはフランスじんですか。",
    "kanji": "マークさんはフランス人ですか。",
    "course": 1,
    "wrongAnswers": [
      "Marc est français.",
      "Marc n’est pas français.",
      "Sakura est-elle française ?"
    ]
  },
  {
    "id": "PB1124",
    "fr": "Sakura n’est pas française.",
    "romaji": "Sakura-san wa Furansujin ja arimasen.",
    "kana": "さくらさんはフランスじんじゃありません。",
    "kanji": "さくらさんはフランス人じゃありません。",
    "course": 1,
    "wrongAnswers": [
      "Sakura est française.",
      "Sakura est japonaise.",
      "Marc n’est pas français."
    ]
  },
  {
    "id": "PB1125",
    "fr": "Nezuko est-elle une amie ?",
    "romaji": "Nezuko-chan wa tomodachi desu ka.",
    "kana": "ねずこちゃんはともだちですか。",
    "kanji": "ねずこちゃんは友達ですか。",
    "course": 1,
    "wrongAnswers": [
      "Nezuko est une amie.",
      "Nezuko n’est pas une amie.",
      "Hachi est-il un chien ?"
    ]
  },
  {
    "id": "PB1126",
    "fr": "Doraemon n’est pas un chien.",
    "romaji": "Doraemon wa inu ja arimasen.",
    "kana": "ドラえもんはいぬじゃありません。",
    "kanji": "ドラえもんは犬じゃありません。",
    "course": 1,
    "wrongAnswers": [
      "Doraemon est un chien.",
      "Doraemon est un chat.",
      "Hachi n’est pas un chien."
    ]
  },
  {
    "id": "PB1127",
    "fr": "Hachi n’est pas un chat.",
    "romaji": "Hachi wa neko ja arimasen.",
    "kana": "はちはねこじゃありません。",
    "kanji": "ハチは猫じゃありません。",
    "course": 1,
    "wrongAnswers": [
      "Hachi est un chat.",
      "Hachi est un chien.",
      "Doraemon n’est pas un chat."
    ]
  },
  {
    "id": "PB1128",
    "fr": "Le professeur est-il gentil ?",
    "romaji": "Sensei wa shinsetsu desu ka.",
    "kana": "せんせいはしんせつですか。",
    "kanji": "先生は親切ですか。",
    "course": 1,
    "wrongAnswers": [
      "Le professeur est gentil.",
      "Le professeur n’est pas gentil.",
      "La gare est-elle calme ?"
    ]
  },
  {
    "id": "PB1129",
    "fr": "La gare n’est pas calme.",
    "romaji": "Eki wa shizuka ja arimasen.",
    "kana": "えきはしずかじゃありません。",
    "kanji": "駅は静かじゃありません。",
    "course": 1,
    "wrongAnswers": [
      "La gare est calme.",
      "L’école n’est pas grande.",
      "La gare est-elle calme ?"
    ]
  },
  {
    "id": "PB1130",
    "fr": "Mika n’est pas en forme.",
    "romaji": "Mika-san wa genki ja arimasen.",
    "kana": "みかさんはげんきじゃありません。",
    "kanji": "みかさんは元気じゃありません。",
    "course": 1,
    "wrongAnswers": [
      "Mika est en forme.",
      "Mika est-elle en forme ?",
      "Le professeur n’est pas gentil."
    ]
  },
  {
    "id": "PB1131",
    "fr": "Cette école n’est pas grande.",
    "romaji": "Kono gakkou wa ookikunai desu.",
    "kana": "このがっこうはおおきくないです。",
    "kanji": "この学校は大きくないです。",
    "course": 1,
    "wrongAnswers": [
      "Cette école est grande.",
      "Cette école est-elle grande ?",
      "Cette école n’est pas petite."
    ]
  },
  {
    "id": "PB1132",
    "fr": "Ce livre n’est pas intéressant.",
    "romaji": "Kono hon wa omoshirokunai desu.",
    "kana": "このほんはおもしろくないです。",
    "kanji": "この本は面白くないです。",
    "course": 1,
    "wrongAnswers": [
      "Ce livre est intéressant.",
      "Ce livre est-il intéressant ?",
      "Ce livre n’est pas ancien."
    ]
  },
  {
    "id": "PB1133",
    "fr": "Cette eau n’est pas froide.",
    "romaji": "Kono mizu wa tsumetakunai desu.",
    "kana": "このみずはつめたくないです。",
    "kanji": "この水は冷たくないです。",
    "course": 1,
    "wrongAnswers": [
      "Cette eau est froide.",
      "Cette eau est-elle froide ?",
      "Le livre n’est pas intéressant."
    ]
  },
  {
    "id": "PB1134",
    "fr": "Le chat n’est pas mignon.",
    "romaji": "Neko wa kawaikunai desu.",
    "kana": "ねこはかわいくないです。",
    "kanji": "猫はかわいくないです。",
    "course": 1,
    "wrongAnswers": [
      "Le chat est mignon.",
      "Le chien n’est pas mignon.",
      "Le chat n’est pas petit."
    ]
  },
  {
    "id": "PB1135",
    "fr": "Le chien n’est pas grand.",
    "romaji": "Inu wa ookikunai desu.",
    "kana": "いぬはおおきくないです。",
    "kanji": "犬は大きくないです。",
    "course": 1,
    "wrongAnswers": [
      "Le chien est grand.",
      "Le chat n’est pas grand.",
      "Le chien est-il grand ?"
    ]
  },
  {
    "id": "PB1136",
    "fr": "Le train n’est pas rapide.",
    "romaji": "Densha wa hayakunai desu.",
    "kana": "でんしゃははやくないです。",
    "kanji": "電車は速くないです。",
    "course": 1,
    "wrongAnswers": [
      "Le train est rapide.",
      "Le train est-il rapide ?",
      "La gare n’est pas calme."
    ]
  },
  {
    "id": "PB1137",
    "fr": "Cette école est-elle petite ?",
    "romaji": "Kono gakkou wa chiisai desu ka.",
    "kana": "このがっこうはちいさいですか。",
    "kanji": "この学校は小さいですか。",
    "course": 1,
    "wrongAnswers": [
      "Cette école est petite.",
      "Cette école n’est pas petite.",
      "Cette école est-elle grande ?"
    ]
  },
  {
    "id": "PB1138",
    "fr": "Le livre est-il ancien ?",
    "romaji": "Hon wa furui desu ka.",
    "kana": "ほんはふるいですか。",
    "kanji": "本は古いですか。",
    "course": 1,
    "wrongAnswers": [
      "Le livre est ancien.",
      "Le livre n’est pas ancien.",
      "Le livre est-il intéressant ?"
    ]
  },
  {
    "id": "PB1139",
    "fr": "Le chat est-il petit ?",
    "romaji": "Neko wa chiisai desu ka.",
    "kana": "ねこはちいさいですか。",
    "kanji": "猫は小さいですか。",
    "course": 1,
    "wrongAnswers": [
      "Le chat est petit.",
      "Le chat n’est pas petit.",
      "Le chien est-il grand ?"
    ]
  },
  {
    "id": "PB1140",
    "fr": "Le train est-il rapide ?",
    "romaji": "Densha wa hayai desu ka.",
    "kana": "でんしゃははやいですか。",
    "kanji": "電車は速いですか。",
    "course": 1,
    "wrongAnswers": [
      "Le train est rapide.",
      "Le train n’est pas rapide.",
      "La gare est-elle calme ?"
    ]
  },
  {
    "id": "PB1141",
    "fr": "Cette école est calme.",
    "romaji": "Kono gakkou wa shizuka desu.",
    "kana": "このがっこうはしずかです。",
    "kanji": "この学校は静かです。",
    "course": 1,
    "wrongAnswers": [
      "Cette école est grande.",
      "Cette école n’est pas calme.",
      "La gare est calme."
    ]
  },
  {
    "id": "PB1142",
    "fr": "Ce livre est ancien.",
    "romaji": "Kono hon wa furui desu.",
    "kana": "このほんはふるいです。",
    "kanji": "この本は古いです。",
    "course": 1,
    "wrongAnswers": [
      "Ce livre n’est pas ancien.",
      "Ce livre est intéressant.",
      "Ce livre est-il ancien ?"
    ]
  },
  {
    "id": "PB1143",
    "fr": "Cette eau est-elle froide ?",
    "romaji": "Kono mizu wa tsumetai desu ka.",
    "kana": "このみずはつめたいですか。",
    "kanji": "この水は冷たいですか。",
    "course": 1,
    "wrongAnswers": [
      "Cette eau est froide.",
      "Cette eau n’est pas froide.",
      "Cette eau est-elle grande ?"
    ]
  },
  {
    "id": "PB1144",
    "fr": "Le chat est-il mignon ?",
    "romaji": "Neko wa kawaii desu ka.",
    "kana": "ねこはかわいいですか。",
    "kanji": "猫はかわいいですか。",
    "course": 1,
    "wrongAnswers": [
      "Le chat est mignon.",
      "Le chat n’est pas mignon.",
      "Le chien est-il grand ?"
    ]
  },
  {
    "id": "PB1145",
    "fr": "Le chien est-il petit ?",
    "romaji": "Inu wa chiisai desu ka.",
    "kana": "いぬはちいさいですか。",
    "kanji": "犬は小さいですか。",
    "course": 1,
    "wrongAnswers": [
      "Le chien est petit.",
      "Le chien n’est pas petit.",
      "Le chat est-il petit ?"
    ]
  },
  {
    "id": "PB1146",
    "fr": "La gare est-elle grande ?",
    "romaji": "Eki wa ookii desu ka.",
    "kana": "えきはおおきいですか。",
    "kanji": "駅は大きいですか。",
    "course": 1,
    "wrongAnswers": [
      "La gare est grande.",
      "La gare n’est pas grande.",
      "Cette école est-elle grande ?"
    ]
  },
  {
    "id": "PB1147",
    "fr": "Mika est-elle en forme ?",
    "romaji": "Mika-san wa genki desu ka.",
    "kana": "みかさんはげんきですか。",
    "kanji": "みかさんは元気ですか。",
    "course": 1,
    "wrongAnswers": [
      "Mika est en forme.",
      "Mika n’est pas en forme.",
      "Le professeur est-il gentil ?"
    ]
  },
  {
    "id": "PB1148",
    "fr": "Le professeur n’est pas gentil.",
    "romaji": "Sensei wa shinsetsu ja arimasen.",
    "kana": "せんせいはしんせつじゃありません。",
    "kanji": "先生は親切じゃありません。",
    "course": 1,
    "wrongAnswers": [
      "Le professeur est gentil.",
      "Le professeur est-il gentil ?",
      "La gare n’est pas calme."
    ]
  },
  {
    "id": "PB1149",
    "fr": "La gare est-elle calme ?",
    "romaji": "Eki wa shizuka desu ka.",
    "kana": "えきはしずかですか。",
    "kanji": "駅は静かですか。",
    "course": 1,
    "wrongAnswers": [
      "La gare est calme.",
      "La gare n’est pas calme.",
      "L’école est-elle calme ?"
    ]
  },
  {
    "id": "PB1150",
    "fr": "Le chat est petit.",
    "romaji": "Neko wa chiisai desu.",
    "kana": "ねこはちいさいです。",
    "kanji": "猫は小さいです。",
    "course": 1,
    "wrongAnswers": [
      "Le chat est grand.",
      "Le chien est petit.",
      "Le chat n’est pas petit."
    ]
  },
  {
    "id": "PB1201",
    "fr": "J’aime les chats.",
    "romaji": "Watashi wa neko ga suki desu.",
    "kana": "わたしはねこがすきです。",
    "kanji": "私は猫が好きです。",
    "course": 2,
    "wrongAnswers": [
      "Je déteste les chats.",
      "J’adore les chats.",
      "J’aime les chiens."
    ]
  },
  {
    "id": "PB1202",
    "fr": "Je n’aime pas les chiens.",
    "romaji": "Watashi wa inu ga suki ja arimasen.",
    "kana": "わたしはいぬがすきじゃありません。",
    "kanji": "私は犬が好きじゃありません。",
    "course": 2,
    "wrongAnswers": [
      "Je déteste les chiens.",
      "J’aime les chiens.",
      "Je n’aime pas les chats."
    ]
  },
  {
    "id": "PB1203",
    "fr": "J’adore les chiens.",
    "romaji": "Watashi wa inu ga daisuki desu.",
    "kana": "わたしはいぬがだいすきです。",
    "kanji": "私は犬が大好きです。",
    "course": 2,
    "wrongAnswers": [
      "Je n’aime pas les chiens.",
      "Je déteste les chiens.",
      "J’adore les chats."
    ]
  },
  {
    "id": "PB1204",
    "fr": "Je déteste les chats.",
    "romaji": "Watashi wa neko ga kirai desu.",
    "kana": "わたしはねこがきらいです。",
    "kanji": "私は猫が嫌いです。",
    "course": 2,
    "wrongAnswers": [
      "J’aime les chats.",
      "J’adore les chats.",
      "Je déteste les chiens."
    ]
  },
  {
    "id": "PB1205",
    "fr": "J’aime le sushi.",
    "romaji": "Watashi wa sushi ga suki desu.",
    "kana": "わたしはすしがすきです。",
    "kanji": "私は寿司が好きです。",
    "course": 2,
    "wrongAnswers": [
      "Je déteste le sushi.",
      "J’adore le sushi.",
      "J’aime le ramen."
    ]
  },
  {
    "id": "PB1206",
    "fr": "Je n’aime pas le café.",
    "romaji": "Watashi wa koohii ga suki ja arimasen.",
    "kana": "わたしはコーヒーがすきじゃありません。",
    "kanji": "私はコーヒーが好きじゃありません。",
    "course": 2,
    "wrongAnswers": [
      "J’aime le café.",
      "Je déteste le café.",
      "Je n’aime pas le thé."
    ]
  },
  {
    "id": "PB1207",
    "fr": "J’adore le thé.",
    "romaji": "Watashi wa ocha ga daisuki desu.",
    "kana": "わたしはおちゃがだいすきです。",
    "kanji": "私はお茶が大好きです。",
    "course": 2,
    "wrongAnswers": [
      "Je n’aime pas le thé.",
      "Je déteste le thé.",
      "J’adore le café."
    ]
  },
  {
    "id": "PB1208",
    "fr": "Je déteste le natto.",
    "romaji": "Watashi wa nattoo ga kirai desu.",
    "kana": "わたしはなっとうがきらいです。",
    "kanji": "私は納豆が嫌いです。",
    "course": 2,
    "wrongAnswers": [
      "J’aime le natto.",
      "J’adore le natto.",
      "Je déteste le sushi."
    ]
  },
  {
    "id": "PB1209",
    "fr": "Tanaka aime le sport.",
    "romaji": "Tanaka-san wa supootsu ga suki desu.",
    "kana": "たなかさんはスポーツがすきです。",
    "kanji": "田中さんはスポーツが好きです。",
    "course": 2,
    "wrongAnswers": [
      "Tanaka déteste le sport.",
      "Tanaka adore le sport.",
      "Yuki aime le sport."
    ]
  },
  {
    "id": "PB1210",
    "fr": "Yuki n’aime pas le poisson.",
    "romaji": "Yuki-san wa sakana ga suki ja arimasen.",
    "kana": "ゆきさんはさかながすきじゃありません。",
    "kanji": "ゆきさんは魚が好きじゃありません。",
    "course": 2,
    "wrongAnswers": [
      "Yuki aime le poisson.",
      "Yuki déteste le poisson.",
      "Yuki n’aime pas la viande."
    ]
  },
  {
    "id": "PB1211",
    "fr": "Sakura adore la musique.",
    "romaji": "Sakura-san wa ongaku ga daisuki desu.",
    "kana": "さくらさんはおんがくがだいすきです。",
    "kanji": "さくらさんは音楽が大好きです。",
    "course": 2,
    "wrongAnswers": [
      "Sakura n’aime pas la musique.",
      "Sakura déteste la musique.",
      "Sakura adore le sport."
    ]
  },
  {
    "id": "PB1212",
    "fr": "Nezuko déteste les légumes.",
    "romaji": "Nezuko-chan wa yasai ga kirai desu.",
    "kana": "ねずこちゃんはやさいがきらいです。",
    "kanji": "ねずこちゃんは野菜が嫌いです。",
    "course": 2,
    "wrongAnswers": [
      "Nezuko aime les légumes.",
      "Nezuko adore les légumes.",
      "Nezuko déteste les fruits."
    ]
  },
  {
    "id": "PB1213",
    "fr": "J’aime les livres.",
    "romaji": "Watashi wa hon ga suki desu.",
    "kana": "わたしはほんがすきです。",
    "kanji": "私は本が好きです。",
    "course": 2,
    "wrongAnswers": [
      "Je n’aime pas les livres.",
      "Je déteste les livres.",
      "J’aime les magazines."
    ]
  },
  {
    "id": "PB1214",
    "fr": "Je n’aime pas les films.",
    "romaji": "Watashi wa eiga ga suki ja arimasen.",
    "kana": "わたしはえいががすきじゃありません。",
    "kanji": "私は映画が好きじゃありません。",
    "course": 2,
    "wrongAnswers": [
      "J’aime les films.",
      "Je déteste les films.",
      "Je n’aime pas les livres."
    ]
  },
  {
    "id": "PB1215",
    "fr": "J’adore le baseball.",
    "romaji": "Watashi wa yakyuu ga daisuki desu.",
    "kana": "わたしはやきゅうがだいすきです。",
    "kanji": "私は野球が大好きです。",
    "course": 2,
    "wrongAnswers": [
      "Je n’aime pas le baseball.",
      "Je déteste le baseball.",
      "J’adore le football."
    ]
  },
  {
    "id": "PB1216",
    "fr": "J’aime le lait.",
    "romaji": "Watashi wa gyuunyuu ga suki desu.",
    "kana": "わたしはぎゅうにゅうがすきです。",
    "kanji": "私は牛乳が好きです。",
    "course": 2,
    "wrongAnswers": [
      "Je déteste le lait.",
      "J’aime le café.",
      "Je n’aime pas le lait."
    ]
  },
  {
    "id": "PB1217",
    "fr": "Le chat est mignon et j’aime les chats.",
    "romaji": "Neko wa kawaii desu. Watashi wa neko ga suki desu.",
    "kana": "ねこはかわいいです。わたしはねこがすきです。",
    "kanji": "猫はかわいいです。私は猫が好きです。",
    "course": 2,
    "wrongAnswers": [
      "Le chat est mignon mais je n’aime pas les chats.",
      "Le chien est mignon et j’aime les chats.",
      "Le chat est grand et j’aime les chats."
    ]
  },
  {
    "id": "PB1218",
    "fr": "Le chien est grand et j’aime les chiens.",
    "romaji": "Inu wa ookii desu. Watashi wa inu ga suki desu.",
    "kana": "いぬはおおきいです。わたしはいぬがすきです。",
    "kanji": "犬は大きいです。私は犬が好きです。",
    "course": 2,
    "wrongAnswers": [
      "Le chien est petit et j’aime les chiens.",
      "Le chien est grand et je déteste les chiens.",
      "Le chat est grand et j’aime les chiens."
    ]
  },
  {
    "id": "PB1219",
    "fr": "Le sushi est délicieux et j’aime le sushi.",
    "romaji": "Sushi wa oishii desu. Watashi wa sushi ga suki desu.",
    "kana": "すしはおいしいです。わたしはすしがすきです。",
    "kanji": "寿司はおいしいです。私は寿司が好きです。",
    "course": 2,
    "wrongAnswers": [
      "Le sushi est délicieux mais je n’aime pas le sushi.",
      "Le ramen est délicieux et j’aime le sushi.",
      "Le sushi est mauvais et j’aime le sushi."
    ]
  },
  {
    "id": "PB1220",
    "fr": "Le film est intéressant et j’aime les films.",
    "romaji": "Eiga wa omoshiroi desu. Watashi wa eiga ga suki desu.",
    "kana": "えいがはおもしろいです。わたしはえいががすきです。",
    "kanji": "映画は面白いです。私は映画が好きです。",
    "course": 2,
    "wrongAnswers": [
      "Le film est intéressant mais je n’aime pas les films.",
      "Le livre est intéressant et j’aime les films.",
      "Le film est ennuyeux et j’aime les films."
    ]
  },
  {
    "id": "PB1221",
    "fr": "Je déteste vraiment le café.",
    "romaji": "Watashi wa koohii ga daikirai desu.",
    "kana": "わたしはコーヒーがだいきらいです。",
    "kanji": "私はコーヒーが大嫌いです。",
    "course": 2,
    "wrongAnswers": [
      "Je n’aime pas trop le café.",
      "J’adore le café.",
      "Je déteste vraiment le thé."
    ]
  },
  {
    "id": "PB1222",
    "fr": "J’adore les mangas.",
    "romaji": "Watashi wa manga ga daisuki desu.",
    "kana": "わたしはまんががだいすきです。",
    "kanji": "私は漫画が大好きです。",
    "course": 2,
    "wrongAnswers": [
      "Je déteste les mangas.",
      "J’aime les mangas.",
      "J’adore les films."
    ]
  },
  {
    "id": "PB1223",
    "fr": "Mika aime les fleurs.",
    "romaji": "Mika-san wa hana ga suki desu.",
    "kana": "みかさんははながすきです。",
    "kanji": "みかさんは花が好きです。",
    "course": 2,
    "wrongAnswers": [
      "Mika déteste les fleurs.",
      "Mika adore les fleurs.",
      "Yuki aime les fleurs."
    ]
  },
  {
    "id": "PB1224",
    "fr": "Tanaka n’aime pas le sport.",
    "romaji": "Tanaka-san wa supootsu ga suki ja arimasen.",
    "kana": "たなかさんはスポーツがすきじゃありません。",
    "kanji": "田中さんはスポーツが好きじゃありません。",
    "course": 2,
    "wrongAnswers": [
      "Tanaka aime le sport.",
      "Tanaka déteste le sport.",
      "Yuki n’aime pas le sport."
    ]
  },
  {
    "id": "PB1225",
    "fr": "Est-ce que tu aimes les chiens ?",
    "romaji": "Anata wa inu ga suki desu ka.",
    "kana": "あなたはいぬがすきですか。",
    "kanji": "あなたは犬が好きですか。",
    "course": 2,
    "wrongAnswers": [
      "Est-ce que tu détestes les chiens ?",
      "Est-ce que tu aimes les chats ?",
      "Tu aimes les chiens."
    ]
  },
  {
    "id": "PB1226",
    "fr": "Est-ce que Sakura aime la musique ?",
    "romaji": "Sakura-san wa ongaku ga suki desu ka.",
    "kana": "さくらさんはおんがくがすきですか。",
    "kanji": "さくらさんは音楽が好きですか。",
    "course": 2,
    "wrongAnswers": [
      "Sakura déteste-t-elle la musique ?",
      "Sakura aime-t-elle le sport ?",
      "Sakura aime la musique."
    ]
  },
  {
    "id": "PB1227",
    "fr": "Je déteste vraiment les légumes.",
    "romaji": "Watashi wa yasai ga daikirai desu.",
    "kana": "わたしはやさいがだいきらいです。",
    "kanji": "私は野菜が大嫌いです。",
    "course": 2,
    "wrongAnswers": [
      "Je n’aime pas trop les légumes.",
      "J’adore les légumes.",
      "Je déteste vraiment les fruits."
    ]
  },
  {
    "id": "PB1228",
    "fr": "Yuki adore les chats.",
    "romaji": "Yuki-san wa neko ga daisuki desu.",
    "kana": "ゆきさんはねこがだいすきです。",
    "kanji": "ゆきさんは猫が大好きです。",
    "course": 2,
    "wrongAnswers": [
      "Yuki déteste les chats.",
      "Yuki aime les chats.",
      "Sakura adore les chats."
    ]
  },
  {
    "id": "PB1229",
    "fr": "Nezuko n’aime pas le poisson.",
    "romaji": "Nezuko-chan wa sakana ga suki ja arimasen.",
    "kana": "ねずこちゃんはさかながすきじゃありません。",
    "kanji": "ねずこちゃんは魚が好きじゃありません。",
    "course": 2,
    "wrongAnswers": [
      "Nezuko aime le poisson.",
      "Nezuko déteste le poisson.",
      "Nezuko n’aime pas la viande."
    ]
  },
  {
    "id": "PB1230",
    "fr": "J’aime les chiens, mais je déteste les chats.",
    "romaji": "Watashi wa inu ga suki desu. Neko ga kirai desu.",
    "kana": "わたしはいぬがすきです。ねこがきらいです。",
    "kanji": "私は犬が好きです。猫が嫌いです。",
    "course": 2,
    "wrongAnswers": [
      "J’aime les chats, mais je déteste les chiens.",
      "J’adore les chiens et les chats.",
      "Je n’aime pas les chiens et les chats."
    ]
  },
  {
    "id": "PB3321",
    "fr": "Le livre de Naruto est intéressant.",
    "romaji": "Naruto no hon wa omoshiroi desu.",
    "kana": "なるとのほんはおもしろいです。",
    "kanji": "ナルトの本は面白いです。",
    "course": 3,
    "wrongAnswers": [
      "Le livre de Sakura est intéressant.",
      "Le livre de Naruto est ancien.",
      "Le manga de Naruto est intéressant."
    ]
  },
  {
    "id": "PB3322",
    "fr": "Le chat de Sakura est mignon.",
    "romaji": "Sakura no neko wa kawaii desu.",
    "kana": "さくらのねこはかわいいです。",
    "kanji": "サクラの猫はかわいいです。",
    "course": 3,
    "wrongAnswers": [
      "Le chien de Sakura est mignon.",
      "Le chat de Naruto est mignon.",
      "Le chat de Sakura est grand."
    ]
  },
  {
    "id": "PB3323",
    "fr": "La voiture de Sasuke est rouge.",
    "romaji": "Sasuke no kuruma wa akai desu.",
    "kana": "さすけのくるまはあかいです。",
    "kanji": "サスケの車は赤いです。",
    "course": 3,
    "wrongAnswers": [
      "La voiture de Sasuke est bleue.",
      "La voiture de Naruto est rouge.",
      "Le vélo de Sasuke est rouge."
    ]
  },
  {
    "id": "PB3324",
    "fr": "Le chien de Naruto est grand.",
    "romaji": "Naruto no inu wa ookii desu.",
    "kana": "なるとのいぬはおおきいです。",
    "kanji": "ナルトの犬は大きいです。",
    "course": 3,
    "wrongAnswers": [
      "Le chat de Naruto est grand.",
      "Le chien de Sakura est grand.",
      "Le chien de Naruto est petit."
    ]
  },
  {
    "id": "PB3325",
    "fr": "La chambre de Sakura est propre.",
    "romaji": "Sakura no heya wa kirei desu.",
    "kana": "さくらのへやはきれいです。",
    "kanji": "サクラの部屋はきれいです。",
    "course": 3,
    "wrongAnswers": [
      "La chambre de Sakura est calme.",
      "La chambre de Naruto est propre.",
      "La maison de Sakura est propre."
    ]
  },
  {
    "id": "PB3326",
    "fr": "Le restaurant de Sasuke est célèbre.",
    "romaji": "Sasuke no resutoran wa yuumei desu.",
    "kana": "さすけのレストランはゆうめいです。",
    "kanji": "サスケのレストランは有名です。",
    "course": 3,
    "wrongAnswers": [
      "Le restaurant de Naruto est célèbre.",
      "Le restaurant de Sasuke est pratique.",
      "L’hôtel de Sasuke est célèbre."
    ]
  },
  {
    "id": "PB3327",
    "fr": "Le livre rouge est à Naruto.",
    "romaji": "Akai hon wa Naruto no desu.",
    "kana": "あかいほんはなるとのです。",
    "kanji": "赤い本はナルトのです。",
    "course": 3,
    "wrongAnswers": [
      "Le livre bleu est à Naruto.",
      "Le livre rouge est à Sakura.",
      "Le manga rouge est à Naruto."
    ]
  },
  {
    "id": "PB3328",
    "fr": "Le sac noir est à Sakura.",
    "romaji": "Kuroi kaban wa Sakura no desu.",
    "kana": "くろいかばんはさくらのです。",
    "kanji": "黒いかばんはサクラのです。",
    "course": 3,
    "wrongAnswers": [
      "Le sac rouge est à Sakura.",
      "Le sac noir est à Naruto.",
      "Le livre noir est à Sakura."
    ]
  },
  {
    "id": "PB3329",
    "fr": "Le vieux manga de Naruto est intéressant.",
    "romaji": "Naruto no furui manga wa omoshiroi desu.",
    "kana": "なるとのふるいまんがはおもしろいです。",
    "kanji": "ナルトの古い漫画は面白いです。",
    "course": 3,
    "wrongAnswers": [
      "Le vieux manga de Naruto est amusant.",
      "Le vieux livre de Naruto est intéressant.",
      "Le manga récent de Naruto est intéressant."
    ]
  },
  {
    "id": "PB3330",
    "fr": "Le grand chien de Sakura est mignon.",
    "romaji": "Sakura no ookii inu wa kawaii desu.",
    "kana": "さくらのおおきいいぬはかわいいです。",
    "kanji": "サクラの大きい犬はかわいいです。",
    "course": 3,
    "wrongAnswers": [
      "Le petit chien de Sakura est mignon.",
      "Le grand chat de Sakura est mignon.",
      "Le grand chien de Naruto est mignon."
    ]
  },
  {
    "id": "PB3331",
    "fr": "Naruto lit le livre de Sasuke.",
    "romaji": "Naruto wa Sasuke no hon o yomu.",
    "kana": "なるとはさすけのほんをよむ。",
    "kanji": "ナルトはサスケの本を読む。",
    "course": 3,
    "wrongAnswers": [
      "Sasuke lit le livre de Naruto.",
      "Naruto lit le manga de Sasuke.",
      "Naruto achète le livre de Sasuke."
    ]
  },
  {
    "id": "PB3332",
    "fr": "Sakura mange le repas de Naruto.",
    "romaji": "Sakura wa Naruto no ryouri o taberu.",
    "kana": "さくらはなるとのりょうりをたべる。",
    "kanji": "サクラはナルトの料理を食べる。",
    "course": 3,
    "wrongAnswers": [
      "Naruto mange le repas de Sakura.",
      "Sakura prépare le repas de Naruto.",
      "Sakura mange le repas de Sasuke."
    ]
  },
  {
    "id": "PB3333",
    "fr": "Sasuke achète le livre de Naruto.",
    "romaji": "Sasuke wa Naruto no hon o kau.",
    "kana": "さすけはなるとのほんをかう。",
    "kanji": "サスケはナルトの本を買う。",
    "course": 3,
    "wrongAnswers": [
      "Naruto achète le livre de Sasuke.",
      "Sasuke lit le livre de Naruto.",
      "Sasuke achète le manga de Naruto."
    ]
  },
  {
    "id": "PB3334",
    "fr": "Naruto regarde le film de Sakura.",
    "romaji": "Naruto wa Sakura no eiga o miru.",
    "kana": "なるとはさくらのえいがをみる。",
    "kanji": "ナルトはサクラの映画を見る。",
    "course": 3,
    "wrongAnswers": [
      "Sakura regarde le film de Naruto.",
      "Naruto regarde le manga de Sakura.",
      "Naruto regarde le film de Sasuke."
    ]
  },
  {
    "id": "PB3335",
    "fr": "Sakura prépare le repas de Sasuke.",
    "romaji": "Sakura wa Sasuke no ryouri o tsukuru.",
    "kana": "さくらはさすけのりょうりをつくる。",
    "kanji": "サクラはサスケの料理を作る。",
    "course": 3,
    "wrongAnswers": [
      "Sasuke prépare le repas de Sakura.",
      "Sakura mange le repas de Sasuke.",
      "Sakura prépare le repas de Naruto."
    ]
  },
  {
    "id": "PB3336",
    "fr": "Le manga de Naruto est-il intéressant ?",
    "romaji": "Naruto no manga wa omoshiroi desu ka.",
    "kana": "なるとのまんがはおもしろいですか。",
    "kanji": "ナルトの漫画は面白いですか。",
    "course": 3,
    "wrongAnswers": [
      "Le manga de Naruto est-il ancien ?",
      "Le livre de Naruto est-il intéressant ?",
      "Le manga de Sakura est-il intéressant ?"
    ]
  },
  {
    "id": "PB3337",
    "fr": "Le sac de Sakura n’est pas pratique.",
    "romaji": "Sakura no kaban wa benri ja arimasen.",
    "kana": "さくらのかばんはべんりじゃありません。",
    "kanji": "サクラのかばんは便利じゃありません。",
    "course": 3,
    "wrongAnswers": [
      "Le sac de Sakura est pratique.",
      "Le sac de Naruto n’est pas pratique.",
      "Le livre de Sakura n’est pas pratique."
    ]
  },
  {
    "id": "PB3338",
    "fr": "Le restaurant de Naruto n’est pas calme.",
    "romaji": "Naruto no resutoran wa shizuka ja arimasen.",
    "kana": "なるとのレストランはしずかじゃありません。",
    "kanji": "ナルトのレストランは静かじゃありません。",
    "course": 3,
    "wrongAnswers": [
      "Le restaurant de Naruto est calme.",
      "Le restaurant de Sasuke n’est pas calme.",
      "L’hôtel de Naruto n’est pas calme."
    ]
  },
  {
    "id": "PB3339",
    "fr": "Le vieux livre de Sakura est lourd.",
    "romaji": "Sakura no furui hon wa omoi desu.",
    "kana": "さくらのふるいほんはおもいです。",
    "kanji": "サクラの古い本は重いです。",
    "course": 3,
    "wrongAnswers": [
      "Le vieux livre de Sakura est léger.",
      "Le vieux manga de Sakura est lourd.",
      "Le vieux livre de Naruto est lourd."
    ]
  },
  {
    "id": "PB3340",
    "fr": "Le petit chat de Sasuke est mignon.",
    "romaji": "Sasuke no chiisai neko wa kawaii desu.",
    "kana": "さすけのちいさいねこはかわいいです。",
    "kanji": "サスケの小さい猫はかわいいです。",
    "course": 3,
    "wrongAnswers": [
      "Le grand chat de Sasuke est mignon.",
      "Le petit chien de Sasuke est mignon.",
      "Le petit chat de Naruto est mignon."
    ]
  },
  {
    "id": "PB3341",
    "fr": "Le voyage de Naruto est amusant.",
    "romaji": "Naruto no ryokou wa tanoshii desu.",
    "kana": "なるとのりょこうはたのしいです。",
    "kanji": "ナルトの旅行は楽しいです。",
    "course": 3,
    "wrongAnswers": [
      "Le voyage de Naruto est difficile.",
      "Le repas de Naruto est amusant.",
      "Le voyage de Sakura est amusant."
    ]
  },
  {
    "id": "PB3342",
    "fr": "Le sabre noir de Sasuke est long.",
    "romaji": "Sasuke no kuroi katana wa nagai desu.",
    "kana": "さすけのくろいかたなはながいです。",
    "kanji": "サスケの黒い刀は長いです。",
    "course": 3,
    "wrongAnswers": [
      "Le sabre rouge de Sasuke est long.",
      "Le sabre noir de Naruto est long.",
      "Le sabre noir de Sasuke est court."
    ]
  },
  {
    "id": "PB3343",
    "fr": "Le manga de Sakura est ancien.",
    "romaji": "Sakura no manga wa furui desu.",
    "kana": "さくらのまんがはふるいです。",
    "kanji": "サクラの漫画は古いです。",
    "course": 3,
    "wrongAnswers": [
      "Le manga de Sakura est nouveau.",
      "Le livre de Sakura est ancien.",
      "Le manga de Naruto est ancien."
    ]
  },
  {
    "id": "PB3344",
    "fr": "Le repas de Sasuke est délicieux.",
    "romaji": "Sasuke no ryouri wa oishii desu.",
    "kana": "さすけのりょうりはおいしいです。",
    "kanji": "サスケの料理はおいしいです。",
    "course": 3,
    "wrongAnswers": [
      "Le repas de Sasuke est mauvais.",
      "Le repas de Naruto est délicieux.",
      "Le restaurant de Sasuke est délicieux."
    ]
  },
  {
    "id": "PB3345",
    "fr": "La maison de Naruto est grande.",
    "romaji": "Naruto no uchi wa ookii desu.",
    "kana": "なるとのうちはおおきいです。",
    "kanji": "ナルトの家は大きいです。",
    "course": 3,
    "wrongAnswers": [
      "La maison de Naruto est petite.",
      "La chambre de Naruto est grande.",
      "La maison de Sakura est grande."
    ]
  },
  {
    "id": "PB3346",
    "fr": "Sasuke regarde le film de Naruto.",
    "romaji": "Sasuke wa Naruto no eiga o miru.",
    "kana": "さすけはなるとのえいがをみる。",
    "kanji": "サスケはナルトの映画を見る。",
    "course": 3,
    "wrongAnswers": [
      "Naruto regarde le film de Sasuke.",
      "Sasuke regarde le manga de Naruto.",
      "Sasuke achète le film de Naruto."
    ]
  },
  {
    "id": "PB3347",
    "fr": "Naruto achète le sac de Sakura.",
    "romaji": "Naruto wa Sakura no kaban o kau.",
    "kana": "なるとはさくらのかばんをかう。",
    "kanji": "ナルトはサクラのかばんを買う。",
    "course": 3,
    "wrongAnswers": [
      "Sakura achète le sac de Naruto.",
      "Naruto regarde le sac de Sakura.",
      "Naruto achète le livre de Sakura."
    ]
  },
  {
    "id": "PB3348",
    "fr": "Sakura lit le manga de Naruto.",
    "romaji": "Sakura wa Naruto no manga o yomu.",
    "kana": "さくらはなるとのまんがをよむ。",
    "kanji": "サクラはナルトの漫画を読む。",
    "course": 3,
    "wrongAnswers": [
      "Naruto lit le manga de Sakura.",
      "Sakura achète le manga de Naruto.",
      "Sakura lit le livre de Naruto."
    ]
  },
  {
    "id": "PB3349",
    "fr": "Le livre intéressant de Sasuke est ancien.",
    "romaji": "Sasuke no omoshiroi hon wa furui desu.",
    "kana": "さすけのおもしろいほんはふるいです。",
    "kanji": "サスケの面白い本は古いです。",
    "course": 3,
    "wrongAnswers": [
      "Le livre ancien de Sasuke est intéressant.",
      "Le manga intéressant de Sasuke est ancien.",
      "Le livre intéressant de Naruto est ancien."
    ]
  },
  {
    "id": "PB3350",
    "fr": "La voiture rouge de Sakura est nouvelle.",
    "romaji": "Sakura no akai kuruma wa atarashii desu.",
    "kana": "さくらのあかいくるまはあたらしいです。",
    "kanji": "サクラの赤い車は新しいです。",
    "course": 3,
    "wrongAnswers": [
      "La voiture bleue de Sakura est nouvelle.",
      "La voiture rouge de Naruto est nouvelle.",
      "La voiture rouge de Sakura est ancienne."
    ]
  },
  {
    "id": "PB4051",
    "fr": "Naruto regarde un film.",
    "romaji": "Naruto wa eiga o mimasu.",
    "kana": "なるとはえいがをみます。",
    "kanji": "ナルトは映画を見ます。",
    "course": 4,
    "wrongAnswers": [
      "Naruto ne regarde pas de film.",
      "Naruto regarde un livre.",
      "Sasuke regarde un film."
    ]
  },
  {
    "id": "PB4052",
    "fr": "Kirua boit de l'eau.",
    "romaji": "Kirua wa mizu o nomimasu.",
    "kana": "きるあはみずをのみます。",
    "kanji": "キルアは水を飲みます。",
    "course": 4,
    "wrongAnswers": [
      "Kirua ne boit pas d'eau.",
      "Kirua mange de l'eau.",
      "Kirua boit du thé."
    ]
  },
  {
    "id": "PB4053",
    "fr": "Tanaka lit un livre.",
    "romaji": "Tanaka-san wa hon o yomimasu.",
    "kana": "たなかさんはほんをよみます。",
    "kanji": "田中さんは本を読みます。",
    "course": 4,
    "wrongAnswers": [
      "Tanaka ne lit pas de livre.",
      "Tanaka écrit un livre.",
      "Yuki lit un livre."
    ]
  },
  {
    "id": "PB4054",
    "fr": "Conan parle japonais.",
    "romaji": "Konan wa nihongo o hanashimasu.",
    "kana": "こなんはにほんごをはなします。",
    "kanji": "コナンは日本語を話します。",
    "course": 4,
    "wrongAnswers": [
      "Conan ne parle pas japonais.",
      "Conan écoute le japonais.",
      "Conan parle anglais."
    ]
  },
  {
    "id": "PB4055",
    "fr": "Tanaka écoute de la musique.",
    "romaji": "Tanaka-san wa ongaku o kikimasu.",
    "kana": "たなかさんはおんがくをききます。",
    "kanji": "田中さんは音楽を聞きます。",
    "course": 4,
    "wrongAnswers": [
      "Tanaka n'écoute pas de musique.",
      "Tanaka parle de musique.",
      "Tanaka écoute la radio."
    ]
  },
  {
    "id": "PB4056",
    "fr": "Mika dort.",
    "romaji": "Mika-san wa nemasu.",
    "kana": "みかさんはねます。",
    "kanji": "みかさんは寝ます。",
    "course": 4,
    "wrongAnswers": [
      "Mika ne dort pas.",
      "Mika se lève.",
      "Yuki dort."
    ]
  },
  {
    "id": "PB4057",
    "fr": "Mika achète un livre.",
    "romaji": "Mika-san wa hon o kaimasu.",
    "kana": "みかさんはほんをかいます。",
    "kanji": "ミカさんは本を買います。",
    "course": 4,
    "wrongAnswers": [
      "Mika n'achète pas de livre.",
      "Mika vend un livre.",
      "Mika achète un journal."
    ]
  },
  {
    "id": "PB4058",
    "fr": "Ken attend.",
    "romaji": "Ken-san wa machimasu.",
    "kana": "けんさんはまちます。",
    "kanji": "ケンさんは待ちます。",
    "course": 4,
    "wrongAnswers": [
      "Ken n'attend pas.",
      "Ken part.",
      "Ken parle."
    ]
  },
  {
    "id": "PB4059",
    "fr": "Aki se lève à sept heures.",
    "romaji": "Aki-san wa shichi-ji ni okimasu.",
    "kana": "あきさんはしちじにおきます。",
    "kanji": "アキさんは七時に起きます。",
    "course": 4,
    "wrongAnswers": [
      "Aki se couche à sept heures.",
      "Aki se lève à huit heures.",
      "Aki ne se lève pas à sept heures."
    ]
  },
  {
    "id": "PB4060",
    "fr": "Hana dort à dix heures.",
    "romaji": "Hana-san wa juu-ji ni nemasu.",
    "kana": "はなさんはじゅうじにねます。",
    "kanji": "ハナさんは十時に寝ます。",
    "course": 4,
    "wrongAnswers": [
      "Hana se lève à dix heures.",
      "Hana dort à onze heures.",
      "Hana ne dort pas à dix heures."
    ]
  },
  {
    "id": "PB4061",
    "fr": "Riku regarde un film.",
    "romaji": "Riku wa eiga o mimasu.",
    "kana": "りくはえいがをみます。",
    "kanji": "リクは映画を見ます。",
    "course": 4,
    "wrongAnswers": [
      "Riku ne regarde pas de film.",
      "Riku écoute un film.",
      "Riku regarde un livre."
    ]
  },
  {
    "id": "PB4062",
    "fr": "Emi ne boit pas de café.",
    "romaji": "Emi-san wa koohii o nomimasen.",
    "kana": "えみさんはこーひーをのみません。",
    "kanji": "エミさんはコーヒーを飲みません。",
    "course": 4,
    "wrongAnswers": [
      "Emi boit du café.",
      "Emi ne mange pas de café.",
      "Emi ne boit pas de thé."
    ]
  },
  {
    "id": "PB4063",
    "fr": "Taro ne mange pas de poisson.",
    "romaji": "Tarou wa sakana o tabemasen.",
    "kana": "たろうはさかなをたべません。",
    "kanji": "太郎は魚を食べません。",
    "course": 4,
    "wrongAnswers": [
      "Taro mange du poisson.",
      "Taro ne boit pas de poisson.",
      "Taro ne mange pas de viande."
    ]
  },
  {
    "id": "PB4064",
    "fr": "Yumi ne parle pas.",
    "romaji": "Yumi-san wa hanashimasen.",
    "kana": "ゆみさんははなしません。",
    "kanji": "ゆみさんは話しません。",
    "course": 4,
    "wrongAnswers": [
      "Yumi parle.",
      "Yumi n'écoute pas.",
      "Yumi ne dort pas."
    ]
  },
  {
    "id": "PB4065",
    "fr": "Est-ce que Naruto vient ?",
    "romaji": "Naruto wa kimasu ka.",
    "kana": "なるとはきますか。",
    "kanji": "ナルトは来ますか。",
    "course": 4,
    "wrongAnswers": [
      "Naruto vient.",
      "Naruto ne vient pas.",
      "Est-ce que Naruto part ?"
    ]
  },
  {
    "id": "PB4066",
    "fr": "Est-ce que Sakura écrit ?",
    "romaji": "Sakura-san wa kakimasu ka.",
    "kana": "さくらさんはかきますか。",
    "kanji": "サクラさんは書きますか。",
    "course": 4,
    "wrongAnswers": [
      "Sakura écrit.",
      "Sakura n'écrit pas.",
      "Est-ce que Sakura lit ?"
    ]
  },
  {
    "id": "PB4067",
    "fr": "Est-ce que vous mangez ?",
    "romaji": "Tabemasu ka.",
    "kana": "たべますか。",
    "kanji": "食べますか。",
    "course": 4,
    "wrongAnswers": [
      "Je mange.",
      "Je ne mange pas.",
      "Est-ce que vous buvez ?"
    ]
  },
  {
    "id": "PB4068",
    "fr": "Je ne viens pas aujourd'hui.",
    "romaji": "Kyou wa kimasen.",
    "kana": "きょうはきません。",
    "kanji": "今日は来ません。",
    "course": 4,
    "wrongAnswers": [
      "Je viens aujourd'hui.",
      "Je ne viens pas demain.",
      "Je ne pars pas aujourd'hui."
    ]
  },
  {
    "id": "PB4069",
    "fr": "Je fais la cuisine.",
    "romaji": "Ryouri o shimasu.",
    "kana": "りょうりをします。",
    "kanji": "料理をします。",
    "course": 4,
    "wrongAnswers": [
      "Je ne fais pas la cuisine.",
      "Je mange la cuisine.",
      "Je fais du sport."
    ]
  },
  {
    "id": "PB4070",
    "fr": "Je ne fais pas de sport.",
    "romaji": "Supootsu o shimasen.",
    "kana": "すぽーつをしません。",
    "kanji": "スポーツをしません。",
    "course": 4,
    "wrongAnswers": [
      "Je fais du sport.",
      "Je ne regarde pas de sport.",
      "Je ne fais pas la cuisine."
    ]
  },
  {
    "id": "PB4071",
    "fr": "Je parle japonais.",
    "romaji": "Watashi wa nihongo o hanashimasu.",
    "kana": "わたしはにほんごをはなします。",
    "kanji": "私は日本語を話します。",
    "course": 4,
    "wrongAnswers": [
      "Je ne parle pas japonais.",
      "Je lis du japonais.",
      "Tanaka parle japonais."
    ]
  },
  {
    "id": "PB4072",
    "fr": "J'achète cinq pommes.",
    "romaji": "Ringo o itsutsu kaimasu.",
    "kana": "りんごをいつつかいます。",
    "kanji": "りんごを五つ買います。",
    "course": 4,
    "wrongAnswers": [
      "J'achète quatre pommes.",
      "Je mange cinq pommes.",
      "Je n'achète pas cinq pommes."
    ]
  },
  {
    "id": "PB4073",
    "fr": "Il est huit heures.",
    "romaji": "Hachi-ji desu.",
    "kana": "はちじです。",
    "kanji": "八時です。",
    "course": 4,
    "wrongAnswers": [
      "Il est sept heures.",
      "Il est neuf heures.",
      "Il n'est pas huit heures."
    ]
  },
  {
    "id": "PB4074",
    "fr": "Il est trois heures et demie.",
    "romaji": "San-ji han desu.",
    "kana": "さんじはんです。",
    "kanji": "三時半です。",
    "course": 4,
    "wrongAnswers": [
      "Il est trois heures.",
      "Il est quatre heures et demie.",
      "Il est deux heures et demie."
    ]
  },
  {
    "id": "PB4075",
    "fr": "J'étudie pendant deux heures.",
    "romaji": "Ni-jikan benkyou shimasu.",
    "kana": "にじかんべんきょうします。",
    "kanji": "二時間勉強します。",
    "course": 4,
    "wrongAnswers": [
      "J'étudie pendant une heure.",
      "Je travaille pendant deux heures.",
      "Je n'étudie pas pendant deux heures."
    ]
  },
  {
    "id": "PB4076",
    "fr": "J'attends dix minutes.",
    "romaji": "Juppun machimasu.",
    "kana": "じゅっぷんまちます。",
    "kanji": "十分待ちます。",
    "course": 4,
    "wrongAnswers": [
      "J'attends cinq minutes.",
      "J'attends trente minutes.",
      "Je n'attends pas dix minutes."
    ]
  },
  {
    "id": "PB4077",
    "fr": "Je rentre à la maison.",
    "romaji": "Uchi ni kaerimasu.",
    "kana": "うちにかえります。",
    "kanji": "うちに帰ります。",
    "course": 4,
    "wrongAnswers": [
      "Je vais à la maison.",
      "Je ne rentre pas à la maison.",
      "Je reste à la maison."
    ]
  },
  {
    "id": "PB4078",
    "fr": "Je coupe le papier.",
    "romaji": "Kami o kirimasu.",
    "kana": "かみをきります。",
    "kanji": "紙を切ります。",
    "course": 4,
    "wrongAnswers": [
      "Je ne coupe pas le papier.",
      "Je plie le papier.",
      "Je coupe le tissu."
    ]
  },
  {
    "id": "PB4079",
    "fr": "Je prends un livre.",
    "romaji": "Hon o torimasu.",
    "kana": "ほんをとります。",
    "kanji": "本を取ります。",
    "course": 4,
    "wrongAnswers": [
      "Je rends un livre.",
      "Je prends un stylo.",
      "Je ne prends pas de livre."
    ]
  },
  {
    "id": "PB4080",
    "fr": "Je fais une réservation.",
    "romaji": "Yoyaku o shimasu.",
    "kana": "よやくをします。",
    "kanji": "予約をします。",
    "course": 4,
    "wrongAnswers": [
      "J'annule une réservation.",
      "Je ne fais pas de réservation.",
      "Je fais la cuisine."
    ]
  },
  {
    "id": "PB5051",
    "fr": "C'est quoi, ceci ?",
    "romaji": "Kore wa nan desu ka.",
    "kana": "これはなんですか。",
    "kanji": "これは何ですか。",
    "course": 5,
    "wrongAnswers": [
      "C'est où, ceci ?",
      "C'est combien, ceci ?",
      "Lequel est ceci ?"
    ]
  },
  {
    "id": "PB5052",
    "fr": "Qu'est-ce que tu manges ?",
    "romaji": "Nani o tabemasu ka.",
    "kana": "なにをたべますか。",
    "kanji": "何を食べますか。",
    "course": 5,
    "wrongAnswers": [
      "Qu'est-ce que tu bois ?",
      "Qu'est-ce que tu achètes ?",
      "Qui mange ?"
    ]
  },
  {
    "id": "PB5053",
    "fr": "Qu'est-ce que tu aimes ?",
    "romaji": "Nani ga suki desu ka.",
    "kana": "なにがすきですか。",
    "kanji": "何が好きですか。",
    "course": 5,
    "wrongAnswers": [
      "Qu'est-ce que tu détestes ?",
      "Qu'est-ce que tu manges ?",
      "Qui aime ceci ?"
    ]
  },
  {
    "id": "PB5054",
    "fr": "Quel livre ?",
    "romaji": "Nan no hon desu ka.",
    "kana": "なんのほんですか。",
    "kanji": "何の本ですか。",
    "course": 5,
    "wrongAnswers": [
      "Où est le livre ?",
      "Combien coûte le livre ?",
      "Quel est ce livre-ci ?"
    ]
  },
  {
    "id": "PB5055",
    "fr": "Où est l'hôtel ?",
    "romaji": "Hoteru wa doko desu ka.",
    "kana": "ホテルはどこですか。",
    "kanji": "ホテルはどこですか。",
    "course": 5,
    "wrongAnswers": [
      "Où est la gare ?",
      "Où est le restaurant ?",
      "Où est le konbini ?"
    ]
  },
  {
    "id": "PB5056",
    "fr": "Où se trouve l'hôtel ?",
    "romaji": "Hoteru wa doko ni arimasu ka.",
    "kana": "ほてるはどこにありますか。",
    "kanji": "ホテルはどこにありますか。",
    "course": 5,
    "wrongAnswers": [
      "Où se trouve l'hôpital ?",
      "Qu'est-ce que l'hôtel ?",
      "Combien coûte l'hôtel ?"
    ]
  },
  {
    "id": "PB5057",
    "fr": "Où est le restaurant ?",
    "romaji": "Resutoran wa doko desu ka.",
    "kana": "レストランはどこですか。",
    "kanji": "レストランはどこですか。",
    "course": 5,
    "wrongAnswers": [
      "Où est la gare ?",
      "Où est le konbini ?",
      "Le restaurant est-il là-bas ?"
    ]
  },
  {
    "id": "PB5058",
    "fr": "Où cherchez-vous ?",
    "romaji": "Doko o sagashimasu ka.",
    "kana": "どこをさがしますか。",
    "kanji": "どこを探しますか。",
    "course": 5,
    "wrongAnswers": [
      "Que cherchez-vous ?",
      "Où allez-vous ?",
      "Qui cherchez-vous ?"
    ]
  },
  {
    "id": "PB5059",
    "fr": "C'est combien, ceci ?",
    "romaji": "Kore wa ikura desu ka.",
    "kana": "これはいくらですか。",
    "kanji": "これはいくらですか。",
    "course": 5,
    "wrongAnswers": [
      "C'est quoi, ceci ?",
      "Combien y en a-t-il ?",
      "Lequel est ceci ?"
    ]
  },
  {
    "id": "PB5060",
    "fr": "Combien de tickets achetez-vous ?",
    "romaji": "Kippu o ikutsu kaimasu ka.",
    "kana": "きっぷをいくつかいますか。",
    "kanji": "切符をいくつ買いますか。",
    "course": 5,
    "wrongAnswers": [
      "Combien coûtent les tickets ?",
      "Combien de tickets mangez-vous ?",
      "Quels tickets achetez-vous ?"
    ]
  },
  {
    "id": "PB5061",
    "fr": "Combien y en a-t-il ?",
    "romaji": "Ikutsu arimasu ka.",
    "kana": "いくつありますか。",
    "kanji": "いくつありますか。",
    "course": 5,
    "wrongAnswers": [
      "Combien ça coûte ?",
      "Où y en a-t-il ?",
      "Qu'est-ce qu'il y a ?"
    ]
  },
  {
    "id": "PB5062",
    "fr": "Combien coûte le ticket ?",
    "romaji": "Kippu wa ikura desu ka.",
    "kana": "きっぷはいくらですか。",
    "kanji": "切符はいくらですか。",
    "course": 5,
    "wrongAnswers": [
      "Combien de tickets y a-t-il ?",
      "Où est le ticket ?",
      "Quel ticket est-ce ?"
    ]
  },
  {
    "id": "PB5063",
    "fr": "Combien coûte ce sac ?",
    "romaji": "Kono kaban wa ikura desu ka.",
    "kana": "このかばんはいくらですか。",
    "kanji": "このかばんはいくらですか。",
    "course": 5,
    "wrongAnswers": [
      "Combien coûte ce billet ?",
      "Où est ce sac ?",
      "Ce sac est-il à toi ?"
    ]
  },
  {
    "id": "PB5064",
    "fr": "Où est la pharmacie ?",
    "romaji": "Yakkyoku wa doko desu ka.",
    "kana": "やっきょくはどこですか。",
    "kanji": "薬局はどこですか。",
    "course": 5,
    "wrongAnswers": [
      "Où est la gare ?",
      "Où est l'hôtel ?",
      "La pharmacie est-elle ici ?"
    ]
  },
  {
    "id": "PB5065",
    "fr": "Le métro prend environ dix minutes.",
    "romaji": "Chikatetsu de juppun gurai kakarimasu.",
    "kana": "ちかてつでじゅっぷんぐらいかかります。",
    "kanji": "地下鉄で十分ぐらいかかります。",
    "course": 5,
    "wrongAnswers": [
      "Le train prend environ dix minutes.",
      "Le métro prend environ cinq minutes.",
      "Le métro coûte environ dix yens."
    ]
  },
  {
    "id": "PB5066",
    "fr": "Ce konbini est propre.",
    "romaji": "Kono konbini wa kirei desu.",
    "kana": "このこんびにはきれいです。",
    "kanji": "このコンビニはきれいです。",
    "course": 5,
    "wrongAnswers": [
      "Ce konbini est sale.",
      "Ce restaurant est propre.",
      "Ce konbini est loin."
    ]
  },
  {
    "id": "PB5067",
    "fr": "Ce livre-ci est intéressant.",
    "romaji": "Kono hon wa omoshiroi desu.",
    "kana": "このほんはおもしろいです。",
    "kanji": "この本は面白いです。",
    "course": 5,
    "wrongAnswers": [
      "Ce livre-là est intéressant.",
      "Ce livre-ci est ancien.",
      "Ce magazine-ci est intéressant."
    ]
  },
  {
    "id": "PB5068",
    "fr": "Ceci est de l'eau.",
    "romaji": "Kore wa mizu desu.",
    "kana": "これはみずです。",
    "kanji": "これは水です。",
    "course": 5,
    "wrongAnswers": [
      "Cela est de l'eau.",
      "Ceci est du thé.",
      "Ceci n'est pas de l'eau."
    ]
  },
  {
    "id": "PB5069",
    "fr": "Cela près de toi est un ticket.",
    "romaji": "Sore wa kippu desu.",
    "kana": "それはきっぷです。",
    "kanji": "それは切符です。",
    "course": 5,
    "wrongAnswers": [
      "Ceci est un ticket.",
      "Cela là-bas est un ticket.",
      "Cela près de toi est un livre."
    ]
  },
  {
    "id": "PB5070",
    "fr": "Qu'est-ce que c'est, là-bas ?",
    "romaji": "Are wa nan desu ka.",
    "kana": "あれはなんですか。",
    "kanji": "あれは何ですか。",
    "course": 5,
    "wrongAnswers": [
      "Qu'est-ce que c'est, ici ?",
      "Où est-ce, là-bas ?",
      "Combien ça coûte, là-bas ?"
    ]
  },
  {
    "id": "PB5071",
    "fr": "Où sommes-nous ici ?",
    "romaji": "Koko wa doko desu ka.",
    "kana": "ここはどこですか。",
    "kanji": "ここはどこですか。",
    "course": 5,
    "wrongAnswers": [
      "Où es-tu là-bas ?",
      "Qu'est-ce que cet endroit ?",
      "Où est la gare ?"
    ]
  },
  {
    "id": "PB5072",
    "fr": "Le konbini là-bas est propre.",
    "romaji": "Ano konbini wa kirei desu.",
    "kana": "あのこんびにはきれいです。",
    "kanji": "あのコンビニはきれいです。",
    "course": 5,
    "wrongAnswers": [
      "Le konbini ici est propre.",
      "Le konbini là-bas est sale.",
      "Le restaurant là-bas est propre."
    ]
  },
  {
    "id": "PB5073",
    "fr": "Quel magasin est-ce ?",
    "romaji": "Dono mise desu ka.",
    "kana": "どのみせですか。",
    "kanji": "どの店ですか。",
    "course": 5,
    "wrongAnswers": [
      "Où est le magasin ?",
      "Combien coûte le magasin ?",
      "Ce magasin est propre ?"
    ]
  },
  {
    "id": "PB5074",
    "fr": "Lequel est ton livre ?",
    "romaji": "Anata no hon wa dore desu ka.",
    "kana": "あなたのほんはどれですか。",
    "kanji": "あなたの本はどれですか。",
    "course": 5,
    "wrongAnswers": [
      "Où est ton livre ?",
      "Quel est ton livre ? (type)",
      "Combien coûte ton livre ?"
    ]
  },
  {
    "id": "PB5075",
    "fr": "Quel konbini est propre ?",
    "romaji": "Dono konbini ga kirei desu ka.",
    "kana": "どのこんびにがきれいですか。",
    "kanji": "どのコンビニがきれいですか。",
    "course": 5,
    "wrongAnswers": [
      "Où est le konbini propre ?",
      "Quel konbini est loin ?",
      "Ce konbini est-il propre ?"
    ]
  },
  {
    "id": "PB5076",
    "fr": "Il y a quelque chose ici.",
    "romaji": "Koko ni nanika arimasu.",
    "kana": "ここになにかあります。",
    "kanji": "ここに何かあります。",
    "course": 5,
    "wrongAnswers": [
      "Il n'y a rien ici.",
      "Il y a quelque chose là-bas.",
      "Quelque chose est propre ici."
    ]
  },
  {
    "id": "PB5077",
    "fr": "Je ne mange rien.",
    "romaji": "Nanimo tabemasen.",
    "kana": "なにもたべません。",
    "kanji": "何も食べません。",
    "course": 5,
    "wrongAnswers": [
      "Je mange quelque chose.",
      "Je ne bois rien.",
      "Je ne mange pas ceci."
    ]
  },
  {
    "id": "PB5078",
    "fr": "Je vais n'importe où.",
    "romaji": "Doko demo ikimasu.",
    "kana": "どこでもいきます。",
    "kanji": "どこでも行きます。",
    "course": 5,
    "wrongAnswers": [
      "Je ne vais nulle part.",
      "Je vais quelque part.",
      "Où vais-je ?"
    ]
  },
  {
    "id": "PB5079",
    "fr": "Ce ticket coûte combien ?",
    "romaji": "Sono kippu wa ikura desu ka.",
    "kana": "そのきっぷはいくらですか。",
    "kanji": "その切符はいくらですか。",
    "course": 5,
    "wrongAnswers": [
      "Ce ticket près de moi coûte combien ?",
      "Ce ticket-là-bas coûte combien ?",
      "Combien de tickets y a-t-il ?"
    ]
  },
  {
    "id": "PB5080",
    "fr": "Combien de temps jusqu'à la gare ?",
    "romaji": "Eki made dore gurai kakarimasu ka.",
    "kana": "えきまでどれぐらいかかりますか。",
    "kanji": "駅までどれぐらいかかりますか。",
    "course": 5,
    "wrongAnswers": [
      "Combien coûte la gare ?",
      "Où est la gare ?",
      "Combien de gares y a-t-il ?"
    ]
  },
  {
    "id": "PB621",
    "fr": "Il est neuf heures du matin.",
    "romaji": "Gozen ku-ji desu.",
    "kana": "ごぜん くじ です。",
    "kanji": "午前九時です。",
    "course": 6,
    "wrongAnswers": [
      "Il est neuf heures du soir.",
      "Il est sept heures du matin.",
      "Il est neuf heures et demie du matin."
    ]
  },
  {
    "id": "PB622",
    "fr": "Il est trois heures de l’après-midi.",
    "romaji": "Gogo san-ji desu.",
    "kana": "ごご さんじ です。",
    "kanji": "午後三時です。",
    "course": 6,
    "wrongAnswers": [
      "Il est trois heures du matin.",
      "Il est quatre heures de l’après-midi.",
      "Il est trois heures et demie de l’après-midi."
    ]
  },
  {
    "id": "PB623",
    "fr": "Il est cinq heures et demie.",
    "romaji": "Go-ji han desu.",
    "kana": "ごじ はん です。",
    "kanji": "五時半です。",
    "course": 6,
    "wrongAnswers": [
      "Il est cinq heures.",
      "Il est six heures et demie.",
      "Il est cinq heures et cinq minutes."
    ]
  },
  {
    "id": "PB624",
    "fr": "Il est six heures cinq.",
    "romaji": "Roku-ji go-fun desu.",
    "kana": "ろくじ ごふん です。",
    "kanji": "六時五分です。",
    "course": 6,
    "wrongAnswers": [
      "Il est six heures dix.",
      "Il est cinq heures six.",
      "Il est six heures et demie."
    ]
  },
  {
    "id": "PB625",
    "fr": "Quelle heure est-il maintenant ?",
    "romaji": "Ima nan-ji desu ka.",
    "kana": "いま なんじ ですか。",
    "kanji": "今何時ですか。",
    "course": 6,
    "wrongAnswers": [
      "Quelle heure sera-t-il plus tard ?",
      "À quelle heure est-ce que ça commence ?",
      "Combien de temps cela prend-il ?"
    ]
  },
  {
    "id": "PB626",
    "fr": "À quelle heure est-ce que ça commence ?",
    "romaji": "Nan-ji ni hajimarimasu ka.",
    "kana": "なんじに はじまりますか。",
    "kanji": "何時に始まりますか。",
    "course": 6,
    "wrongAnswers": [
      "À quelle heure est-ce que ça finit ?",
      "Quelle heure est-il maintenant ?",
      "Combien d’heures cela prend-il ?"
    ]
  },
  {
    "id": "PB627",
    "fr": "On se retrouve à quatre heures.",
    "romaji": "Yo-ji ni aimasu.",
    "kana": "よじに あいます。",
    "kanji": "四時に会います。",
    "course": 6,
    "wrongAnswers": [
      "On se retrouve à cinq heures.",
      "On se retrouve à quatre heures et demie.",
      "Il est quatre heures."
    ]
  },
  {
    "id": "PB628",
    "fr": "Je rentre à huit heures.",
    "romaji": "Hachi-ji ni kaerimasu.",
    "kana": "はちじに かえります。",
    "kanji": "八時に帰ります。",
    "course": 6,
    "wrongAnswers": [
      "Je rentre à sept heures.",
      "Je rentre à huit heures et demie.",
      "Il est huit heures."
    ]
  },
  {
    "id": "PB629",
    "fr": "Le train est à quelle heure ?",
    "romaji": "Densha wa nan-ji desu ka.",
    "kana": "でんしゃは なんじ ですか。",
    "kanji": "電車は何時ですか。",
    "course": 6,
    "wrongAnswers": [
      "Le train est où ?",
      "Le train est à neuf heures ?",
      "Combien de temps dure le train ?"
    ]
  },
  {
    "id": "PB630",
    "fr": "Combien d’heures cela prend-il ?",
    "romaji": "Nan-jikan kakarimasu ka.",
    "kana": "なんじかん かかりますか。",
    "kanji": "何時間かかりますか。",
    "course": 6,
    "wrongAnswers": [
      "Combien de minutes cela prend-il ?",
      "À quelle heure cela commence-t-il ?",
      "Combien d’heures y a-t-il ?"
    ]
  },
  {
    "id": "PB631",
    "fr": "Je me lève à huit heures.",
    "romaji": "Hachi-ji ni okimasu.",
    "kana": "はちじに おきます。",
    "kanji": "八時に起きます。",
    "course": 6,
    "wrongAnswers": [
      "Je me couche à huit heures.",
      "Je me lève à sept heures.",
      "Je me lève à huit heures et demie."
    ]
  },
  {
    "id": "PB632",
    "fr": "Je mange des ramens à neuf heures du matin.",
    "romaji": "Gozen ku-ji ni raamen o tabemasu.",
    "kana": "ごぜん くじに ラーメンを たべます。",
    "kanji": "午前九時にラーメンを食べます。",
    "course": 6,
    "wrongAnswers": [
      "Je mange des ramens à neuf heures du soir.",
      "Je bois de l’eau à neuf heures du matin.",
      "Je mange des ramens à dix heures du matin."
    ]
  },
  {
    "id": "PB633",
    "fr": "Je rentre plus tard.",
    "romaji": "Ato de kaerimasu.",
    "kana": "あとで かえります。",
    "kanji": "後で帰ります。",
    "course": 6,
    "wrongAnswers": [
      "Je rentre tout à l’heure (passé).",
      "Je rentre bientôt.",
      "Je rentre toujours."
    ]
  },
  {
    "id": "PB634",
    "fr": "Je suis parfois en retard.",
    "romaji": "Tokidoki chikoku desu.",
    "kana": "ときどき ちこく です。",
    "kanji": "時々遅刻です。",
    "course": 6,
    "wrongAnswers": [
      "Je suis toujours en retard.",
      "Je suis parfois à l’heure.",
      "Je suis souvent en avance."
    ]
  },
  {
    "id": "PB635",
    "fr": "Je suis toujours à l’heure.",
    "romaji": "Itsumo jikan doori desu.",
    "kana": "いつも じかんどおり です。",
    "kanji": "いつも時間どおりです。",
    "course": 6,
    "wrongAnswers": [
      "Je suis parfois à l’heure.",
      "Je suis toujours en retard.",
      "Je suis bientôt à l’heure."
    ]
  },
  {
    "id": "PB636",
    "fr": "Le réveil est dans la chambre.",
    "romaji": "Mezamashi wa heya ni arimasu.",
    "kana": "めざましは へやに あります。",
    "kanji": "目覚ましは部屋にあります。",
    "course": 6,
    "wrongAnswers": [
      "La montre est dans la chambre.",
      "Le réveil est dans le sac.",
      "Le réveil n’est pas dans la chambre."
    ]
  },
  {
    "id": "PB637",
    "fr": "La montre est dans le sac.",
    "romaji": "Tokei wa kaban ni arimasu.",
    "kana": "とけいは かばんに あります。",
    "kanji": "時計はかばんにあります。",
    "course": 6,
    "wrongAnswers": [
      "La clé est dans le sac.",
      "La montre est dans la chambre.",
      "La montre n’est pas dans le sac."
    ]
  },
  {
    "id": "PB638",
    "fr": "Le vélo est dans le parc.",
    "romaji": "Jitensha wa kouen ni arimasu.",
    "kana": "じてんしゃは こうえんに あります。",
    "kanji": "自転車は公園にあります。",
    "course": 6,
    "wrongAnswers": [
      "La voiture est dans le parc.",
      "Le vélo est dans le magasin.",
      "Le vélo n’est pas dans le parc."
    ]
  },
  {
    "id": "PB639",
    "fr": "Le chien n’est pas dans la chambre.",
    "romaji": "Inu wa heya ni imasen.",
    "kana": "いぬは へやに いません。",
    "kanji": "犬は部屋にいません。",
    "course": 6,
    "wrongAnswers": [
      "Le chien est dans la chambre.",
      "Le chat n’est pas dans la chambre.",
      "Le chien n’est pas dans la maison."
    ]
  },
  {
    "id": "PB640",
    "fr": "Il y a de l’eau dans le réfrigérateur.",
    "romaji": "Reizouko ni mizu ga arimasu.",
    "kana": "れいぞうこに みずが あります。",
    "kanji": "冷蔵庫に水があります。",
    "course": 6,
    "wrongAnswers": [
      "Il y a des médicaments dans le réfrigérateur.",
      "Il y a de l’eau dans le sac.",
      "Il n’y a pas d’eau dans le réfrigérateur."
    ]
  },
  {
    "id": "PB641",
    "fr": "Il y a un chat dans le parc.",
    "romaji": "Kouen ni neko ga imasu.",
    "kana": "こうえんに ねこが います。",
    "kanji": "公園に猫がいます。",
    "course": 6,
    "wrongAnswers": [
      "Il y a un chien dans le parc.",
      "Le chat est dans le parc.",
      "Il n’y a pas de chat dans le parc."
    ]
  },
  {
    "id": "PB642",
    "fr": "Il n’y a pas de livre sur le bureau.",
    "romaji": "Tsukue ni hon ga arimasen.",
    "kana": "つくえに ほんが ありません。",
    "kanji": "机に本がありません。",
    "course": 6,
    "wrongAnswers": [
      "Il y a un livre sur le bureau.",
      "Il n’y a pas de clé sur le bureau.",
      "Il n’y a pas de livre dans le sac."
    ]
  },
  {
    "id": "PB643",
    "fr": "Sakura a une petite sœur.",
    "romaji": "Sakura wa imouto ga imasu.",
    "kana": "さくらは いもうとが います。",
    "kanji": "さくらは妹がいます。",
    "course": 6,
    "wrongAnswers": [
      "Sakura a un grand frère.",
      "Sakura n’a pas de petite sœur.",
      "Sakura est avec sa petite sœur."
    ]
  },
  {
    "id": "PB644",
    "fr": "Sakura n'a pas d'argent.",
    "romaji": "Sakura wa okane ga arimasen.",
    "kana": "さくらは おかねが ありません。",
    "kanji": "さくらはお金がありません。",
    "course": 6,
    "wrongAnswers": [
      "Sakura a de l'argent.",
      "Naruto n'a pas d'argent.",
      "Sakura n'a pas de médicaments."
    ]
  },
  {
    "id": "PB645",
    "fr": "Kakashi a un téléphone portable.",
    "romaji": "Kakashi wa keitai ga arimasu.",
    "kana": "カカシは けいたいが あります。",
    "kanji": "カカシは携帯があります。",
    "course": 6,
    "wrongAnswers": [
      "Kakashi a un vélo.",
      "Kakashi n’a pas de téléphone portable.",
      "Naruto a un téléphone portable."
    ]
  },
  {
    "id": "PB646",
    "fr": "Il y a un train là-bas.",
    "romaji": "Asoko ni densha ga arimasu.",
    "kana": "あそこに でんしゃが あります。",
    "kanji": "あそこに電車があります。",
    "course": 6,
    "wrongAnswers": [
      "Il y a un train ici.",
      "Il y a un konbini là-bas.",
      "Il n’y a pas de train là-bas."
    ]
  },
  {
    "id": "PB647",
    "fr": "Il y a un chat dans la chambre.",
    "romaji": "Heya ni neko ga imasu.",
    "kana": "へやに ねこが います。",
    "kanji": "部屋に猫がいます。",
    "course": 6,
    "wrongAnswers": [
      "Le chat est dans la chambre.",
      "Il y a un chien dans la chambre.",
      "Il n’y a pas de chat dans la chambre."
    ]
  },
  {
    "id": "PB648",
    "fr": "Sasuke n’a pas d’amis.",
    "romaji": "Sasuke wa tomodachi ga imasen.",
    "kana": "さすけは ともだちが いません。",
    "kanji": "さすけは友達がいません。",
    "course": 6,
    "wrongAnswers": [
      "Sasuke a des amis.",
      "Naruto n’a pas d’amis.",
      "Sasuke n’a pas de petite sœur."
    ]
  },
  {
    "id": "PB649",
    "fr": "Il y a un magasin dans la ville.",
    "romaji": "Machi ni mise ga arimasu.",
    "kana": "まちに みせが あります。",
    "kanji": "町に店があります。",
    "course": 6,
    "wrongAnswers": [
      "Il y a une école dans la ville.",
      "Le magasin est dans la ville.",
      "Il n’y a pas de magasin dans la ville."
    ]
  },
  {
    "id": "PB650",
    "fr": "Il n’y a pas de personne dans le magasin.",
    "romaji": "Mise ni hito ga imasen.",
    "kana": "みせに ひとが いません。",
    "kanji": "店に人がいません。",
    "course": 6,
    "wrongAnswers": [
      "Il y a une personne dans le magasin.",
      "Il n’y a pas de chat dans le magasin.",
      "Il n’y a pas de personne dans la ville."
    ]
  },
  {
    "id": "PB7001",
    "fr": "Le livre est sur le bureau.",
    "romaji": "hon wa tsukue no ue ni arimasu.",
    "kana": "ほんは つくえの うえに あります。",
    "kanji": "本は机の上にあります。",
    "course": 7,
    "wrongAnswers": [
      "Le livre est sous le bureau.",
      "Le livre est à droite du bureau.",
      "Le livre est devant le bureau."
    ]
  },
  {
    "id": "PB7002",
    "fr": "Le chat est sous la chaise.",
    "romaji": "neko wa isu no shita ni imasu.",
    "kana": "ねこは いすの したに います。",
    "kanji": "猫は椅子の下にいます。",
    "course": 7,
    "wrongAnswers": [
      "Le chat est à droite de la chaise.",
      "Le chat est devant la chaise.",
      "Le chat est derrière la chaise."
    ]
  },
  {
    "id": "PB7003",
    "fr": "Le konbini est à droite de la gare.",
    "romaji": "konbini wa eki no migi ni arimasu.",
    "kana": "コンビニは えきの みぎに あります。",
    "kanji": "コンビニは駅の右にあります。",
    "course": 7,
    "wrongAnswers": [
      "Le konbini est à gauche de la gare.",
      "Le konbini est devant la gare.",
      "Le konbini est derrière la gare."
    ]
  },
  {
    "id": "PB7004",
    "fr": "La banque est à gauche du konbini.",
    "romaji": "ginkou wa konbini no hidari ni arimasu.",
    "kana": "ぎんこうは コンビニの ひだりに あります。",
    "kanji": "銀行はコンビニの左にあります。",
    "course": 7,
    "wrongAnswers": [
      "Le konbini est à gauche de la banque.",
      "La banque est à droite du konbini.",
      "La banque est devant le konbini."
    ]
  },
  {
    "id": "PB7005",
    "fr": "Sasuke est derrière l'arbre.",
    "romaji": "Sasuke wa ki no ushiro ni imasu.",
    "kana": "さすけは きの うしろに います。",
    "kanji": "サスケは木の後ろにいます。",
    "course": 7,
    "wrongAnswers": [
      "Sasuke est à droite de l'arbre.",
      "Sasuke est devant l'arbre.",
      "Sasuke est dans l'arbre."
    ]
  },
  {
    "id": "PB7006",
    "fr": "L'enfant est dans la chambre.",
    "romaji": "kodomo wa heya no naka ni imasu.",
    "kana": "こどもは へやの なかに います。",
    "kanji": "子供は部屋の中にいます。",
    "course": 7,
    "wrongAnswers": [
      "L'enfant est à droite de la chambre.",
      "L'enfant est devant la chambre.",
      "L'enfant est derrière la chambre."
    ]
  },
  {
    "id": "PB7007",
    "fr": "Le supermarché est à gauche de la gare.",
    "romaji": "suupaa wa eki no hidari ni arimasu.",
    "kana": "スーパーは えきの ひだりに あります。",
    "kanji": "スーパーは駅の左にあります。",
    "course": 7,
    "wrongAnswers": [
      "Le supermarché est à droite de la gare.",
      "Le supermarché est devant la gare.",
      "Le supermarché est derrière la gare."
    ]
  },
  {
    "id": "PB7008",
    "fr": "La clé est dans le sac.",
    "romaji": "kagi wa kaban no naka ni arimasu.",
    "kana": "かぎは かばんの なかに あります。",
    "kanji": "鍵は鞄の中にあります。",
    "course": 7,
    "wrongAnswers": [
      "La clé est sur le sac.",
      "La clé est à droite du sac.",
      "La clé est devant le sac."
    ]
  },
  {
    "id": "PB7009",
    "fr": "La banque est devant la gare.",
    "romaji": "ginkou wa eki no mae ni arimasu.",
    "kana": "ぎんこうは えきの まえに あります。",
    "kanji": "銀行は駅の前にあります。",
    "course": 7,
    "wrongAnswers": [
      "La banque est à droite de la gare.",
      "La banque est derrière la gare.",
      "La banque est dans la gare."
    ]
  },
  {
    "id": "PB7010",
    "fr": "Le chien est derrière la maison.",
    "romaji": "inu wa ie no ushiro ni imasu.",
    "kana": "いぬは いえの うしろに います。",
    "kanji": "犬は家の後ろにいます。",
    "course": 7,
    "wrongAnswers": [
      "Le chien est à droite de la maison.",
      "Le chien est devant la maison.",
      "Le chien est dans la maison."
    ]
  },
  {
    "id": "PB7011",
    "fr": "L'argent est dans le sac.",
    "romaji": "okane wa kaban no naka ni arimasu.",
    "kana": "おかねは かばんの なかに あります。",
    "kanji": "お金は鞄の中にあります。",
    "course": 7,
    "wrongAnswers": [
      "L'argent est sous le sac.",
      "L'argent est à droite du sac.",
      "L'argent est devant le sac."
    ]
  },
  {
    "id": "PB7012",
    "fr": "Naruto est devant l'école.",
    "romaji": "Naruto wa gakkou no mae ni imasu.",
    "kana": "なるとは がっこうの まえに います。",
    "kanji": "ナルトは学校の前にいます。",
    "course": 7,
    "wrongAnswers": [
      "Naruto est à droite de l'école.",
      "Naruto est derrière l'école.",
      "Naruto est dans l'école."
    ]
  },
  {
    "id": "PB7013",
    "fr": "La table est sur la chaise.",
    "romaji": "teeburu wa isu no ue ni arimasu.",
    "kana": "テーブルは いすの うえに あります。",
    "kanji": "テーブルは椅子の上にあります。",
    "course": 7,
    "wrongAnswers": [
      "La table est à droite de la chaise.",
      "La table est devant la chaise.",
      "La table est derrière la chaise."
    ]
  },
  {
    "id": "PB7014",
    "fr": "Le livre est sous le lit.",
    "romaji": "hon wa beddo no shita ni arimasu.",
    "kana": "ほんは ベッドの したに あります。",
    "kanji": "本はベッドの下にあります。",
    "course": 7,
    "wrongAnswers": [
      "Le livre est sur le lit.",
      "Le livre est à droite du lit.",
      "Le livre est devant le lit."
    ]
  },
  {
    "id": "PB7015",
    "fr": "Sakura est à droite de la gare.",
    "romaji": "Sakura wa eki no migi ni imasu.",
    "kana": "さくらは えきの みぎに います。",
    "kanji": "さくらは駅の右にいます。",
    "course": 7,
    "wrongAnswers": [
      "Sakura est à gauche de la gare.",
      "Sakura est devant la gare.",
      "Sakura est derrière la gare."
    ]
  },
  {
    "id": "PB7016",
    "fr": "L'ami est dans la chambre.",
    "romaji": "tomodachi wa heya no naka ni imasu.",
    "kana": "ともだちは へやの なかに います。",
    "kanji": "友達は部屋の中にいます。",
    "course": 7,
    "wrongAnswers": [
      "L'ami est à droite de la chambre.",
      "L'ami est devant la chambre.",
      "L'ami est derrière la chambre."
    ]
  },
  {
    "id": "PB7017",
    "fr": "La voiture est devant la maison.",
    "romaji": "kuruma wa ie no mae ni arimasu.",
    "kana": "くるまは いえの まえに あります。",
    "kanji": "車は家の前にあります。",
    "course": 7,
    "wrongAnswers": [
      "La voiture est à droite de la maison.",
      "La voiture est derrière la maison.",
      "La voiture est dans la maison."
    ]
  },
  {
    "id": "PB7018",
    "fr": "Nezuko est à gauche de l'arbre.",
    "romaji": "Nezuko wa ki no hidari ni imasu.",
    "kana": "ねずこは きの ひだりに います。",
    "kanji": "禰豆子は木の左にいます。",
    "course": 7,
    "wrongAnswers": [
      "Nezuko est à droite de l'arbre.",
      "Nezuko est devant l'arbre.",
      "Nezuko est derrière l'arbre."
    ]
  },
  {
    "id": "PB7019",
    "fr": "L'horloge est sur le bureau.",
    "romaji": "tokei wa tsukue no ue ni arimasu.",
    "kana": "とけいは つくえの うえに あります。",
    "kanji": "時計は机の上にあります。",
    "course": 7,
    "wrongAnswers": [
      "L'horloge est sous le bureau.",
      "L'horloge est à droite du bureau.",
      "L'horloge est devant le bureau."
    ]
  },
  {
    "id": "PB7020",
    "fr": "Le chat est derrière le lit.",
    "romaji": "neko wa beddo no ushiro ni imasu.",
    "kana": "ねこは ベッドの うしろに います。",
    "kanji": "猫はベッドの後ろにいます。",
    "course": 7,
    "wrongAnswers": [
      "Le chat est sous le lit.",
      "Le chat est à droite du lit.",
      "Le chat est devant le lit."
    ]
  },
  {
    "id": "PB7021",
    "fr": "Sasuke est dans la chambre.",
    "romaji": "Sasuke wa heya no naka ni imasu.",
    "kana": "さすけは へやの なかに います。",
    "kanji": "サスケは部屋の中にいます。",
    "course": 7,
    "wrongAnswers": [
      "Sasuke est à droite de la chambre.",
      "Sasuke est devant la chambre.",
      "Sasuke est derrière la chambre."
    ]
  },
  {
    "id": "PB7022",
    "fr": "Le sac est sous le bureau.",
    "romaji": "kaban wa tsukue no shita ni arimasu.",
    "kana": "かばんは つくえの したに あります。",
    "kanji": "鞄は机の下にあります。",
    "course": 7,
    "wrongAnswers": [
      "Le sac est sur le bureau.",
      "Le sac est à droite du bureau.",
      "Le sac est devant le bureau."
    ]
  },
  {
    "id": "PB7023",
    "fr": "Le parc est à droite de la gare.",
    "romaji": "kouen wa eki no migi ni arimasu.",
    "kana": "こうえんは えきの みぎに あります。",
    "kanji": "公園は駅の右にあります。",
    "course": 7,
    "wrongAnswers": [
      "Le parc est à gauche de la gare.",
      "Le parc est devant la gare.",
      "Le parc est derrière la gare."
    ]
  },
  {
    "id": "PB7024",
    "fr": "Le professeur est devant l'école.",
    "romaji": "sensei wa gakkou no mae ni imasu.",
    "kana": "せんせいは がっこうの まえに います。",
    "kanji": "先生は学校の前にいます。",
    "course": 7,
    "wrongAnswers": [
      "Le professeur est à droite de l'école.",
      "Le professeur est derrière l'école.",
      "Le professeur est dans l'école."
    ]
  },
  {
    "id": "PB7025",
    "fr": "Le vélo est derrière la maison.",
    "romaji": "jitensha wa ie no ushiro ni arimasu.",
    "kana": "じてんしゃは いえの うしろに あります。",
    "kanji": "自転車は家の後ろにあります。",
    "course": 7,
    "wrongAnswers": [
      "Le vélo est à droite de la maison.",
      "Le vélo est devant la maison.",
      "Le vélo est dans la maison."
    ]
  },
  {
    "id": "PB7026",
    "fr": "Le livre est dans le sac.",
    "romaji": "hon wa kaban no naka ni arimasu.",
    "kana": "ほんは かばんの なかに あります。",
    "kanji": "本は鞄の中にあります。",
    "course": 7,
    "wrongAnswers": [
      "Le livre est sous le sac.",
      "Le livre est à droite du sac.",
      "Le livre est devant le sac."
    ]
  },
  {
    "id": "PB7027",
    "fr": "Le chien est devant le parc.",
    "romaji": "inu wa kouen no mae ni imasu.",
    "kana": "いぬは こうえんの まえに います。",
    "kanji": "犬は公園の前にいます。",
    "course": 7,
    "wrongAnswers": [
      "Le chien est dans le parc.",
      "Le chien est à droite du parc.",
      "Le chien est derrière le parc."
    ]
  },
  {
    "id": "PB7028",
    "fr": "La fleur est sur le bureau.",
    "romaji": "hana wa tsukue no ue ni arimasu.",
    "kana": "はなは つくえの うえに あります。",
    "kanji": "花は机の上にあります。",
    "course": 7,
    "wrongAnswers": [
      "La fleur est sous le bureau.",
      "La fleur est à droite du bureau.",
      "La fleur est devant le bureau."
    ]
  },
  {
    "id": "PB7029",
    "fr": "Naruto est derrière l'arbre.",
    "romaji": "Naruto wa ki no ushiro ni imasu.",
    "kana": "なるとは きの うしろに います。",
    "kanji": "ナルトは木の後ろにいます。",
    "course": 7,
    "wrongAnswers": [
      "Naruto est à droite de l'arbre.",
      "Naruto est devant l'arbre.",
      "Naruto est dans l'arbre."
    ]
  },
  {
    "id": "PB7030",
    "fr": "Les chaussures sont sous la chaise.",
    "romaji": "kutsu wa isu no shita ni arimasu.",
    "kana": "くつは いすの したに あります。",
    "kanji": "靴は椅子の下にあります。",
    "course": 7,
    "wrongAnswers": [
      "Les chaussures sont à droite de la chaise.",
      "Les chaussures sont devant la chaise.",
      "Les chaussures sont derrière la chaise."
    ]
  },
  {
    "id": "PB7031",
    "fr": "Sakura est dans la chambre.",
    "romaji": "Sakura wa heya no naka ni imasu.",
    "kana": "さくらは へやの なかに います。",
    "kanji": "さくらは部屋の中にいます。",
    "course": 7,
    "wrongAnswers": [
      "Sakura est à droite de la chambre.",
      "Sakura est devant la chambre.",
      "Sakura est derrière la chambre."
    ]
  },
  {
    "id": "PB7032",
    "fr": "La gare est à gauche de la banque.",
    "romaji": "eki wa ginkou no hidari ni arimasu.",
    "kana": "えきは ぎんこうの ひだりに あります。",
    "kanji": "駅は銀行の左にあります。",
    "course": 7,
    "wrongAnswers": [
      "La gare est à droite de la banque.",
      "La gare est devant la banque.",
      "La gare est derrière la banque."
    ]
  },
  {
    "id": "PB7033",
    "fr": "La clé est sur la table.",
    "romaji": "kagi wa teeburu no ue ni arimasu.",
    "kana": "かぎは テーブルの うえに あります。",
    "kanji": "鍵はテーブルの上にあります。",
    "course": 7,
    "wrongAnswers": [
      "La clé est à droite de la table.",
      "La clé est devant la table.",
      "La clé est derrière la table."
    ]
  },
  {
    "id": "PB7034",
    "fr": "L'enfant est devant la maison.",
    "romaji": "kodomo wa ie no mae ni imasu.",
    "kana": "こどもは いえの まえに います。",
    "kanji": "子供は家の前にいます。",
    "course": 7,
    "wrongAnswers": [
      "L'enfant est à droite de la maison.",
      "L'enfant est derrière la maison.",
      "L'enfant est dans la maison."
    ]
  },
  {
    "id": "PB7035",
    "fr": "Le konbini est derrière la gare.",
    "romaji": "konbini wa eki no ushiro ni arimasu.",
    "kana": "コンビニは えきの うしろに あります。",
    "kanji": "コンビニは駅の後ろにあります。",
    "course": 7,
    "wrongAnswers": [
      "Le konbini est à droite de la gare.",
      "Le konbini est devant la gare.",
      "Le konbini est dans la gare."
    ]
  },
  {
    "id": "PB7036",
    "fr": "Je vais à la gare.",
    "romaji": "Eki ni ikimasu.",
    "kana": "えきに いきます。",
    "kanji": "駅に行きます。",
    "course": 7,
    "wrongAnswers": [
      "Je rentre à la gare.",
      "Je viens à la gare.",
      "Je vais à l'école."
    ]
  },
  {
    "id": "PB7037",
    "fr": "Sakura va à l'école.",
    "romaji": "Sakura wa gakkou ni ikimasu.",
    "kana": "さくらは がっこうに いきます。",
    "kanji": "さくらは学校に行きます。",
    "course": 7,
    "wrongAnswers": [
      "Sakura rentre à l'école.",
      "Sakura vient à l'école.",
      "Naruto va à l'école."
    ]
  },
  {
    "id": "PB7038",
    "fr": "Kakashi rentre au village.",
    "romaji": "Kakashi wa mura ni kaerimasu.",
    "kana": "カカシは むらに かえります。",
    "kanji": "カカシは村に帰ります。",
    "course": 7,
    "wrongAnswers": [
      "Kakashi va au village.",
      "Kakashi vient du village.",
      "Sasuke rentre au village."
    ]
  },
  {
    "id": "PB7039",
    "fr": "Mon ami vient chez moi.",
    "romaji": "Tomodachi wa uchi ni kimasu.",
    "kana": "ともだちは うちに きます。",
    "kanji": "友達は家に来ます。",
    "course": 7,
    "wrongAnswers": [
      "Mon ami va chez moi.",
      "Mon ami rentre chez lui.",
      "Sakura vient chez moi."
    ]
  },
  {
    "id": "PB7040",
    "fr": "Naruto entre dans le magasin.",
    "romaji": "Naruto wa mise ni hairimasu.",
    "kana": "なるとは みせに はいります。",
    "kanji": "ナルトは店に入ります。",
    "course": 7,
    "wrongAnswers": [
      "Naruto sort du magasin.",
      "Naruto va au magasin.",
      "Sasuke entre dans le magasin."
    ]
  },
  {
    "id": "PB7041",
    "fr": "Je monte dans le train.",
    "romaji": "Densha ni norimasu.",
    "kana": "でんしゃに のります。",
    "kanji": "電車に乗ります。",
    "course": 7,
    "wrongAnswers": [
      "Je descends du train.",
      "Je vais au train.",
      "Je monte dans le bus."
    ]
  },
  {
    "id": "PB7042",
    "fr": "Je me lève à 7 heures.",
    "romaji": "Shichi-ji ni okimasu.",
    "kana": "しちじに おきます。",
    "kanji": "七時に起きます。",
    "course": 7,
    "wrongAnswers": [
      "Je me lève à 8 heures.",
      "Je me couche à 7 heures.",
      "Je pars à 7 heures."
    ]
  },
  {
    "id": "PB7043",
    "fr": "J'étudie à 8 heures.",
    "romaji": "Hachi-ji ni benkyou shimasu.",
    "kana": "はちじに べんきょうします。",
    "kanji": "八時に勉強します。",
    "course": 7,
    "wrongAnswers": [
      "J'étudie à 7 heures.",
      "Je travaille à 8 heures.",
      "J'étudie à 8 heures demain."
    ]
  },
  {
    "id": "PB7044",
    "fr": "Je vais à Tokyo.",
    "romaji": "Toukyou ni ikimasu.",
    "kana": "とうきょうに いきます。",
    "kanji": "東京に行きます。",
    "course": 7,
    "wrongAnswers": [
      "Je viens de Tokyo.",
      "Je rentre à Tokyo.",
      "Je vais à Kyoto."
    ]
  },
  {
    "id": "PB7045",
    "fr": "Sakura vient à la gare.",
    "romaji": "Sakura wa eki ni kimasu.",
    "kana": "さくらは えきに きます。",
    "kanji": "さくらは駅に来ます。",
    "course": 7,
    "wrongAnswers": [
      "Sakura va à la gare.",
      "Sakura rentre à la gare.",
      "Naruto vient à la gare."
    ]
  },
  {
    "id": "PB7046",
    "fr": "Sakura va à la gare.",
    "romaji": "Sakura wa eki ni ikimasu.",
    "kana": "さくらは えきに いきます。",
    "kanji": "さくらは駅に行きます。",
    "course": 7,
    "wrongAnswers": [
      "Sakura est à la gare.",
      "Sakura rentre de la gare.",
      "Sakura va à l'école."
    ]
  },
  {
    "id": "PB7047",
    "fr": "Le professeur va à l'école mardi.",
    "romaji": "Kayoubi ni sensei wa gakkou ni ikimasu.",
    "kana": "かようびに せんせいは がっこうに いきます。",
    "kanji": "火曜日に先生は学校に行きます。",
    "course": 7,
    "wrongAnswers": [
      "Le professeur va à l'école jeudi.",
      "Le professeur vient à l'école mardi.",
      "L'élève va à l'école mardi."
    ]
  },
  {
    "id": "PB7048",
    "fr": "Je vais à la banque à 9 heures.",
    "romaji": "Ku-ji ni ginkou ni ikimasu.",
    "kana": "くじに ぎんこうに いきます。",
    "kanji": "九時に銀行に行きます。",
    "course": 7,
    "wrongAnswers": [
      "Je vais à la banque à 8 heures.",
      "Je rentre de la banque à 9 heures.",
      "Je vais à la gare à 9 heures."
    ]
  },
  {
    "id": "PB7049",
    "fr": "Aujourd'hui, je vais à l'école.",
    "romaji": "Kyou, gakkou ni ikimasu.",
    "kana": "きょう、がっこうに いきます。",
    "kanji": "今日、学校に行きます。",
    "course": 7,
    "wrongAnswers": [
      "Aujourd'hui, je viens à l'école.",
      "Demain, je vais à l'école.",
      "Tous les jours, je vais à l'école."
    ]
  },
  {
    "id": "PB7050",
    "fr": "Tous les jours, je vais à la gare.",
    "romaji": "Mainichi, eki ni ikimasu.",
    "kana": "まいにち、えきに いきます。",
    "kanji": "毎日、駅に行きます。",
    "course": 7,
    "wrongAnswers": [
      "Aujourd'hui, je vais à la gare.",
      "Tous les jours, je viens de la gare.",
      "Tous les jours, je vais à l'école."
    ]
  },
  {
    "id": "PB7051",
    "fr": "À 6 h 30, Gojo est dans le magasin.",
    "romaji": "Gojo wa rokuji han ni mise ni imasu.",
    "kana": "ごじょうは ろくじはんに みせに います。",
    "kanji": "五条は六時半に店にいます。",
    "course": 7,
    "wrongAnswers": [
      "À 6 h 30, Gojo va au magasin.",
      "À 7 h 30, Gojo est dans le magasin.",
      "À 6 h 30, Gojo est à la gare."
    ]
  },
  {
    "id": "PB7052",
    "fr": "Itadori va faire les courses.",
    "romaji": "Itadori wa kaimono ni ikimasu.",
    "kana": "いたどりは かいものに いきます。",
    "kanji": "虎杖は買い物に行きます。",
    "course": 7,
    "wrongAnswers": [
      "Itadori rentre des courses.",
      "Itadori va à l'école.",
      "Itadori vient faire les courses."
    ]
  },
  {
    "id": "PB7053",
    "fr": "La banque est derrière la gare.",
    "romaji": "Ginkou wa eki no ushiro ni arimasu.",
    "kana": "ぎんこうは えきの うしろに あります。",
    "kanji": "銀行は駅の後ろにあります。",
    "course": 7,
    "wrongAnswers": [
      "La banque est devant la gare.",
      "La banque est à droite de la gare.",
      "La gare est derrière la banque."
    ]
  },
  {
    "id": "PB7054",
    "fr": "Aujourd'hui, où Goku rentre-t-il ?",
    "romaji": "Kyou, Goku wa doko ni kaerimasu ka.",
    "kana": "きょう、ごくうは どこに かえりますか。",
    "kanji": "今日、悟空はどこに帰りますか。",
    "course": 7,
    "wrongAnswers": [
      "Aujourd'hui, où Goku va-t-il ?",
      "Demain, où Goku rentre-t-il ?",
      "Aujourd'hui, où Goku se trouve-t-il ?"
    ]
  },
  {
    "id": "PB7055",
    "fr": "Inosuke ne vient pas à Osaka.",
    "romaji": "Inosuke wa Oosaka ni kimasen.",
    "kana": "いのすけは おおさかに きません。",
    "kanji": "伊之助は大阪に来ません。",
    "course": 7,
    "wrongAnswers": [
      "Inosuke vient à Osaka.",
      "Inosuke ne va pas à Osaka.",
      "Inosuke rentre d'Osaka."
    ]
  },
  {
    "id": "PB7056",
    "fr": "Il n'y a pas de train dans la ville d'Inosuke.",
    "romaji": "Inosuke no machi ni densha ga arimasen.",
    "kana": "いのすけの まちに でんしゃが ありません。",
    "kanji": "伊之助の町に電車がありません。",
    "course": 7,
    "wrongAnswers": [
      "Il y a un train dans la ville d'Inosuke.",
      "Il n'y a pas de gare dans la ville d'Inosuke.",
      "Le train est dans la ville d'Inosuke."
    ]
  },
  {
    "id": "PB7057",
    "fr": "L'ami de Jiraya ne me donne pas de manga.",
    "romaji": "Jiraiya no tomodachi wa watashi ni manga o agemasen.",
    "kana": "じらいやの ともだちは わたしに まんがを あげません。",
    "kanji": "自来也の友達は私に漫画をあげません。",
    "course": 7,
    "wrongAnswers": [
      "L'ami de Jiraya me donne un manga.",
      "Je ne donne pas de manga à l'ami de Jiraya.",
      "L'ami de Jiraya ne lit pas de manga."
    ]
  },
  {
    "id": "PB7058",
    "fr": "À 7 h 43, je n'entre pas dans le magasin de chaussures.",
    "romaji": "Shichiji yonjuusanpun ni, kutsuya ni hairimasen.",
    "kana": "しちじ よんじゅうさんぷんに、くつやに はいりません。",
    "kanji": "七時四十三分に、靴屋に入りません。",
    "course": 7,
    "wrongAnswers": [
      "À 7 h 43, j'entre dans le magasin de chaussures.",
      "À 7 h 34, je n'entre pas dans le magasin de chaussures.",
      "À 7 h 43, je ne sors pas du magasin de chaussures."
    ]
  },
  {
    "id": "PB7059",
    "fr": "Un autre magasin est à gauche de la gare.",
    "romaji": "Betsu no mise wa eki no hidari ni arimasu.",
    "kana": "べつの みせは えきの ひだりに あります。",
    "kanji": "別の店は駅の左にあります。",
    "course": 7,
    "wrongAnswers": [
      "Un autre magasin est à droite de la gare.",
      "La gare est à gauche d'un autre magasin.",
      "Un autre magasin est devant la gare."
    ]
  },
  {
    "id": "PB7060",
    "fr": "J'étudie à l'école.",
    "romaji": "Gakkou de benkyou shimasu.",
    "kana": "がっこうで べんきょうします。",
    "kanji": "学校で勉強します。",
    "course": 7,
    "wrongAnswers": [
      "Je vais à l'école.",
      "Je suis à l'école.",
      "Je rentre de l'école."
    ]
  },
  {
    "id": "PB7061",
    "fr": "Je fais les courses au konbini.",
    "romaji": "Konbini de kaimono shimasu.",
    "kana": "コンビニで かいものします。",
    "kanji": "コンビニで買い物します。",
    "course": 7,
    "wrongAnswers": [
      "Je vais au konbini pour faire les courses.",
      "Je fais les courses à la gare.",
      "Je rentre du konbini."
    ]
  },
  {
    "id": "PB7062",
    "fr": "Je mange au magasin.",
    "romaji": "Mise de tabemasu.",
    "kana": "みせで たべます。",
    "kanji": "店で食べます。",
    "course": 7,
    "wrongAnswers": [
      "Je vais au magasin pour manger.",
      "Je mange dans le train.",
      "Je suis dans le magasin."
    ]
  },
  {
    "id": "PB7063",
    "fr": "Je lis un manga à la maison.",
    "romaji": "Uchi de manga o yomimasu.",
    "kana": "うちで まんがを よみます。",
    "kanji": "家で漫画を読みます。",
    "course": 7,
    "wrongAnswers": [
      "Je vais à la maison pour lire un manga.",
      "Je lis un manga dans le magasin.",
      "Je donne un manga à la maison."
    ]
  },
  {
    "id": "PB8001",
    "fr": "Naruto mange des ramens au restaurant.",
    "romaji": "Naruto wa resutoran de raamen o taberu.",
    "kana": "なるとは レストランで ラーメンを たべる。",
    "kanji": "なるとはレストランでラーメンを食べる。",
    "course": 8,
    "wrongAnswers": [
      "Naruto va au restaurant.",
      "Naruto mange des ramens à la maison.",
      "Naruto est dans le restaurant."
    ]
  },
  {
    "id": "PB8002",
    "fr": "Sakura travaille à l'hôpital.",
    "romaji": "Sakura wa byouin de hatarakimasu.",
    "kana": "さくらは びょういんで はたらきます。",
    "kanji": "さくらは病院で働きます。",
    "course": 8,
    "wrongAnswers": [
      "Sakura va à l'hôpital.",
      "Sakura est à l'hôpital.",
      "Sakura travaille à l'école."
    ]
  },
  {
    "id": "PB8003",
    "fr": "Kakashi lit un livre dans le parc.",
    "romaji": "Kakashi wa kouen de hon o yomimasu.",
    "kana": "カカシは こうえんで ほんを よみます。",
    "kanji": "カカシは公園で本を読みます。",
    "course": 8,
    "wrongAnswers": [
      "Kakashi lit un livre à la maison.",
      "Kakashi va au parc.",
      "Kakashi achète un livre dans le parc."
    ]
  },
  {
    "id": "PB8004",
    "fr": "Inosuke se bat dans la montagne.",
    "romaji": "Inosuke wa yama de tatakaimasu.",
    "kana": "いのすけは やまで たたかいます。",
    "kanji": "いのすけは山で戦います。",
    "course": 8,
    "wrongAnswers": [
      "Inosuke rentre à la montagne.",
      "Inosuke dort dans la montagne.",
      "Inosuke se bat dans la rivière."
    ]
  },
  {
    "id": "PB8005",
    "fr": "J'étudie le japonais à la maison.",
    "romaji": "Ie de nihongo o benkyou shimasu.",
    "kana": "いえで にほんごを べんきょうします。",
    "kanji": "家で日本語を勉強します。",
    "course": 8,
    "wrongAnswers": [
      "J'étudie le japonais à l'école.",
      "Je rentre à la maison.",
      "Je suis à la maison."
    ]
  },
  {
    "id": "PB8006",
    "fr": "Tanjiro boit de l'eau à la rivière.",
    "romaji": "Tanjirou wa kawa de mizu o nomimasu.",
    "kana": "たんじろうは かわで みずを のみます。",
    "kanji": "たんじろうは川で水を飲みます。",
    "course": 8,
    "wrongAnswers": [
      "Tanjiro boit de l'eau à la maison.",
      "Tanjiro va à la rivière.",
      "Tanjiro mange du poisson à la rivière."
    ]
  },
  {
    "id": "PB8007",
    "fr": "Je mange au restaurant.",
    "romaji": "Resutoran de tabemasu.",
    "kana": "レストランで たべます。",
    "kanji": "レストランで食べます。",
    "course": 8,
    "wrongAnswers": [
      "Je vais au restaurant.",
      "Je suis au restaurant.",
      "Je mange à la maison."
    ]
  },
  {
    "id": "PB8008",
    "fr": "Je bois du café à la maison.",
    "romaji": "Uchi de koohii o nomimasu.",
    "kana": "うちで コーヒーを のみます。",
    "kanji": "家でコーヒーを飲みます。",
    "course": 8,
    "wrongAnswers": [
      "Je bois du café au restaurant.",
      "Je rentre à la maison.",
      "Je bois de l'eau à la maison."
    ]
  },
  {
    "id": "PB8009",
    "fr": "Je regarde souvent des animés à la maison.",
    "romaji": "Uchi de anime o yoku mimasu.",
    "kana": "うちで アニメを よく みます。",
    "kanji": "家でアニメをよく見ます。",
    "course": 8,
    "wrongAnswers": [
      "Je ne regarde jamais d'animés à la maison.",
      "Je regarde souvent des animés à l'école.",
      "Je vais souvent à la maison."
    ]
  },
  {
    "id": "PB8010",
    "fr": "Je travaille à Tokyo.",
    "romaji": "Toukyou de hatarakimasu.",
    "kana": "とうきょうで はたらきます。",
    "kanji": "東京で働きます。",
    "course": 8,
    "wrongAnswers": [
      "Je vais à Tokyo.",
      "Je suis à Tokyo.",
      "Je travaille à Osaka."
    ]
  },
  {
    "id": "PB8011",
    "fr": "Je vais à l'hôpital.",
    "romaji": "Byouin ni ikimasu.",
    "kana": "びょういんに いきます。",
    "kanji": "病院に行きます。",
    "course": 8,
    "wrongAnswers": [
      "Je travaille à l'hôpital.",
      "Je suis à l'hôpital.",
      "Je vais à l'école."
    ]
  },
  {
    "id": "PB8012",
    "fr": "Je vais à l'école.",
    "romaji": "Watashi wa gakkou ni ikimasu.",
    "kana": "わたしは がっこうに いきます。",
    "kanji": "私は学校に行きます。",
    "course": 8,
    "wrongAnswers": [
      "J'étudie à l'école.",
      "Je suis à l'école.",
      "Je rentre de l'école."
    ]
  },
  {
    "id": "PB8013",
    "fr": "Je suis à l'école.",
    "romaji": "Gakkou ni imasu.",
    "kana": "がっこうに います。",
    "kanji": "学校にいます。",
    "course": 8,
    "wrongAnswers": [
      "J'étudie à l'école.",
      "Je vais à l'école.",
      "Je suis à la maison."
    ]
  },
  {
    "id": "PB8014",
    "fr": "Le chat est dans le parc.",
    "romaji": "Neko wa kouen ni imasu.",
    "kana": "ねこは こうえんに います。",
    "kanji": "猫は公園にいます。",
    "course": 8,
    "wrongAnswers": [
      "Le chat est dans la montagne.",
      "Le chat va au parc.",
      "Le chat est à l'hôpital."
    ]
  },
  {
    "id": "PB8015",
    "fr": "Je lis un livre au parc.",
    "romaji": "Kouen de hon o yomimasu.",
    "kana": "こうえんで ほんを よみます。",
    "kanji": "公園で本を読みます。",
    "course": 8,
    "wrongAnswers": [
      "Je lis un livre à la maison.",
      "Je suis au parc.",
      "Je lis un manga au parc."
    ]
  },
  {
    "id": "PB8016",
    "fr": "Tanjiro rentre à la montagne.",
    "romaji": "Tanjirou wa yama ni kaerimasu.",
    "kana": "たんじろうは やまに かえります。",
    "kanji": "たんじろうは山に帰ります。",
    "course": 8,
    "wrongAnswers": [
      "Tanjiro se bat dans la montagne.",
      "Tanjiro est dans la montagne.",
      "Tanjiro rentre à la rivière."
    ]
  },
  {
    "id": "PB8017",
    "fr": "Ces ramens sont vraiment délicieux.",
    "romaji": "Kono raamen wa totemo oishii desu.",
    "kana": "この ラーメンは とても おいしい です。",
    "kanji": "このラーメンはとても美味しいです。",
    "course": 8,
    "wrongAnswers": [
      "Ces ramens ne sont pas très bons.",
      "Ces ramens sont chers.",
      "Ces ramens sont vraiment chers."
    ]
  },
  {
    "id": "PB8018",
    "fr": "Sasuke est très fort.",
    "romaji": "Sasuke wa totemo tsuyoi desu.",
    "kana": "さすけは とても つよい です。",
    "kanji": "さすけはとても強いです。",
    "course": 8,
    "wrongAnswers": [
      "Sasuke n'est pas très fort.",
      "Sasuke est très gentil.",
      "Sasuke est très grand."
    ]
  },
  {
    "id": "PB8019",
    "fr": "Le japonais est très difficile.",
    "romaji": "Nihongo wa totemo muzukashii desu.",
    "kana": "にほんごは とても むずかしい です。",
    "kanji": "日本語はとても難しいです。",
    "course": 8,
    "wrongAnswers": [
      "Le japonais n'est pas très difficile.",
      "Le japonais est très facile.",
      "Je ne comprends pas du tout le japonais."
    ]
  },
  {
    "id": "PB8020",
    "fr": "Ces ramens ne sont pas très bons.",
    "romaji": "Kono raamen wa amari oishikunai desu.",
    "kana": "この ラーメンは あまり おいしくない です。",
    "kanji": "このラーメンはあまり美味しくないです。",
    "course": 8,
    "wrongAnswers": [
      "Ces ramens sont vraiment délicieux.",
      "Ces ramens ne sont pas du tout bons.",
      "Ces ramens ne sont pas très chers."
    ]
  },
  {
    "id": "PB8021",
    "fr": "Je n'aime pas tellement le poisson.",
    "romaji": "Sakana ga amari suki ja nai.",
    "kana": "さかなが あまり すきじゃない。",
    "kanji": "魚があまり好きじゃない。",
    "course": 8,
    "wrongAnswers": [
      "J'aime beaucoup le poisson.",
      "Je déteste le poisson.",
      "Je ne mange pas de poisson."
    ]
  },
  {
    "id": "PB8022",
    "fr": "Je ne bois pas beaucoup de café.",
    "romaji": "Koohii o amari nomimasen.",
    "kana": "コーヒーを あまり のみません。",
    "kanji": "コーヒーをあまり飲みません。",
    "course": 8,
    "wrongAnswers": [
      "Je bois beaucoup de café.",
      "Je ne bois pas du tout de café.",
      "Je bois souvent du café."
    ]
  },
  {
    "id": "PB8023",
    "fr": "Naruto mange souvent des ramens.",
    "romaji": "Naruto wa raamen o yoku tabemasu.",
    "kana": "なるとは ラーメンを よく たべます。",
    "kanji": "なるとはラーメンをよく食べます。",
    "course": 8,
    "wrongAnswers": [
      "Naruto mange rarement des ramens.",
      "Naruto ne mange pas souvent de ramens.",
      "Naruto mange tous les ramens."
    ]
  },
  {
    "id": "PB8024",
    "fr": "Je ne comprends pas bien le japonais.",
    "romaji": "Nihongo ga yoku wakarimasen.",
    "kana": "にほんごが よく わかりません。",
    "kanji": "日本語がよく分かりません。",
    "course": 8,
    "wrongAnswers": [
      "Je ne comprends pas du tout le japonais.",
      "Je comprends très bien le japonais.",
      "J'étudie souvent le japonais."
    ]
  },
  {
    "id": "PB8025",
    "fr": "Je regarde souvent des animés.",
    "romaji": "Anime o yoku mimasu.",
    "kana": "アニメを よく みます。",
    "kanji": "アニメをよく見ます。",
    "course": 8,
    "wrongAnswers": [
      "Je ne regarde pas d'animés.",
      "Je regarde tous les animés.",
      "Je regarde beaucoup de films."
    ]
  },
  {
    "id": "PB8026",
    "fr": "Naruto mange beaucoup.",
    "romaji": "Naruto wa ippai tabemasu.",
    "kana": "なるとは いっぱい たべます。",
    "kanji": "なるとはいっぱい食べます。",
    "course": 8,
    "wrongAnswers": [
      "Naruto mange souvent.",
      "Naruto ne mange pas beaucoup.",
      "Naruto mange tout."
    ]
  },
  {
    "id": "PB8027",
    "fr": "Il y a plein de monde dans le magasin.",
    "romaji": "Mise ni hito ga ippai imasu.",
    "kana": "みせに ひとが いっぱい います。",
    "kanji": "店に人がいっぱいいます。",
    "course": 8,
    "wrongAnswers": [
      "Il n'y a personne dans le magasin.",
      "Il y a un chat dans le magasin.",
      "Il y a peu de monde dans le magasin."
    ]
  },
  {
    "id": "PB8028",
    "fr": "Je bois beaucoup d'eau.",
    "romaji": "Mizu o ippai nomimasu.",
    "kana": "みずを いっぱい のみます。",
    "kanji": "水をいっぱい飲みます。",
    "course": 8,
    "wrongAnswers": [
      "Je ne bois pas beaucoup d'eau.",
      "Je bois toute l'eau.",
      "Je bois souvent du café."
    ]
  },
  {
    "id": "PB8029",
    "fr": "Je ne comprends pas du tout le japonais.",
    "romaji": "Nihongo ga zenzen wakarimasen.",
    "kana": "にほんごが ぜんぜん わかりません。",
    "kanji": "日本語が全然分かりません。",
    "course": 8,
    "wrongAnswers": [
      "Je ne comprends pas bien le japonais.",
      "Je comprends tout en japonais.",
      "Je n'étudie pas le japonais."
    ]
  },
  {
    "id": "PB8030",
    "fr": "Ce film n'est pas du tout intéressant.",
    "romaji": "Kono eiga wa zenzen omoshirokunai desu.",
    "kana": "この えいがは ぜんぜん おもしろくない です。",
    "kanji": "この映画は全然面白くないです。",
    "course": 8,
    "wrongAnswers": [
      "Ce film n'est pas très intéressant.",
      "Ce film est très intéressant.",
      "Je ne regarde pas ce film."
    ]
  },
  {
    "id": "PB8031",
    "fr": "Sasuke ne sourit pas du tout.",
    "romaji": "Sasuke wa zenzen waraimasen.",
    "kana": "さすけは ぜんぜん わらいません。",
    "kanji": "さすけは全然笑いません。",
    "course": 8,
    "wrongAnswers": [
      "Sasuke sourit souvent.",
      "Sasuke ne sourit pas beaucoup.",
      "Sasuke ne parle pas du tout."
    ]
  },
  {
    "id": "PB8032",
    "fr": "Je mange tous les ramens.",
    "romaji": "Raamen o zenbu tabemasu.",
    "kana": "ラーメンを ぜんぶ たべます。",
    "kanji": "ラーメンを全部食べます。",
    "course": 8,
    "wrongAnswers": [
      "Je mange beaucoup de ramens.",
      "Je ne mange pas de ramens.",
      "Je mange souvent des ramens."
    ]
  },
  {
    "id": "PB8033",
    "fr": "Je fais tous mes devoirs.",
    "romaji": "Shukudai o zenbu shimasu.",
    "kana": "しゅくだいを ぜんぶ します。",
    "kanji": "宿題を全部します。",
    "course": 8,
    "wrongAnswers": [
      "Je fais souvent mes devoirs.",
      "Je ne fais pas du tout mes devoirs.",
      "Je fais mes devoirs à la maison."
    ]
  },
  {
    "id": "PB8034",
    "fr": "C'est combien en tout ?",
    "romaji": "Zenbu de ikura desu ka?",
    "kana": "ぜんぶで いくら ですか。",
    "kanji": "全部でいくらですか。",
    "course": 8,
    "wrongAnswers": [
      "C'est combien l'unité ?",
      "Il y en a combien en tout ?",
      "Tout est cher."
    ]
  },
  {
    "id": "PB8035",
    "fr": "Sanji aime manger.",
    "romaji": "Sanji wa taberu no ga suki da.",
    "kana": "サンジは たべるのが すき だ。",
    "kanji": "サンジは食べるのが好きだ。",
    "course": 8,
    "wrongAnswers": [
      "Sanji n'aime pas manger.",
      "Sanji aime les ramens.",
      "Sanji adore manger."
    ]
  },
  {
    "id": "PB8036",
    "fr": "Zoro aime dormir.",
    "romaji": "Zoro wa neru no ga suki da.",
    "kana": "ゾロは ねるのが すき だ。",
    "kanji": "ゾロは寝るのが好きだ。",
    "course": 8,
    "wrongAnswers": [
      "Zoro déteste dormir.",
      "Zoro aime manger.",
      "Zoro aime nager."
    ]
  },
  {
    "id": "PB8037",
    "fr": "Luffy aime manger de la viande.",
    "romaji": "Rufi wa niku o taberu no ga suki da.",
    "kana": "ルフィは にくを たべるのが すき だ。",
    "kanji": "ルフィは肉を食べるのが好きだ。",
    "course": 8,
    "wrongAnswers": [
      "Luffy n'aime pas la viande.",
      "Luffy aime cuisiner la viande.",
      "Luffy mange beaucoup de viande."
    ]
  },
  {
    "id": "PB8038",
    "fr": "Sakura aime lire.",
    "romaji": "Sakura wa hon o yomu no ga suki da.",
    "kana": "さくらは ほんを よむのが すき だ。",
    "kanji": "さくらは本を読むのが好きだ。",
    "course": 8,
    "wrongAnswers": [
      "Sakura adore lire.",
      "Sakura n'aime pas lire.",
      "Sakura aime étudier."
    ]
  },
  {
    "id": "PB8039",
    "fr": "Kakashi adore lire des livres.",
    "romaji": "Kakashi wa hon o yomu no ga daisuki da.",
    "kana": "カカシは ほんを よむのが だいすき だ。",
    "kanji": "カカシは本を読むのが大好きだ。",
    "course": 8,
    "wrongAnswers": [
      "Kakashi aime lire.",
      "Kakashi déteste lire.",
      "Kakashi lit souvent des livres."
    ]
  },
  {
    "id": "PB8040",
    "fr": "Le chat déteste se lever.",
    "romaji": "Neko wa okiru no ga kirai da.",
    "kana": "ねこは おきるのが きらい だ。",
    "kanji": "猫は起きるのが嫌いだ。",
    "course": 8,
    "wrongAnswers": [
      "Le chat aime se lever.",
      "Le chat déteste dormir.",
      "Le chat est dans la chambre."
    ]
  },
  {
    "id": "PB8041",
    "fr": "J'adore nager.",
    "romaji": "Oyogu no ga daisuki da.",
    "kana": "およぐのが だいすき だ。",
    "kanji": "泳ぐのが大好きだ。",
    "course": 8,
    "wrongAnswers": [
      "J'aime nager.",
      "Je déteste nager.",
      "J'adore manger."
    ]
  },
  {
    "id": "PB8042",
    "fr": "Je déteste vraiment étudier.",
    "romaji": "Benkyou suru no ga daikirai da.",
    "kana": "べんきょうするのが だいきらい だ。",
    "kanji": "勉強するのが大嫌いだ。",
    "course": 8,
    "wrongAnswers": [
      "Je n'aime pas étudier.",
      "Je déteste vraiment me lever.",
      "Je déteste vraiment manger."
    ]
  },
  {
    "id": "PB8043",
    "fr": "J'aime manger.",
    "romaji": "Taberu no ga suki desu.",
    "kana": "たべるのが すき です。",
    "kanji": "食べるのが好きです。",
    "course": 8,
    "wrongAnswers": [
      "Je n'aime pas manger.",
      "J'adore manger.",
      "J'aime dormir."
    ]
  },
  {
    "id": "PB8044",
    "fr": "Je n'aime pas manger.",
    "romaji": "Taberu no ga suki ja nai.",
    "kana": "たべるのが すき じゃない。",
    "kanji": "食べるのが好きじゃない。",
    "course": 8,
    "wrongAnswers": [
      "J'aime manger.",
      "Je déteste manger.",
      "Je ne mange pas du tout."
    ]
  },
  {
    "id": "PB8045",
    "fr": "Je n'aime pas étudier.",
    "romaji": "Benkyou suru no ga suki ja nai desu.",
    "kana": "べんきょうするのが すき じゃない です。",
    "kanji": "勉強するのが好きじゃないです。",
    "course": 8,
    "wrongAnswers": [
      "J'aime étudier.",
      "Je déteste vraiment étudier.",
      "Je n'étudie pas du tout."
    ]
  },
  {
    "id": "PB8046",
    "fr": "Je déteste me lever.",
    "romaji": "Okiru no ga kirai desu.",
    "kana": "おきるのが きらい です。",
    "kanji": "起きるのが嫌いです。",
    "course": 8,
    "wrongAnswers": [
      "J'aime me lever.",
      "Je déteste dormir.",
      "Je me lève souvent."
    ]
  },
  {
    "id": "PB8047",
    "fr": "Naruto aime manger des ramens au restaurant.",
    "romaji": "Naruto wa resutoran de raamen o taberu no ga suki da.",
    "kana": "なるとは レストランで ラーメンを たべるのが すき だ。",
    "kanji": "なるとはレストランでラーメンを食べるのが好きだ。",
    "course": 8,
    "wrongAnswers": [
      "Naruto mange souvent des ramens au restaurant.",
      "Naruto adore les ramens.",
      "Naruto n'aime pas manger au restaurant."
    ]
  },
  {
    "id": "PB8048",
    "fr": "Je ne mange pas du tout de poisson.",
    "romaji": "Sakana o zenzen tabemasen.",
    "kana": "さかなを ぜんぜん たべません。",
    "kanji": "魚を全然食べません。",
    "course": 8,
    "wrongAnswers": [
      "Je ne mange pas beaucoup de poisson.",
      "Je mange tout le poisson.",
      "Je ne mange pas du tout de viande."
    ]
  },
  {
    "id": "PB8049",
    "fr": "Le chat mange tout le poisson.",
    "romaji": "Neko wa sakana o zenbu tabemasu.",
    "kana": "ねこは さかなを ぜんぶ たべます。",
    "kanji": "猫は魚を全部食べます。",
    "course": 8,
    "wrongAnswers": [
      "Le chat mange beaucoup de poisson.",
      "Le chat ne mange pas de poisson.",
      "Le chat boit tout le lait."
    ]
  },
  {
    "id": "PB8050",
    "fr": "Sakura boit beaucoup de café à l'école.",
    "romaji": "Sakura wa gakkou de koohii o ippai nomimasu.",
    "kana": "さくらは がっこうで コーヒーを いっぱい のみます。",
    "kanji": "さくらは学校でコーヒーをいっぱい飲みます。",
    "course": 8,
    "wrongAnswers": [
      "Sakura boit beaucoup de café à la maison.",
      "Sakura boit peu de café à l'école.",
      "Sakura va à l'école pour boire du café."
    ]
  },
  {
    "id": "PB8051",
    "fr": "Je n'aime pas travailler.",
    "romaji": "Hataraku no ga suki ja nai.",
    "kana": "はたらくのが すき じゃない。",
    "kanji": "働くのが好きじゃない。",
    "course": 8,
    "wrongAnswers": [
      "J'aime travailler.",
      "Je déteste vraiment travailler.",
      "Je ne travaille pas du tout."
    ]
  },
  {
    "id": "PB8052",
    "fr": "Tanjiro adore se battre.",
    "romaji": "Tanjirou wa tatakau no ga daisuki da.",
    "kana": "たんじろうは たたかうのが だいすき だ。",
    "kanji": "たんじろうは戦うのが大好きだ。",
    "course": 8,
    "wrongAnswers": [
      "Tanjiro aime se battre.",
      "Tanjiro déteste se battre.",
      "Tanjiro se bat dans la montagne."
    ]
  },
  {
    "id": "PB8053",
    "fr": "Il y a beaucoup de gens dans le parc.",
    "romaji": "Kouen ni hito ga ippai imasu.",
    "kana": "こうえんに ひとが いっぱい います。",
    "kanji": "公園に人がいっぱいいます。",
    "course": 8,
    "wrongAnswers": [
      "Il y a peu de gens dans le parc.",
      "Il y a beaucoup de gens dans le magasin.",
      "Il n'y a personne dans le parc."
    ]
  },
  {
    "id": "PB8054",
    "fr": "Sasuke n'étudie pas du tout à la maison.",
    "romaji": "Sasuke wa uchi de zenzen benkyou shimasen.",
    "kana": "さすけは うちで ぜんぜん べんきょうしません。",
    "kanji": "さすけは家で全然勉強しません。",
    "course": 8,
    "wrongAnswers": [
      "Sasuke n'étudie pas beaucoup à la maison.",
      "Sasuke étudie beaucoup à la maison.",
      "Sasuke n'étudie pas du tout à l'école."
    ]
  },
  {
    "id": "PB8055",
    "fr": "Kakashi travaille souvent à l'hôpital.",
    "romaji": "Kakashi wa byouin de yoku hatarakimasu.",
    "kana": "カカシは びょういんで よく はたらきます。",
    "kanji": "カカシは病院でよく働きます。",
    "course": 8,
    "wrongAnswers": [
      "Kakashi ne travaille pas souvent à l'hôpital.",
      "Kakashi travaille souvent à l'école.",
      "Kakashi va souvent à l'hôpital."
    ]
  },
  {
    "id": "PB9001",
    "fr": "Je suis étudiant.",
    "romaji": "Watashi wa gakusei desu.",
    "kana": "わたしは がくせいです。",
    "kanji": "私は学生です。",
    "course": 9,
    "wrongAnswers": [
      "Tu es étudiant.",
      "Je suis professeur.",
      "Je ne suis pas étudiant."
    ]
  },
  {
    "id": "PB9002",
    "fr": "Je suis français.",
    "romaji": "Boku wa Furansujin desu.",
    "kana": "ぼくは フランスじんです。",
    "kanji": "僕はフランス人です。",
    "course": 9,
    "wrongAnswers": [
      "Je suis japonais.",
      "Il est français.",
      "Je ne suis pas français."
    ]
  },
  {
    "id": "PB9003",
    "fr": "Il est japonais.",
    "romaji": "Kare wa Nihonjin desu.",
    "kana": "かれは にほんじんです。",
    "kanji": "彼は日本人です。",
    "course": 9,
    "wrongAnswers": [
      "Elle est japonaise.",
      "Il est français.",
      "Il n’est pas japonais."
    ]
  },
  {
    "id": "PB9004",
    "fr": "Elle est mignonne.",
    "romaji": "Kanojo wa kawaii desu.",
    "kana": "かのじょは かわいいです。",
    "kanji": "彼女はかわいいです。",
    "course": 9,
    "wrongAnswers": [
      "Il est mignon.",
      "Elle est gentille.",
      "Elle n’est pas mignonne."
    ]
  },
  {
    "id": "PB9005",
    "fr": "Est-ce que tu manges des ramens ?",
    "romaji": "Anata wa raamen o tabemasu ka.",
    "kana": "あなたは ラーメンを たべますか。",
    "kanji": "あなたはラーメンを食べますか。",
    "course": 9,
    "wrongAnswers": [
      "Est-ce que tu manges des sushis ?",
      "Est-ce que tu as mangé des ramens ?",
      "Est-ce qu’il mange des ramens ?"
    ]
  },
  {
    "id": "PB9006",
    "fr": "Nous sommes amis.",
    "romaji": "Watashitachi wa tomodachi desu.",
    "kana": "わたしたちは ともだちです。",
    "kanji": "私たちは友達です。",
    "course": 9,
    "wrongAnswers": [
      "Nous sommes étudiants.",
      "Ils sont amis.",
      "Nous ne sommes pas amis."
    ]
  },
  {
    "id": "PB9007",
    "fr": "Ils sont étudiants.",
    "romaji": "Karera wa gakusei desu.",
    "kana": "かれらは がくせいです。",
    "kanji": "彼らは学生です。",
    "course": 9,
    "wrongAnswers": [
      "Elles sont étudiantes.",
      "Ils sont professeurs.",
      "Ils ne sont pas étudiants."
    ]
  },
  {
    "id": "PB9008",
    "fr": "Vous êtes japonais ?",
    "romaji": "Anatatachi wa Nihonjin desu ka.",
    "kana": "あなたたちは にほんじんですか。",
    "kanji": "あなたたちは日本人ですか。",
    "course": 9,
    "wrongAnswers": [
      "Vous êtes français ?",
      "Nous sommes japonais ?",
      "Vous n’êtes pas japonais ?"
    ]
  },
  {
    "id": "PB9009",
    "fr": "Elles sont professeurs.",
    "romaji": "Kanojotachi wa sensei desu.",
    "kana": "かのじょたちは せんせいです。",
    "kanji": "彼女たちは先生です。",
    "course": 9,
    "wrongAnswers": [
      "Ils sont professeurs.",
      "Elles sont étudiantes.",
      "Elles ne sont pas professeurs."
    ]
  },
  {
    "id": "PB9010",
    "fr": "Naruto et les autres vont à l’école.",
    "romaji": "Naruto-tachi wa gakkou ni ikimasu.",
    "kana": "ナルトたちは がっこうに いきます。",
    "kanji": "ナルトたちは学校に行きます。",
    "course": 9,
    "wrongAnswers": [
      "Naruto va à l’école.",
      "Naruto et les autres vont au restaurant.",
      "Naruto et les autres sont à l’école."
    ]
  },
  {
    "id": "PB9011",
    "fr": "Tanaka et les autres mangent des ramens au restaurant.",
    "romaji": "Tanaka-san-tachi wa resutoran de raamen o tabemasu.",
    "kana": "たなかさんたちは レストランで ラーメンを たべます。",
    "kanji": "田中さんたちはレストランでラーメンを食べます。",
    "course": 9,
    "wrongAnswers": [
      "Tanaka et les autres mangent des ramens à la maison.",
      "Tanaka et les autres mangent des sushis au restaurant.",
      "Tanaka et les autres ont mangé des ramens au restaurant."
    ]
  },
  {
    "id": "PB9012",
    "fr": "Nous aimons les animés.",
    "romaji": "Bokutachi wa anime ga suki desu.",
    "kana": "ぼくたちは アニメが すきです。",
    "kanji": "僕たちはアニメが好きです。",
    "course": 9,
    "wrongAnswers": [
      "Nous détestons les animés.",
      "Ils aiment les animés.",
      "Nous aimons les mangas."
    ]
  },
  {
    "id": "PB9013",
    "fr": "Je regarde des animés.",
    "romaji": "Ore wa anime o miru.",
    "kana": "おれは アニメを みる。",
    "kanji": "俺はアニメを見る。",
    "course": 9,
    "wrongAnswers": [
      "Je regarde la télévision.",
      "Je ne regarde pas d’animés.",
      "Il regarde des animés."
    ]
  },
  {
    "id": "PB9014",
    "fr": "J’aime les ramens.",
    "romaji": "Atashi wa raamen ga suki desu.",
    "kana": "あたしは ラーメンが すきです。",
    "kanji": "あたしはラーメンが好きです。",
    "course": 9,
    "wrongAnswers": [
      "Je déteste les ramens.",
      "J’aime les sushis.",
      "Elle aime les ramens."
    ]
  },
  {
    "id": "PB9015",
    "fr": "Toi, tu es mon ami.",
    "romaji": "Omae wa tomodachi da.",
    "kana": "おまえは ともだちだ。",
    "kanji": "お前は友達だ。",
    "course": 9,
    "wrongAnswers": [
      "Toi, tu n’es pas mon ami.",
      "Toi, tu es mon professeur.",
      "Toi, tu es étudiant."
    ]
  },
  {
    "id": "PB9016",
    "fr": "Toi, qu’est-ce que tu manges ?",
    "romaji": "Kimi wa nani o tabemasu ka.",
    "kana": "きみは なにを たべますか。",
    "kanji": "君は何を食べますか。",
    "course": 9,
    "wrongAnswers": [
      "Toi, qu’est-ce que tu bois ?",
      "Lui, qu’est-ce qu’il mange ?",
      "Toi, qu’est-ce que tu as mangé ?"
    ]
  },
  {
    "id": "PB9017",
    "fr": "Monsieur, vous lisez un livre ?",
    "romaji": "Oniisan wa hon o yomimasu ka.",
    "kana": "おにいさんは ほんを よみますか。",
    "kanji": "お兄さんは本を読みますか。",
    "course": 9,
    "wrongAnswers": [
      "Madame, vous lisez un livre ?",
      "Monsieur, vous lisez un manga ?",
      "Monsieur, avez-vous lu un livre ?"
    ]
  },
  {
    "id": "PB9018",
    "fr": "Madame, vous buvez du café ?",
    "romaji": "Oneesan wa koohii o nomimasu ka.",
    "kana": "おねえさんは コーヒーを のみますか。",
    "kanji": "お姉さんはコーヒーを飲みますか。",
    "course": 9,
    "wrongAnswers": [
      "Monsieur, vous buvez du café ?",
      "Madame, vous buvez du lait ?",
      "Madame, avez-vous bu du café ?"
    ]
  },
  {
    "id": "PB9019",
    "fr": "Maman travaille à l’hôpital.",
    "romaji": "Okaasan wa byouin de hatarakimasu.",
    "kana": "おかあさんは びょういんで はたらきます。",
    "kanji": "お母さんは病院で働きます。",
    "course": 9,
    "wrongAnswers": [
      "Papa travaille à l’hôpital.",
      "Maman travaille à l’école.",
      "Maman est à l’hôpital."
    ]
  },
  {
    "id": "PB9020",
    "fr": "Grand-père lit un livre au parc.",
    "romaji": "Ojiisan wa kouen de hon o yomimasu.",
    "kana": "おじいさんは こうえんで ほんを よみます。",
    "kanji": "おじいさんは公園で本を読みます。",
    "course": 9,
    "wrongAnswers": [
      "Grand-mère lit un livre au parc.",
      "Grand-père lit un livre à la maison.",
      "Grand-père écrit un livre au parc."
    ]
  },
  {
    "id": "PB9021",
    "fr": "Grand-mère dort à la maison.",
    "romaji": "Obaasan wa uchi de nemasu.",
    "kana": "おばあさんは うちで ねます。",
    "kanji": "おばあさんは家で寝ます。",
    "course": 9,
    "wrongAnswers": [
      "Grand-père dort à la maison.",
      "Grand-mère dort à l’hôtel.",
      "Grand-mère ne dort pas à la maison."
    ]
  },
  {
    "id": "PB9022",
    "fr": "J’ai mangé des sushis.",
    "romaji": "Watashi wa sushi o tabemashita.",
    "kana": "わたしは すしを たべました。",
    "kanji": "私は寿司を食べました。",
    "course": 9,
    "wrongAnswers": [
      "Je n’ai pas mangé de sushis.",
      "Je mange des sushis.",
      "J’ai mangé du poisson."
    ]
  },
  {
    "id": "PB9023",
    "fr": "Il a bu de l’eau.",
    "romaji": "Kare wa mizu o nomimashita.",
    "kana": "かれは みずを のみました。",
    "kanji": "彼は水を飲みました。",
    "course": 9,
    "wrongAnswers": [
      "Il n’a pas bu d’eau.",
      "Il boit de l’eau.",
      "Il a bu du café."
    ]
  },
  {
    "id": "PB9024",
    "fr": "Elle a regardé la télévision.",
    "romaji": "Kanojo wa terebi o mimashita.",
    "kana": "かのじょは テレビを みました。",
    "kanji": "彼女はテレビを見ました。",
    "course": 9,
    "wrongAnswers": [
      "Elle n’a pas regardé la télévision.",
      "Elle regarde la télévision.",
      "Elle a regardé un film."
    ]
  },
  {
    "id": "PB9025",
    "fr": "J’ai acheté du pain.",
    "romaji": "Watashi wa pan o kaimashita.",
    "kana": "わたしは パンを かいました。",
    "kanji": "私はパンを買いました。",
    "course": 9,
    "wrongAnswers": [
      "Je n’ai pas acheté de pain.",
      "J’ai acheté du lait.",
      "J’achète du pain."
    ]
  },
  {
    "id": "PB9026",
    "fr": "Naruto a lu un livre.",
    "romaji": "Naruto wa hon o yomimashita.",
    "kana": "ナルトは ほんを よみました。",
    "kanji": "ナルトは本を読みました。",
    "course": 9,
    "wrongAnswers": [
      "Naruto n’a pas lu de livre.",
      "Naruto lit un livre.",
      "Naruto a écrit un livre."
    ]
  },
  {
    "id": "PB9027",
    "fr": "Sakura a écouté de la musique.",
    "romaji": "Sakura wa ongaku o kikimashita.",
    "kana": "サクラは おんがくを ききました。",
    "kanji": "サクラは音楽を聞きました。",
    "course": 9,
    "wrongAnswers": [
      "Sakura n’a pas écouté de musique.",
      "Sakura écoute de la musique.",
      "Sakura a écouté le professeur."
    ]
  },
  {
    "id": "PB9028",
    "fr": "Hier, j’ai dormi à la maison.",
    "romaji": "Watashi wa kinou uchi de nemashita.",
    "kana": "わたしは きのう うちで ねました。",
    "kanji": "私は昨日家で寝ました。",
    "course": 9,
    "wrongAnswers": [
      "Hier, je n’ai pas dormi à la maison.",
      "Aujourd’hui, je dors à la maison.",
      "Hier, j’ai dormi à l’hôtel."
    ]
  },
  {
    "id": "PB9029",
    "fr": "Il s’est réveillé à six heures.",
    "romaji": "Kare wa rokuji ni okimashita.",
    "kana": "かれは ろくじに おきました。",
    "kanji": "彼は六時に起きました。",
    "course": 9,
    "wrongAnswers": [
      "Il ne s’est pas réveillé à six heures.",
      "Il s’est réveillé à huit heures.",
      "Il se réveille à six heures."
    ]
  },
  {
    "id": "PB9030",
    "fr": "J’ai fait mes devoirs.",
    "romaji": "Watashi wa shukudai o shimashita.",
    "kana": "わたしは しゅくだいを しました。",
    "kanji": "私は宿題をしました。",
    "course": 9,
    "wrongAnswers": [
      "Je n’ai pas fait mes devoirs.",
      "Je fais mes devoirs.",
      "J’ai fait la cuisine."
    ]
  },
  {
    "id": "PB9031",
    "fr": "Elle est venue à l’école.",
    "romaji": "Kanojo wa gakkou ni kimashita.",
    "kana": "かのじょは がっこうに きました。",
    "kanji": "彼女は学校に来ました。",
    "course": 9,
    "wrongAnswers": [
      "Elle n’est pas venue à l’école.",
      "Elle est allée à l’école.",
      "Elle est venue à la maison."
    ]
  },
  {
    "id": "PB9032",
    "fr": "Je suis rentré à la maison.",
    "romaji": "Watashi wa uchi ni kaerimashita.",
    "kana": "わたしは うちに かえりました。",
    "kanji": "私は家に帰りました。",
    "course": 9,
    "wrongAnswers": [
      "Je ne suis pas rentré à la maison.",
      "Je rentre à la maison.",
      "Je suis rentré à l’hôtel."
    ]
  },
  {
    "id": "PB9033",
    "fr": "Sasuke a travaillé à l’hôpital.",
    "romaji": "Sasuke wa byouin de hatarakimashita.",
    "kana": "サスケは びょういんで はたらきました。",
    "kanji": "サスケは病院で働きました。",
    "course": 9,
    "wrongAnswers": [
      "Sasuke n’a pas travaillé à l’hôpital.",
      "Sasuke a travaillé à l’école.",
      "Sasuke travaille à l’hôpital."
    ]
  },
  {
    "id": "PB9034",
    "fr": "Sakura a écrit son nom.",
    "romaji": "Sakura wa namae o kakimashita.",
    "kana": "サクラは なまえを かきました。",
    "kanji": "サクラは名前を書きました。",
    "course": 9,
    "wrongAnswers": [
      "Sakura n’a pas écrit son nom.",
      "Sakura écrit son nom.",
      "Sakura a lu son nom."
    ]
  },
  {
    "id": "PB9035",
    "fr": "J’ai attendu à la gare.",
    "romaji": "Watashi wa eki de machimashita.",
    "kana": "わたしは えきで まちました。",
    "kanji": "私は駅で待ちました。",
    "course": 9,
    "wrongAnswers": [
      "Je n’ai pas attendu à la gare.",
      "J’ai attendu à l’école.",
      "J’attends à la gare."
    ]
  },
  {
    "id": "PB9036",
    "fr": "Sasuke s’est dépêché.",
    "romaji": "Sasuke wa isogimashita.",
    "kana": "サスケは いそぎました。",
    "kanji": "サスケは急ぎました。",
    "course": 9,
    "wrongAnswers": [
      "Sasuke ne s’est pas dépêché.",
      "Sasuke s’est reposé.",
      "Naruto s’est dépêché."
    ]
  },
  {
    "id": "PB9037",
    "fr": "Je n’ai pas mangé de pain.",
    "romaji": "Watashi wa pan o tabemasen deshita.",
    "kana": "わたしは パンを たべませんでした。",
    "kanji": "私はパンを食べませんでした。",
    "course": 9,
    "wrongAnswers": [
      "J’ai mangé du pain.",
      "Je n’ai pas acheté de pain.",
      "Je ne mange pas de pain."
    ]
  },
  {
    "id": "PB9038",
    "fr": "Je n’ai pas acheté de pain.",
    "romaji": "Watashi wa pan o kaimasen deshita.",
    "kana": "わたしは パンを かいませんでした。",
    "kanji": "私はパンを買いませんでした。",
    "course": 9,
    "wrongAnswers": [
      "J’ai acheté du pain.",
      "Je n’ai pas acheté de lait.",
      "Je n’achète pas de pain."
    ]
  },
  {
    "id": "PB9039",
    "fr": "Il n’a pas dormi hier.",
    "romaji": "Kare wa kinou nemasen deshita.",
    "kana": "かれは きのう ねませんでした。",
    "kanji": "彼は昨日寝ませんでした。",
    "course": 9,
    "wrongAnswers": [
      "Il a dormi hier.",
      "Il n’a pas dormi aujourd’hui.",
      "Elle n’a pas dormi hier."
    ]
  },
  {
    "id": "PB9040",
    "fr": "Je ne me suis pas réveillé à six heures.",
    "romaji": "Watashi wa rokuji ni okimasen deshita.",
    "kana": "わたしは ろくじに おきませんでした。",
    "kanji": "私は六時に起きませんでした。",
    "course": 9,
    "wrongAnswers": [
      "Je me suis réveillé à six heures.",
      "Je ne me suis pas réveillé à huit heures.",
      "Je ne me réveille pas à six heures."
    ]
  },
  {
    "id": "PB9041",
    "fr": "Je ne suis pas rentré chez moi.",
    "romaji": "Watashi wa uchi ni kaerimasen deshita.",
    "kana": "わたしは うちに かえりませんでした。",
    "kanji": "私は家に帰りませんでした。",
    "course": 9,
    "wrongAnswers": [
      "Je suis rentré chez moi.",
      "Je ne rentre pas chez moi.",
      "Je ne suis pas rentré à l’hôtel."
    ]
  },
  {
    "id": "PB9042",
    "fr": "Tanaka n’est pas venu.",
    "romaji": "Tanaka-san wa kimasen deshita.",
    "kana": "たなかさんは きませんでした。",
    "kanji": "田中さんは来ませんでした。",
    "course": 9,
    "wrongAnswers": [
      "Tanaka est venu.",
      "Tanaka ne vient pas.",
      "Sakura n’est pas venue."
    ]
  },
  {
    "id": "PB9043",
    "fr": "Elle n’a pas écrit son nom.",
    "romaji": "Kanojo wa namae o kakimasen deshita.",
    "kana": "かのじょは なまえを かきませんでした。",
    "kanji": "彼女は名前を書きませんでした。",
    "course": 9,
    "wrongAnswers": [
      "Elle a écrit son nom.",
      "Elle n’a pas lu son nom.",
      "Il n’a pas écrit son nom."
    ]
  },
  {
    "id": "PB9044",
    "fr": "Nous n’avons pas dormi dans la maison de Nezuko.",
    "romaji": "Watashitachi wa Nezuko no ie de nemasen deshita.",
    "kana": "わたしたちは ネズコの いえで ねませんでした。",
    "kanji": "私たちはネズコの家で寝ませんでした。",
    "course": 9,
    "wrongAnswers": [
      "Nous avons dormi dans la maison de Nezuko.",
      "Nous n’avons pas dormi dans la maison de Naruto.",
      "Nous n’avons pas mangé dans la maison de Nezuko."
    ]
  },
  {
    "id": "PB9045",
    "fr": "Vous n’avez pas regardé d’animé célèbre.",
    "romaji": "Anatatachi wa yuumei na anime o mimasen deshita.",
    "kana": "あなたたちは ゆうめいな アニメを みませんでした。",
    "kanji": "あなたたちは有名なアニメを見ませんでした。",
    "course": 9,
    "wrongAnswers": [
      "Vous avez regardé un animé célèbre.",
      "Vous n’avez pas regardé de film célèbre.",
      "Vous ne regardez pas d’animé célèbre."
    ]
  },
  {
    "id": "PB9046",
    "fr": "Elle n’a pas bu de café.",
    "romaji": "Kanojo wa koohii o nomimasen deshita.",
    "kana": "かのじょは コーヒーを のみませんでした。",
    "kanji": "彼女はコーヒーを飲みませんでした。",
    "course": 9,
    "wrongAnswers": [
      "Elle a bu du café.",
      "Elle n’a pas bu de lait.",
      "Elle ne boit pas de café."
    ]
  },
  {
    "id": "PB9047",
    "fr": "Je n’ai pas fait mes devoirs.",
    "romaji": "Watashi wa shukudai o shimasen deshita.",
    "kana": "わたしは しゅくだいを しませんでした。",
    "kanji": "私は宿題をしませんでした。",
    "course": 9,
    "wrongAnswers": [
      "J’ai fait mes devoirs.",
      "Je ne fais pas mes devoirs.",
      "Je n’ai pas fait la cuisine."
    ]
  },
  {
    "id": "PB9048",
    "fr": "Naruto n’a pas travaillé à Tokyo.",
    "romaji": "Naruto wa Toukyou de hatarakimasen deshita.",
    "kana": "ナルトは とうきょうで はたらきませんでした。",
    "kanji": "ナルトは東京で働きませんでした。",
    "course": 9,
    "wrongAnswers": [
      "Naruto a travaillé à Tokyo.",
      "Naruto n’a pas travaillé à Osaka.",
      "Naruto ne travaille pas à Tokyo."
    ]
  },
  {
    "id": "PB9049",
    "fr": "Sasuke et Naruto vont à l’école.",
    "romaji": "Sasuke to Naruto wa gakkou ni ikimasu.",
    "kana": "サスケと ナルトは がっこうに いきます。",
    "kanji": "サスケとナルトは学校に行きます。",
    "course": 9,
    "wrongAnswers": [
      "Sasuke et Naruto vont au restaurant.",
      "Sasuke et Sakura vont à l’école.",
      "Sasuke et Naruto sont à l’école."
    ]
  },
  {
    "id": "PB9050",
    "fr": "Je mange des onigiri et du poisson.",
    "romaji": "Watashi wa onigiri to sakana o tabemasu.",
    "kana": "わたしは おにぎりと さかなを たべます。",
    "kanji": "私はおにぎりと魚を食べます。",
    "course": 9,
    "wrongAnswers": [
      "Je mange des onigiri et de la viande.",
      "Je mange du poisson et du pain.",
      "Je ne mange ni onigiri ni poisson."
    ]
  },
  {
    "id": "PB9051",
    "fr": "Luffy, Zoro et Sanji se battent au restaurant.",
    "romaji": "Rufi to Zoro to Sanji wa resutoran de tatakaimasu.",
    "kana": "ルフィと ゾロと サンジは レストランで たたかいます。",
    "kanji": "ルフィとゾロとサンジはレストランで戦います。",
    "course": 9,
    "wrongAnswers": [
      "Luffy, Zoro et Nami se battent au restaurant.",
      "Luffy, Zoro et Sanji se battent à l’école.",
      "Luffy, Zoro et Sanji mangent au restaurant."
    ]
  },
  {
    "id": "PB9052",
    "fr": "Edward travaille à Tokyo et à Osaka.",
    "romaji": "Edowaado wa Toukyou to Oosaka de hatarakimasu.",
    "kana": "エドワードは とうきょうと おおさかで はたらきます。",
    "kanji": "エドワードは東京と大阪で働きます。",
    "course": 9,
    "wrongAnswers": [
      "Edward travaille à Tokyo et à Nagoya.",
      "Edward étudie à Tokyo et à Osaka.",
      "Edward n’a pas travaillé à Tokyo et à Osaka."
    ]
  },
  {
    "id": "PB9053",
    "fr": "Mon père et ma mère travaillent à l’hôpital.",
    "romaji": "Otousan to okaasan wa byouin de hatarakimasu.",
    "kana": "おとうさんと おかあさんは びょういんで はたらきます。",
    "kanji": "お父さんとお母さんは病院で働きます。",
    "course": 9,
    "wrongAnswers": [
      "Mon père et ma mère travaillent à l’école.",
      "Mon père et mon grand-père travaillent à l’hôpital.",
      "Mon père et ma mère étudient à l’hôpital."
    ]
  },
  {
    "id": "PB9054",
    "fr": "Nami et Sakura boivent du café au parc.",
    "romaji": "Nami to Sakura wa kouen de koohii o nomimasu.",
    "kana": "ナミと サクラは こうえんで コーヒーを のみます。",
    "kanji": "ナミとサクラは公園でコーヒーを飲みます。",
    "course": 9,
    "wrongAnswers": [
      "Nami et Sakura boivent du lait au parc.",
      "Nami et Sakura boivent du café à l’école.",
      "Nami et Sakura ont bu du café au parc."
    ]
  },
  {
    "id": "PB9055",
    "fr": "Hier, j’ai acheté du pain et du lait.",
    "romaji": "Watashi wa kinou pan to gyuunyuu o kaimashita.",
    "kana": "わたしは きのう パンと ぎゅうにゅうを かいました。",
    "kanji": "私は昨日パンと牛乳を買いました。",
    "course": 9,
    "wrongAnswers": [
      "Hier, j’ai acheté du pain et du poisson.",
      "Hier, je n’ai pas acheté de pain ni de lait.",
      "Aujourd’hui, j’achète du pain et du lait."
    ]
  },
  {
    "id": "PB9056",
    "fr": "Je mange des ramens avec un ami.",
    "romaji": "Watashi wa tomodachi to raamen o tabemasu.",
    "kana": "わたしは ともだちと ラーメンを たべます。",
    "kanji": "私は友達とラーメンを食べます。",
    "course": 9,
    "wrongAnswers": [
      "Je mange des ramens avec ma famille.",
      "Je mange des ramens seul.",
      "Je mange des sushis avec un ami."
    ]
  },
  {
    "id": "PB9057",
    "fr": "Il rentre à la maison avec sa famille.",
    "romaji": "Kare wa kazoku to uchi ni kaerimasu.",
    "kana": "かれは かぞくと うちに かえります。",
    "kanji": "彼は家族と家に帰ります。",
    "course": 9,
    "wrongAnswers": [
      "Il rentre à la maison avec un ami.",
      "Il rentre à l’école avec sa famille.",
      "Il est rentré à la maison avec sa famille."
    ]
  },
  {
    "id": "PB9058",
    "fr": "Sakura est allée au parc avec Naruto.",
    "romaji": "Sakura wa Naruto to kouen ni ikimashita.",
    "kana": "サクラは ナルトと こうえんに いきました。",
    "kanji": "サクラはナルトと公園に行きました。",
    "course": 9,
    "wrongAnswers": [
      "Sakura est allée au parc avec Sasuke.",
      "Sakura est allée à l’école avec Naruto.",
      "Sakura n’est pas allée au parc avec Naruto."
    ]
  },
  {
    "id": "PB9059",
    "fr": "J’ai regardé un film avec ma famille.",
    "romaji": "Watashi wa kazoku to eiga o mimashita.",
    "kana": "わたしは かぞくと えいがを みました。",
    "kanji": "私は家族と映画を見ました。",
    "course": 9,
    "wrongAnswers": [
      "Je n’ai pas regardé de film avec ma famille.",
      "J’ai regardé un film avec un ami.",
      "J’ai regardé la télévision avec ma famille."
    ]
  },
  {
    "id": "PB9060",
    "fr": "Il n’a pas étudié avec son ami.",
    "romaji": "Kare wa tomodachi to benkyou shimasen deshita.",
    "kana": "かれは ともだちと べんきょうしませんでした。",
    "kanji": "彼は友達と勉強しませんでした。",
    "course": 9,
    "wrongAnswers": [
      "Il a étudié avec son ami.",
      "Il n’a pas étudié avec sa famille.",
      "Il n’a pas mangé avec son ami."
    ]
  },
  {
    "id": "PB9061",
    "fr": "Naruto joue au parc avec son ami.",
    "romaji": "Naruto wa tomodachi to kouen de asobimasu.",
    "kana": "ナルトは ともだちと こうえんで あそびます。",
    "kanji": "ナルトは友達と公園で遊びます。",
    "course": 9,
    "wrongAnswers": [
      "Naruto joue au parc avec Sakura.",
      "Naruto joue à l’école avec son ami.",
      "Naruto a joué au parc avec son ami."
    ]
  },
  {
    "id": "PB9062",
    "fr": "Elle a parlé avec le professeur.",
    "romaji": "Kanojo wa sensei to hanashimashita.",
    "kana": "かのじょは せんせいと はなしました。",
    "kanji": "彼女は先生と話しました。",
    "course": 9,
    "wrongAnswers": [
      "Elle n’a pas parlé avec le professeur.",
      "Elle a parlé avec l’étudiant.",
      "Elle parle avec le professeur."
    ]
  },
  {
    "id": "PB9063",
    "fr": "Hier, j’ai mangé des ramens avec Tanaka.",
    "romaji": "Watashi wa kinou Tanaka-san to raamen o tabemashita.",
    "kana": "わたしは きのう たなかさんと ラーメンを たべました。",
    "kanji": "私は昨日田中さんとラーメンを食べました。",
    "course": 9,
    "wrongAnswers": [
      "Hier, je n’ai pas mangé de ramens avec Tanaka.",
      "Hier, j’ai mangé des sushis avec Tanaka.",
      "Aujourd’hui, je mange des ramens avec Tanaka."
    ]
  },
  {
    "id": "PB10001",
    "fr": "Il y a un chat et un chien.",
    "romaji": "Neko to inu ga imasu.",
    "kana": "ねこと いぬが います。",
    "kanji": "猫と犬がいます。",
    "course": 10,
    "wrongAnswers": [
      "Il y a un chat et un poisson.",
      "Il n’y a pas de chat ni de chien.",
      "Il y avait un chat et un chien."
    ]
  },
  {
    "id": "PB10002",
    "fr": "Sasuke ne mange pas de pain ni d’œufs.",
    "romaji": "Sasuke wa pan to tamago o tabemasen.",
    "kana": "サスケは パンと たまごを たべません。",
    "kanji": "サスケはパンと卵を食べません。",
    "course": 10,
    "wrongAnswers": [
      "Sasuke mange du pain et des œufs.",
      "Sasuke ne mange pas de pain ni de viande.",
      "Sasuke n’a pas mangé de pain ni d’œufs."
    ]
  },
  {
    "id": "PB10003",
    "fr": "Il y a un livre et un cahier.",
    "romaji": "Hon to nooto ga arimasu.",
    "kana": "ほんと ノートが あります。",
    "kanji": "本とノートがあります。",
    "course": 10,
    "wrongAnswers": [
      "Il y a un livre et un stylo.",
      "Il n’y a pas de livre ni de cahier.",
      "Il y a un cahier mais pas de livre."
    ]
  },
  {
    "id": "PB10004",
    "fr": "Bakugo et Deku ont étudié à l’école.",
    "romaji": "Bakugoo to Deku wa gakkou de benkyou shimashita.",
    "kana": "バクゴーと デクは がっこうで べんきょうしました。",
    "kanji": "バクゴーとデクは学校で勉強しました。",
    "course": 10,
    "wrongAnswers": [
      "Bakugo et Deku étudient à l’école.",
      "Bakugo et Deku n’ont pas étudié à l’école.",
      "Bakugo et Deku ont mangé à l’école."
    ]
  },
  {
    "id": "PB10005",
    "fr": "Happy mange entre autres du poisson et des légumes.",
    "romaji": "Happii wa sakana ya yasai o taberu.",
    "kana": "ハッピーは さかなや やさいを たべる。",
    "kanji": "ハッピーは魚や野菜を食べる。",
    "course": 10,
    "wrongAnswers": [
      "Happy ne mange pas de poisson ni de légumes.",
      "Happy mange entre autres de la viande et des légumes.",
      "Happy a mangé entre autres du poisson et des légumes."
    ]
  },
  {
    "id": "PB10006",
    "fr": "J’achète du pain, de la viande et des œufs.",
    "romaji": "Pan to niku to tamago o kau.",
    "kana": "パンと にくと たまごを かう。",
    "kanji": "パンと肉と卵を買う。",
    "course": 10,
    "wrongAnswers": [
      "J’achète du pain, du poisson et des œufs.",
      "Je n’achète pas de pain, de viande ni d’œufs.",
      "J’achète entre autres du pain, de la viande et des œufs."
    ]
  },
  {
    "id": "PB10007",
    "fr": "J’achète entre autres du pain, de la viande et des œufs.",
    "romaji": "Pan ya niku ya tamago o kau.",
    "kana": "パンや にくや たまごを かう。",
    "kanji": "パンや肉や卵を買う。",
    "course": 10,
    "wrongAnswers": [
      "J’achète entre autres du pain, du poisson et des œufs.",
      "Je n’achète pas de pain, de viande ni d’œufs.",
      "J’ai acheté entre autres du pain, de la viande et des œufs."
    ]
  },
  {
    "id": "PB10008",
    "fr": "Je mange, entre autres, des sushis et des ramens.",
    "romaji": "Sushi ya raamen o tabemasu.",
    "kana": "すしや ラーメンを たべます。",
    "kanji": "寿司やラーメンを食べます。",
    "course": 10,
    "wrongAnswers": [
      "Je mange, entre autres, des sushis et de la viande.",
      "Je ne mange pas de sushis ni de ramens.",
      "J’ai mangé, entre autres, des sushis et des ramens."
    ]
  },
  {
    "id": "PB10009",
    "fr": "Je lis entre autres des mangas et des livres.",
    "romaji": "Manga ya hon o yomimasu.",
    "kana": "まんがや ほんを よみます。",
    "kanji": "漫画や本を読みます。",
    "course": 10,
    "wrongAnswers": [
      "Je lis entre autres des journaux et des livres.",
      "Je ne lis pas de mangas ni de livres.",
      "J’ai lu entre autres des mangas et des livres."
    ]
  },
  {
    "id": "PB10010",
    "fr": "Je vais à Tokyo avec Sakura.",
    "romaji": "Watashi wa Sakura to Toukyou ni ikimasu.",
    "kana": "わたしは さくらと とうきょうに いきます。",
    "kanji": "私はサクラと東京に行きます。",
    "course": 10,
    "wrongAnswers": [
      "Je vais à Kyoto avec Sakura.",
      "Je ne vais pas à Tokyo avec Sakura.",
      "Je suis allé à Tokyo avec Sakura."
    ]
  },
  {
    "id": "PB10011",
    "fr": "Naruto n’a pas mangé avec Kakashi.",
    "romaji": "Naruto wa Kakashi to tabemasen deshita.",
    "kana": "なるとは カカシと たべませんでした。",
    "kanji": "ナルトはカカシと食べませんでした。",
    "course": 10,
    "wrongAnswers": [
      "Naruto a mangé avec Kakashi.",
      "Naruto ne mange pas avec Kakashi.",
      "Naruto n’a pas bu avec Kakashi."
    ]
  },
  {
    "id": "PB10012",
    "fr": "Je ne rentre pas avec mon ami.",
    "romaji": "Tomodachi to kaerimasen.",
    "kana": "ともだちと かえりません。",
    "kanji": "友達と帰りません。",
    "course": 10,
    "wrongAnswers": [
      "Je rentre avec mon ami.",
      "Je ne suis pas rentré avec mon ami.",
      "Je ne vais pas avec mon ami."
    ]
  },
  {
    "id": "PB10013",
    "fr": "J’ai parlé avec ma mère.",
    "romaji": "Okaasan to hanashimashita.",
    "kana": "おかあさんと はなしました。",
    "kanji": "お母さんと話しました。",
    "course": 10,
    "wrongAnswers": [
      "J’ai parlé avec mon père.",
      "Je parle avec ma mère.",
      "Je n’ai pas parlé avec ma mère."
    ]
  },
  {
    "id": "PB10014",
    "fr": "Je mange du pain et des œufs.",
    "romaji": "Pan to tamago o tabemasu.",
    "kana": "パンと たまごを たべます。",
    "kanji": "パンと卵を食べます。",
    "course": 10,
    "wrongAnswers": [
      "Je mange du pain et de la viande.",
      "Je ne mange pas de pain ni d’œufs.",
      "Je mange entre autres du pain et des œufs."
    ]
  },
  {
    "id": "PB10015",
    "fr": "Je vais à l’école avec Naruto.",
    "romaji": "Naruto to gakkou ni ikimasu.",
    "kana": "なるとと がっこうに いきます。",
    "kanji": "ナルトと学校に行きます。",
    "course": 10,
    "wrongAnswers": [
      "Je vais à la gare avec Naruto.",
      "Je ne vais pas à l’école avec Naruto.",
      "Je vais à l’école avec Sakura."
    ]
  },
  {
    "id": "PB10016",
    "fr": "Il y a un livre et un stylo.",
    "romaji": "Hon to pen ga arimasu.",
    "kana": "ほんと ペンが あります。",
    "kanji": "本とペンがあります。",
    "course": 10,
    "wrongAnswers": [
      "Il y a un livre et un cahier.",
      "Il n’y a pas de livre ni de stylo.",
      "Il y a un stylo mais pas de livre."
    ]
  },
  {
    "id": "PB10017",
    "fr": "J’ai parlé avec Sakura.",
    "romaji": "Sakura to hanashimashita.",
    "kana": "さくらと はなしました。",
    "kanji": "サクラと話しました。",
    "course": 10,
    "wrongAnswers": [
      "J’ai parlé avec Naruto.",
      "Je n’ai pas parlé avec Sakura.",
      "Je parle avec Sakura."
    ]
  },
  {
    "id": "PB10018",
    "fr": "Ken et moi regardons un film.",
    "romaji": "Watashi to Ken wa eiga o mimasu.",
    "kana": "わたしと けんは えいがを みます。",
    "kanji": "私とケンは映画を見ます。",
    "course": 10,
    "wrongAnswers": [
      "Ken et moi ne regardons pas de film.",
      "Ken et moi avons regardé un film.",
      "Ken et moi lisons un livre."
    ]
  },
  {
    "id": "PB10019",
    "fr": "J’étudie avec Ken.",
    "romaji": "Watashi wa Ken to benkyou shimasu.",
    "kana": "わたしは けんと べんきょうします。",
    "kanji": "私はケンと勉強します。",
    "course": 10,
    "wrongAnswers": [
      "Je n’étudie pas avec Ken.",
      "J’ai étudié avec Ken.",
      "Je mange avec Ken."
    ]
  },
  {
    "id": "PB10020",
    "fr": "Tanaka et Yumi vont à l’école.",
    "romaji": "Tanaka to Yumi wa gakkou ni ikimasu.",
    "kana": "たなかと ゆみは がっこうに いきます。",
    "kanji": "田中とゆみは学校に行きます。",
    "course": 10,
    "wrongAnswers": [
      "Tanaka et Yumi rentrent de l’école.",
      "Tanaka et Yumi ne vont pas à l’école.",
      "Tanaka et Yumi sont allés à l’école."
    ]
  },
  {
    "id": "PB10021",
    "fr": "Tanaka va à l’école avec Yumi.",
    "romaji": "Tanaka wa Yumi to gakkou ni ikimasu.",
    "kana": "たなかは ゆみと がっこうに いきます。",
    "kanji": "田中はゆみと学校に行きます。",
    "course": 10,
    "wrongAnswers": [
      "Tanaka ne va pas à l’école avec Yumi.",
      "Tanaka va à la gare avec Yumi.",
      "Tanaka est allé à l’école avec Yumi."
    ]
  },
  {
    "id": "PB10022",
    "fr": "Avec Ken, j’achète entre autres du pain, de la viande et des œufs.",
    "romaji": "Ken to, pan ya niku ya tamago o kaimasu.",
    "kana": "けんと、パンや にくや たまごを かいます。",
    "kanji": "ケンと、パンや肉や卵を買います。",
    "course": 10,
    "wrongAnswers": [
      "Avec Ken, j’achète entre autres du pain, du poisson et des œufs.",
      "Avec Ken, je n’achète pas de pain, de viande ni d’œufs.",
      "Avec Ken, j’ai acheté entre autres du pain, de la viande et des œufs."
    ]
  },
  {
    "id": "PB10023",
    "fr": "Naruto et Sasuke ne boivent pas de café.",
    "romaji": "Naruto to Sasuke wa koohii o nomimasen.",
    "kana": "なるとと サスケは コーヒーを のみません。",
    "kanji": "ナルトとサスケはコーヒーを飲みません。",
    "course": 10,
    "wrongAnswers": [
      "Naruto et Sasuke boivent du café.",
      "Naruto et Sasuke ne boivent pas d’eau.",
      "Naruto et Sasuke n’ont pas bu de café."
    ]
  },
  {
    "id": "PB10024",
    "fr": "Je suis allé à Tokyo avec Sakura.",
    "romaji": "Sakura to Toukyou ni ikimashita.",
    "kana": "さくらと とうきょうに いきました。",
    "kanji": "サクラと東京に行きました。",
    "course": 10,
    "wrongAnswers": [
      "Je ne suis pas allé à Tokyo avec Sakura.",
      "Je suis allé à Tokyo avec Naruto.",
      "Je suis rentré à Tokyo avec Sakura."
    ]
  },
  {
    "id": "PB10025",
    "fr": "Il y a un livre et un cahier sur le bureau.",
    "romaji": "Tsukue no ue ni hon to nooto ga arimasu.",
    "kana": "つくえの うえに ほんと ノートが あります。",
    "kanji": "机の上に本とノートがあります。",
    "course": 10,
    "wrongAnswers": [
      "Il y a un livre et un cahier sous le bureau.",
      "Il y a un livre et un stylo sur le bureau.",
      "Il n’y a pas de livre ni de cahier sur le bureau."
    ]
  },
  {
    "id": "PB10026",
    "fr": "Je ne suis pas rentré avec mon ami.",
    "romaji": "Tomodachi to kaerimasen deshita.",
    "kana": "ともだちと かえりませんでした。",
    "kanji": "友達と帰りませんでした。",
    "course": 10,
    "wrongAnswers": [
      "Je suis rentré avec mon ami.",
      "Je ne rentre pas avec mon ami.",
      "Je ne suis pas allé avec mon ami."
    ]
  },
  {
    "id": "PB10027",
    "fr": "Il y a un chien et un chat dans le parc.",
    "romaji": "Kouen ni inu to neko ga imasu.",
    "kana": "こうえんに いぬと ねこが います。",
    "kanji": "公園に犬と猫がいます。",
    "course": 10,
    "wrongAnswers": [
      "Il y a un chien et un chat dans la chambre.",
      "Il n’y a pas de chien ni de chat dans le parc.",
      "Il y a un chien et un poisson dans le parc."
    ]
  },
  {
    "id": "PB10028",
    "fr": "J’ai regardé un film avec Kakashi.",
    "romaji": "Kakashi to eiga o mimashita.",
    "kana": "カカシと えいがを みました。",
    "kanji": "カカシと映画を見ました。",
    "course": 10,
    "wrongAnswers": [
      "Je regarde un film avec Kakashi.",
      "J’ai regardé un film avec Naruto.",
      "Je n’ai pas regardé de film avec Kakashi."
    ]
  },
  {
    "id": "PB10029",
    "fr": "J’ai parlé avec M. Tanaka au café.",
    "romaji": "Kissaten de Tanaka-san to hanashimashita.",
    "kana": "きっさてんで たなかさんと はなしました。",
    "kanji": "喫茶店で田中さんと話しました。",
    "course": 10,
    "wrongAnswers": [
      "J’ai parlé avec M. Tanaka à la gare.",
      "Je parle avec M. Tanaka au café.",
      "Je n’ai pas parlé avec M. Tanaka au café."
    ]
  },
  {
    "id": "PB10030",
    "fr": "J’achète des légumes et de la viande au supermarché.",
    "romaji": "Suupaa de yasai to niku o kaimasu.",
    "kana": "スーパーで やさいと にくを かいます。",
    "kanji": "スーパーで野菜と肉を買います。",
    "course": 10,
    "wrongAnswers": [
      "J’achète des légumes et du poisson au supermarché.",
      "Je mange des légumes et de la viande au supermarché.",
      "J’ai acheté des légumes et de la viande au supermarché."
    ]
  },
  {
    "id": "PB10031",
    "fr": "Mon père et ma mère travaillent à la banque.",
    "romaji": "Chichi to haha wa ginkou de hatarakimasu.",
    "kana": "ちちと ははは ぎんこうで はたらきます。",
    "kanji": "父と母は銀行で働きます。",
    "course": 10,
    "wrongAnswers": [
      "Mon père et ma mère travaillent à l’école.",
      "Mon père et ma mère ne travaillent pas à la banque.",
      "Mon père et ma mère vont à la banque."
    ]
  },
  {
    "id": "PB10032",
    "fr": "J’écoute de la musique avec Deku.",
    "romaji": "Deku to ongaku o kikimasu.",
    "kana": "デクと おんがくを ききます。",
    "kanji": "デクと音楽を聞きます。",
    "course": 10,
    "wrongAnswers": [
      "J’ai écouté de la musique avec Deku.",
      "J’écoute de la musique avec Bakugo.",
      "Je n’écoute pas de musique avec Deku."
    ]
  },
  {
    "id": "PB10033",
    "fr": "Je lis le journal et des livres à la bibliothèque.",
    "romaji": "Toshokan de shinbun to hon o yomimasu.",
    "kana": "としょかんで しんぶんと ほんを よみます。",
    "kanji": "図書館で新聞と本を読みます。",
    "course": 10,
    "wrongAnswers": [
      "Je lis le journal et des livres à la maison.",
      "Je lis le journal et des mangas à la bibliothèque.",
      "J’ai lu le journal et des livres à la bibliothèque."
    ]
  },
  {
    "id": "PB10034",
    "fr": "Je n’ai pas étudié le japonais avec Naruto.",
    "romaji": "Naruto to nihongo o benkyou shimasen deshita.",
    "kana": "なるとと にほんごを べんきょうしませんでした。",
    "kanji": "ナルトと日本語を勉強しませんでした。",
    "course": 10,
    "wrongAnswers": [
      "J’ai étudié le japonais avec Naruto.",
      "Je n’ai pas étudié le japonais avec Sakura.",
      "Je n’étudie pas le japonais avec Naruto."
    ]
  },
  {
    "id": "PB10035",
    "fr": "J’ai nagé dans la mer avec lui.",
    "romaji": "Kare to umi de oyogimashita.",
    "kana": "かれと うみで およぎました。",
    "kanji": "彼と海で泳ぎました。",
    "course": 10,
    "wrongAnswers": [
      "J’ai nagé dans la rivière avec lui.",
      "Je nage dans la mer avec lui.",
      "Je n’ai pas nagé dans la mer avec lui."
    ]
  },
  {
    "id": "PB10036",
    "fr": "Hier, il faisait froid.",
    "romaji": "Kinou wa samukatta desu.",
    "kana": "きのうは さむかった です。",
    "kanji": "昨日は寒かったです。",
    "course": 10,
    "wrongAnswers": [
      "Hier, il ne faisait pas froid.",
      "Hier, il faisait chaud.",
      "Aujourd’hui, il fait froid."
    ]
  },
  {
    "id": "PB10037",
    "fr": "Ce livre était long.",
    "romaji": "Kono hon wa nagakatta desu.",
    "kana": "この ほんは ながかった です。",
    "kanji": "この本は長かったです。",
    "course": 10,
    "wrongAnswers": [
      "Ce livre n’était pas long.",
      "Ce livre est long.",
      "Ce livre était intéressant."
    ]
  },
  {
    "id": "PB10038",
    "fr": "Le test était difficile.",
    "romaji": "Tesuto wa muzukashikatta desu.",
    "kana": "テストは むずかしかった です。",
    "kanji": "テストは難しかったです。",
    "course": 10,
    "wrongAnswers": [
      "Le test n’était pas difficile.",
      "Le test était facile.",
      "Le test est difficile."
    ]
  },
  {
    "id": "PB10039",
    "fr": "Ce sac était bon marché.",
    "romaji": "Sono kaban wa yasukatta desu.",
    "kana": "その かばんは やすかった です。",
    "kanji": "その鞄は安かったです。",
    "course": 10,
    "wrongAnswers": [
      "Ce sac était cher.",
      "Ce sac n’était pas bon marché.",
      "Ce sac est bon marché."
    ]
  },
  {
    "id": "PB10040",
    "fr": "Hier, il ne faisait pas froid.",
    "romaji": "Kinou wa samukunakatta desu.",
    "kana": "きのうは さむくなかった です。",
    "kanji": "昨日は寒くなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Hier, il faisait froid.",
      "Hier, il ne faisait pas chaud.",
      "Aujourd’hui, il ne fait pas froid."
    ]
  },
  {
    "id": "PB10041",
    "fr": "Ce film n’était pas long.",
    "romaji": "Kono eiga wa nagakunakatta desu.",
    "kana": "この えいがは ながくなかった です。",
    "kanji": "この映画は長くなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Ce film était long.",
      "Ce film n’est pas long.",
      "Ce film n’était pas intéressant."
    ]
  },
  {
    "id": "PB10042",
    "fr": "Ces chaussures n’étaient pas chères.",
    "romaji": "Sono kutsu wa takakunakatta desu.",
    "kana": "その くつは たかくなかった です。",
    "kanji": "その靴は高くなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Ces chaussures étaient chères.",
      "Ces chaussures ne sont pas chères.",
      "Ces chaussures n’étaient pas grandes."
    ]
  },
  {
    "id": "PB10043",
    "fr": "Cette chambre n’était pas grande.",
    "romaji": "Kono heya wa hirokunakatta desu.",
    "kana": "この へやは ひろくなかった です。",
    "kanji": "この部屋は広くなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Cette chambre était grande.",
      "Cette chambre n’est pas grande.",
      "Cette chambre n’était pas calme."
    ]
  },
  {
    "id": "PB10044",
    "fr": "Hier, il faisait chaud.",
    "romaji": "Kinou wa atsukatta desu.",
    "kana": "きのうは あつかった です。",
    "kanji": "昨日は暑かったです。",
    "course": 10,
    "wrongAnswers": [
      "Hier, il faisait froid.",
      "Hier, il ne faisait pas chaud.",
      "Aujourd’hui, il fait chaud."
    ]
  },
  {
    "id": "PB10045",
    "fr": "Le film n’était pas intéressant.",
    "romaji": "Eiga wa omoshirokunakatta desu.",
    "kana": "えいがは おもしろくなかった です。",
    "kanji": "映画は面白くなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Le film était intéressant.",
      "Le film n’est pas intéressant.",
      "Le film n’était pas long."
    ]
  },
  {
    "id": "PB10046",
    "fr": "Le test n’était pas difficile.",
    "romaji": "Tesuto wa muzukashikunakatta desu.",
    "kana": "テストは むずかしくなかった です。",
    "kanji": "テストは難しくなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Le test était difficile.",
      "Le test n’est pas difficile.",
      "Le test n’était pas long."
    ]
  },
  {
    "id": "PB10047",
    "fr": "Le voyage était bien.",
    "romaji": "Ryokou wa yokatta desu.",
    "kana": "りょこうは よかった です。",
    "kanji": "旅行は良かったです。",
    "course": 10,
    "wrongAnswers": [
      "Le voyage n’était pas bien.",
      "Le voyage est bien.",
      "Le voyage était long."
    ]
  },
  {
    "id": "PB10048",
    "fr": "Ces ramens étaient délicieux.",
    "romaji": "Kono raamen wa oishikatta desu.",
    "kana": "この ラーメンは おいしかった です。",
    "kanji": "このラーメンは美味しかったです。",
    "course": 10,
    "wrongAnswers": [
      "Ces ramens n’étaient pas délicieux.",
      "Ces ramens sont délicieux.",
      "Ces sushis étaient délicieux."
    ]
  },
  {
    "id": "PB10049",
    "fr": "Le voyage était amusant.",
    "romaji": "Ryokou wa tanoshikatta desu.",
    "kana": "りょこうは たのしかった です。",
    "kanji": "旅行は楽しかったです。",
    "course": 10,
    "wrongAnswers": [
      "Le voyage n’était pas amusant.",
      "Le voyage est amusant.",
      "Le voyage était long."
    ]
  },
  {
    "id": "PB10050",
    "fr": "Ces ramens n’étaient pas délicieux.",
    "romaji": "Kono raamen wa oishikunakatta desu.",
    "kana": "この ラーメンは おいしくなかった です。",
    "kanji": "このラーメンは美味しくなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Ces ramens étaient délicieux.",
      "Ces ramens ne sont pas délicieux.",
      "Ces sushis n’étaient pas délicieux."
    ]
  },
  {
    "id": "PB10051",
    "fr": "Cet hôtel était calme.",
    "romaji": "Ano hoteru wa shizuka deshita.",
    "kana": "あの ホテルは しずか でした。",
    "kanji": "あのホテルは静かでした。",
    "course": 10,
    "wrongAnswers": [
      "Cet hôtel n’était pas calme.",
      "Cet hôtel est calme.",
      "Cet hôtel était animé."
    ]
  },
  {
    "id": "PB10052",
    "fr": "Naruto était en forme.",
    "romaji": "Naruto wa genki deshita.",
    "kana": "なるとは げんき でした。",
    "kanji": "ナルトは元気でした。",
    "course": 10,
    "wrongAnswers": [
      "Naruto n’était pas en forme.",
      "Naruto est en forme.",
      "Naruto était célèbre."
    ]
  },
  {
    "id": "PB10053",
    "fr": "Ce sac était cher.",
    "romaji": "Sono kaban wa takakatta desu.",
    "kana": "その かばんは たかかった です。",
    "kanji": "その鞄は高かったです。",
    "course": 10,
    "wrongAnswers": [
      "Ce sac n’était pas cher.",
      "Ce sac était bon marché.",
      "Ce sac est cher."
    ]
  },
  {
    "id": "PB10054",
    "fr": "Cette ville n’était pas animée.",
    "romaji": "Kono machi wa nigiyaka ja nakatta desu.",
    "kana": "この まちは にぎやか じゃなかった です。",
    "kanji": "この町は賑やかじゃなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Cette ville était animée.",
      "Cette ville n’est pas animée.",
      "Cette ville n’était pas calme."
    ]
  },
  {
    "id": "PB10055",
    "fr": "Le film était bien.",
    "romaji": "Eiga wa yokatta desu.",
    "kana": "えいがは よかった です。",
    "kanji": "映画は良かったです。",
    "course": 10,
    "wrongAnswers": [
      "Le film n’était pas bien.",
      "Le film est bien.",
      "Le film était long."
    ]
  },
  {
    "id": "PB10056",
    "fr": "Cette personne n’était pas gentille.",
    "romaji": "Ano hito wa shinsetsu ja nakatta desu.",
    "kana": "あの ひとは しんせつ じゃなかった です。",
    "kanji": "あの人は親切じゃなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Cette personne était gentille.",
      "Cette personne n’est pas gentille.",
      "Cette personne n’était pas célèbre."
    ]
  },
  {
    "id": "PB10057",
    "fr": "Le café était chaud.",
    "romaji": "Koohii wa atsukatta desu.",
    "kana": "コーヒーは あつかった です。",
    "kanji": "コーヒーは熱かったです。",
    "course": 10,
    "wrongAnswers": [
      "Le café n’était pas chaud.",
      "Le café est chaud.",
      "Le café était sucré."
    ]
  },
  {
    "id": "PB10058",
    "fr": "Kyoto était beau.",
    "romaji": "Kyouto wa kirei deshita.",
    "kana": "きょうとは きれい でした。",
    "kanji": "京都は綺麗でした。",
    "course": 10,
    "wrongAnswers": [
      "Kyoto n’était pas beau.",
      "Kyoto est beau.",
      "Kyoto était animé."
    ]
  },
  {
    "id": "PB10059",
    "fr": "Les devoirs n’étaient pas faciles.",
    "romaji": "Shukudai wa kantan ja nakatta desu.",
    "kana": "しゅくだいは かんたん じゃなかった です。",
    "kanji": "宿題は簡単じゃなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Les devoirs étaient faciles.",
      "Les devoirs ne sont pas faciles.",
      "Les devoirs n’étaient pas longs."
    ]
  },
  {
    "id": "PB10060",
    "fr": "La chambre était petite.",
    "romaji": "Heya wa chiisakatta desu.",
    "kana": "へやは ちいさかった です。",
    "kanji": "部屋は小さかったです。",
    "course": 10,
    "wrongAnswers": [
      "La chambre n’était pas petite.",
      "La chambre est petite.",
      "La chambre était grande."
    ]
  },
  {
    "id": "PB10061",
    "fr": "Ce ramen n’était pas mauvais.",
    "romaji": "Kono raamen wa warukunakatta desu.",
    "kana": "この ラーメンは わるくなかった です。",
    "kanji": "このラーメンは悪くなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Ce ramen était mauvais.",
      "Ce ramen n’est pas mauvais.",
      "Ce sushi n’était pas mauvais."
    ]
  },
  {
    "id": "PB10062",
    "fr": "Le film n’était pas ennuyeux.",
    "romaji": "Eiga wa tsumaranakunakatta desu.",
    "kana": "えいがは つまらなくなかった です。",
    "kanji": "映画はつまらなくなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Le film était ennuyeux.",
      "Le film n’est pas ennuyeux.",
      "Le livre n’était pas ennuyeux."
    ]
  },
  {
    "id": "PB10063",
    "fr": "Le train était rapide.",
    "romaji": "Densha wa hayakatta desu.",
    "kana": "でんしゃは はやかった です。",
    "kanji": "電車は速かったです。",
    "course": 10,
    "wrongAnswers": [
      "Le train n’était pas rapide.",
      "Le train est rapide.",
      "Le train était grand."
    ]
  },
  {
    "id": "PB10064",
    "fr": "Hier, j’étais malade.",
    "romaji": "Kinou wa byouki deshita.",
    "kana": "きのうは びょうき でした。",
    "kanji": "昨日は病気でした。",
    "course": 10,
    "wrongAnswers": [
      "Hier, je n’étais pas malade.",
      "Hier, j’étais en forme.",
      "Hier, j’étais libre."
    ]
  },
  {
    "id": "PB10065",
    "fr": "Hier, je n’étais pas disponible.",
    "romaji": "Kinou wa hima ja nakatta desu.",
    "kana": "きのうは ひま じゃなかった です。",
    "kanji": "昨日は暇じゃなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Hier, j’étais disponible.",
      "Aujourd’hui, je ne suis pas disponible.",
      "Hier, je n’étais pas malade."
    ]
  },
  {
    "id": "PB10066",
    "fr": "C’était important.",
    "romaji": "Taisetsu deshita.",
    "kana": "たいせつ でした。",
    "kanji": "大切でした。",
    "course": 10,
    "wrongAnswers": [
      "Ce n’était pas important.",
      "C’est important.",
      "C’était pratique."
    ]
  },
  {
    "id": "PB10067",
    "fr": "Je n’étais pas en forme.",
    "romaji": "Genki ja arimasen deshita.",
    "kana": "げんき じゃ ありませんでした。",
    "kanji": "元気じゃありませんでした。",
    "course": 10,
    "wrongAnswers": [
      "J’étais en forme.",
      "Je ne suis pas en forme.",
      "Je n’étais pas malade."
    ]
  },
  {
    "id": "PB10068",
    "fr": "Avez-vous une réservation ?",
    "romaji": "Yoyaku ga arimasu ka.",
    "kana": "よやくが ありますか。",
    "kanji": "予約がありますか。",
    "course": 10,
    "wrongAnswers": [
      "Aviez-vous une réservation ?",
      "Vous n’avez pas de réservation ?",
      "Avez-vous une chambre ?"
    ]
  },
  {
    "id": "PB10069",
    "fr": "Cette ville était calme.",
    "romaji": "Kono machi wa shizuka deshita.",
    "kana": "この まちは しずか でした。",
    "kanji": "この町は静かでした。",
    "course": 10,
    "wrongAnswers": [
      "Cette ville n’était pas calme.",
      "Cette ville est calme.",
      "Cette ville était animée."
    ]
  },
  {
    "id": "PB10070",
    "fr": "Sakura était en forme.",
    "romaji": "Sakura wa genki deshita.",
    "kana": "さくらは げんき でした。",
    "kanji": "サクラは元気でした。",
    "course": 10,
    "wrongAnswers": [
      "Sakura n’était pas en forme.",
      "Sakura est en forme.",
      "Sakura était célèbre."
    ]
  },
  {
    "id": "PB10071",
    "fr": "Cette personne était gentille.",
    "romaji": "Ano hito wa shinsetsu deshita.",
    "kana": "あの ひとは しんせつ でした。",
    "kanji": "あの人は親切でした。",
    "course": 10,
    "wrongAnswers": [
      "Cette personne n’était pas gentille.",
      "Cette personne est gentille.",
      "Cette personne était célèbre."
    ]
  },
  {
    "id": "PB10072",
    "fr": "Bakugo était célèbre.",
    "romaji": "Bakugoo wa yuumei deshita.",
    "kana": "バクゴーは ゆうめい でした。",
    "kanji": "バクゴーは有名でした。",
    "course": 10,
    "wrongAnswers": [
      "Bakugo n’était pas célèbre.",
      "Bakugo est célèbre.",
      "Deku était célèbre."
    ]
  },
  {
    "id": "PB10073",
    "fr": "Cette chambre n’était pas calme.",
    "romaji": "Kono heya wa shizuka ja nakatta desu.",
    "kana": "この へやは しずか じゃなかった です。",
    "kanji": "この部屋は静かじゃなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Cette chambre était calme.",
      "Cette chambre n’est pas calme.",
      "Cette chambre n’était pas propre."
    ]
  },
  {
    "id": "PB10074",
    "fr": "Deku n’était pas célèbre.",
    "romaji": "Deku wa yuumei ja nakatta desu.",
    "kana": "デクは ゆうめい じゃなかった です。",
    "kanji": "デクは有名じゃなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Deku était célèbre.",
      "Deku n’est pas célèbre.",
      "Bakugo n’était pas célèbre."
    ]
  },
  {
    "id": "PB10075",
    "fr": "Je n’aimais pas ce film.",
    "romaji": "Sono eiga wa suki ja nakatta desu.",
    "kana": "その えいがは すき じゃなかった です。",
    "kanji": "その映画は好きじゃなかったです。",
    "course": 10,
    "wrongAnswers": [
      "J’aimais ce film.",
      "Je n’aime pas ce film.",
      "Je n’aimais pas ce livre."
    ]
  },
  {
    "id": "PB10076",
    "fr": "Le travail n’était pas pénible.",
    "romaji": "Shigoto wa taihen ja arimasen deshita.",
    "kana": "しごとは たいへん じゃ ありませんでした。",
    "kanji": "仕事は大変じゃありませんでした。",
    "course": 10,
    "wrongAnswers": [
      "Le travail était pénible.",
      "Le travail n’est pas pénible.",
      "Les devoirs n’étaient pas pénibles."
    ]
  },
  {
    "id": "PB10077",
    "fr": "Gon était en forme.",
    "romaji": "Gon wa genki datta.",
    "kana": "ゴンは げんき だった。",
    "kanji": "ゴンは元気だった。",
    "course": 10,
    "wrongAnswers": [
      "Gon n’était pas en forme.",
      "Gon est en forme.",
      "Gon était célèbre."
    ]
  },
  {
    "id": "PB10078",
    "fr": "Le professeur de Kakashi était sérieux.",
    "romaji": "Kakashi no sensei wa majime deshita.",
    "kana": "カカシの せんせいは まじめ でした。",
    "kanji": "カカシの先生は真面目でした。",
    "course": 10,
    "wrongAnswers": [
      "Le professeur de Kakashi n’était pas sérieux.",
      "Le professeur de Naruto était sérieux.",
      "Le professeur de Kakashi est sérieux."
    ]
  },
  {
    "id": "PB10079",
    "fr": "Le train de Kyoto était rapide.",
    "romaji": "Kyouto no densha wa hayakatta desu.",
    "kana": "きょうとの でんしゃは はやかった です。",
    "kanji": "京都の電車は速かったです。",
    "course": 10,
    "wrongAnswers": [
      "Le train de Kyoto n’était pas rapide.",
      "Le train de Tokyo était rapide.",
      "Le train de Kyoto est rapide."
    ]
  },
  {
    "id": "PB10080",
    "fr": "Le test de japonais était un test facile.",
    "romaji": "Nihongo no tesuto wa kantan na tesuto deshita.",
    "kana": "にほんごの テストは かんたんな テスト でした。",
    "kanji": "日本語のテストは簡単なテストでした。",
    "course": 10,
    "wrongAnswers": [
      "Le test de japonais était un test difficile.",
      "Le test de japonais n’était pas un test facile.",
      "Le test de japonais est un test facile."
    ]
  },
  {
    "id": "PB10081",
    "fr": "Gon était gentil.",
    "romaji": "Gon wa yasashikatta desu.",
    "kana": "ゴンは やさしかった です。",
    "kanji": "ゴンは優しかったです。",
    "course": 10,
    "wrongAnswers": [
      "Gon n’était pas gentil.",
      "Gon est gentil.",
      "Gon était fort."
    ]
  },
  {
    "id": "PB10082",
    "fr": "Je détestais les légumes verts.",
    "romaji": "Midori no yasai ga kirai deshita.",
    "kana": "みどりの やさいが きらい でした。",
    "kanji": "緑の野菜が嫌いでした。",
    "course": 10,
    "wrongAnswers": [
      "J’adorais les légumes verts.",
      "Je déteste les légumes verts.",
      "Je détestais les légumes rouges."
    ]
  },
  {
    "id": "PB10083",
    "fr": "Les ramens du restaurant à gauche de la gare étaient bons.",
    "romaji": "Eki no hidari no resutoran no raamen wa oishikatta desu.",
    "kana": "えきの ひだりの レストランの ラーメンは おいしかった です。",
    "kanji": "駅の左のレストランのラーメンは美味しかったです。",
    "course": 10,
    "wrongAnswers": [
      "Les ramens du restaurant à droite de la gare étaient bons.",
      "Les ramens du restaurant à gauche de la gare n’étaient pas bons.",
      "Les ramens du restaurant à gauche de la gare sont bons."
    ]
  },
  {
    "id": "PB10084",
    "fr": "Ce livre pas cher était pratique.",
    "romaji": "Kono takakunai hon wa benri deshita.",
    "kana": "この たかくない ほんは べんり でした。",
    "kanji": "この高くない本は便利でした。",
    "course": 10,
    "wrongAnswers": [
      "Ce livre cher était pratique.",
      "Ce livre pas cher n’était pas pratique.",
      "Ce livre pas cher est pratique."
    ]
  },
  {
    "id": "PB10085",
    "fr": "Tu as réservé un hôtel à la campagne.",
    "romaji": "Anata wa inaka no hoteru o yoyaku shimashita.",
    "kana": "あなたは いなかの ホテルを よやくしました。",
    "kanji": "あなたは田舎のホテルを予約しました。",
    "course": 10,
    "wrongAnswers": [
      "Tu as réservé un hôtel à Tokyo.",
      "Tu n’as pas réservé d’hôtel à la campagne.",
      "Tu réserves un hôtel à la campagne."
    ]
  },
  {
    "id": "PB10086",
    "fr": "La chambre était très bon marché.",
    "romaji": "Heya wa totemo yasukatta desu.",
    "kana": "へやは とても やすかった です。",
    "kanji": "部屋はとても安かったです。",
    "course": 10,
    "wrongAnswers": [
      "La chambre était très chère.",
      "La chambre est très bon marché.",
      "La chambre était très grande."
    ]
  },
  {
    "id": "PB10087",
    "fr": "Le professeur de Naruto n’était pas un professeur sérieux.",
    "romaji": "Naruto no sensei wa majime na sensei ja nakatta.",
    "kana": "なるとの せんせいは まじめな せんせい じゃなかった。",
    "kanji": "ナルトの先生は真面目な先生じゃなかった。",
    "course": 10,
    "wrongAnswers": [
      "Le professeur de Naruto était un professeur sérieux.",
      "Le professeur de Naruto n’est pas un professeur sérieux.",
      "Le professeur de Kakashi n’était pas un professeur sérieux."
    ]
  },
  {
    "id": "PB10088",
    "fr": "Le lit n’était pas chaud.",
    "romaji": "Beddo wa atatakakunakatta.",
    "kana": "ベッドは あたたかくなかった。",
    "kanji": "ベッドは暖かくなかった。",
    "course": 10,
    "wrongAnswers": [
      "Le lit était chaud.",
      "Le lit n’est pas chaud.",
      "Le lit n’était pas grand."
    ]
  },
  {
    "id": "PB10089",
    "fr": "Elle n’aimait pas les beaux garçons.",
    "romaji": "Kanojo wa ikemen ga suki ja nakatta.",
    "kana": "かのじょは イケメンが すき じゃなかった。",
    "kanji": "彼女はイケメンが好きじゃなかった。",
    "course": 10,
    "wrongAnswers": [
      "Elle aimait les beaux garçons.",
      "Elle n’aime pas les beaux garçons.",
      "Il n’aimait pas les beaux garçons."
    ]
  },
  {
    "id": "PB10090",
    "fr": "Le sac de Deku n’était pas lourd.",
    "romaji": "Deku no kaban wa omokunakatta.",
    "kana": "デクの かばんは おもくなかった。",
    "kanji": "デクの鞄は重くなかった。",
    "course": 10,
    "wrongAnswers": [
      "Le sac de Deku était lourd.",
      "Le sac de Bakugo n’était pas lourd.",
      "Le sac de Deku n’est pas lourd."
    ]
  },
  {
    "id": "PB10091",
    "fr": "Le train rouge n’était pas propre.",
    "romaji": "Akai densha wa kirei ja arimasen deshita.",
    "kana": "あかい でんしゃは きれい じゃ ありませんでした。",
    "kanji": "赤い電車は綺麗じゃありませんでした。",
    "course": 10,
    "wrongAnswers": [
      "Le train rouge était propre.",
      "Le train bleu n’était pas propre.",
      "Le train rouge n’est pas propre."
    ]
  },
  {
    "id": "PB10092",
    "fr": "Le voyage de Nezuko n’était pas bien.",
    "romaji": "Nezuko no ryokou wa yokunakatta desu.",
    "kana": "ネズコの りょこうは よくなかった です。",
    "kanji": "ネズコの旅行は良くなかったです。",
    "course": 10,
    "wrongAnswers": [
      "Le voyage de Nezuko était bien.",
      "Le voyage de Nezuko n’est pas bien.",
      "Le voyage de Sakura n’était pas bien."
    ]
  },
  {
    "id": "PB10093",
    "fr": "Naruto est fort parce qu’il s’entraîne.",
    "romaji": "Naruto wa renshuu shimasu kara, tsuyoi desu.",
    "kana": "なるとは れんしゅうしますから、つよい です。",
    "kanji": "ナルトは練習しますから、強いです。",
    "course": 10,
    "wrongAnswers": [
      "Naruto s’entraîne parce qu’il est fort.",
      "Naruto est fort mais il ne s’entraîne pas.",
      "Naruto est fort parce qu’il mange beaucoup."
    ]
  },
  {
    "id": "PB10094",
    "fr": "Asta est jeune mais doué.",
    "romaji": "Asuta wa wakai desu kedo, jouzu desu.",
    "kana": "アスタは わかい ですけど、じょうず です。",
    "kanji": "アスタは若いですけど、上手です。",
    "course": 10,
    "wrongAnswers": [
      "Asta est jeune parce qu’il est doué.",
      "Asta est jeune et pas doué.",
      "Asta n’est pas jeune mais il est doué."
    ]
  },
  {
    "id": "PB10095",
    "fr": "Comme je n’ai pas d’argent, je n’achète pas de nouveau manga.",
    "romaji": "Okane ga arimasen kara, atarashii manga o kaimasen.",
    "kana": "おかねが ありませんから、あたらしい まんがを かいません。",
    "kanji": "お金がありませんから、新しい漫画を買いません。",
    "course": 10,
    "wrongAnswers": [
      "Comme j’ai de l’argent, j’achète un nouveau manga.",
      "Comme je n’ai pas d’argent, je ne lis pas de nouveau manga.",
      "Je n’ai pas d’argent mais j’achète un nouveau manga."
    ]
  },
  {
    "id": "PB10096",
    "fr": "Je parle japonais mais je ne le lis pas.",
    "romaji": "Nihongo o hanashimasu kedo, yomimasen.",
    "kana": "にほんごを はなしますけど、よみません。",
    "kanji": "日本語を話しますけど、読みません。",
    "course": 10,
    "wrongAnswers": [
      "Je lis le japonais mais je ne le parle pas.",
      "Je parle japonais et je le lis.",
      "Je parle japonais parce que je le lis."
    ]
  },
  {
    "id": "PB10097",
    "fr": "Nous sommes venus ici parce que c’est un bel endroit.",
    "romaji": "Kirei na tokoro desu kara, watashitachi wa koko ni kimashita.",
    "kana": "きれいな ところ ですから、わたしたちは ここに きました。",
    "kanji": "綺麗な所ですから、私たちはここに来ました。",
    "course": 10,
    "wrongAnswers": [
      "Nous sommes venus ici mais ce n’est pas un bel endroit.",
      "Nous sommes venus ici parce que c’est un endroit calme.",
      "Nous venons ici parce que c’est un bel endroit."
    ]
  },
  {
    "id": "PB10098",
    "fr": "Elle a mangé des sushis mais elle n’aime pas le poisson.",
    "romaji": "Kanojo wa sushi o tabemashita kedo, sakana ga suki ja arimasen.",
    "kana": "かのじょは すしを たべましたけど、さかなが すき じゃ ありません。",
    "kanji": "彼女は寿司を食べましたけど、魚が好きじゃありません。",
    "course": 10,
    "wrongAnswers": [
      "Elle a mangé des sushis parce qu’elle aime le poisson.",
      "Elle n’a pas mangé de sushis parce qu’elle n’aime pas le poisson.",
      "Elle a mangé des sushis mais elle n’aime pas la viande."
    ]
  },
  {
    "id": "PB10099",
    "fr": "Il n’est pas au Japon parce qu’il n’est pas monté dans l’avion.",
    "romaji": "Kare wa hikouki ni norimasen deshita kara, Nihon ni imasen.",
    "kana": "かれは ひこうきに のりませんでしたから、にほんに いません。",
    "kanji": "彼は飛行機に乗りませんでしたから、日本にいません。",
    "course": 10,
    "wrongAnswers": [
      "Il est au Japon parce qu’il est monté dans l’avion.",
      "Il n’est pas au Japon parce qu’il n’est pas monté dans le train.",
      "Il n’est pas monté dans l’avion parce qu’il n’est pas au Japon."
    ]
  },
  {
    "id": "PB10100",
    "fr": "Inosuke est bête mais il a battu un démon fort.",
    "romaji": "Inosuke wa baka desu kedo, tsuyoi oni ni kachimashita.",
    "kana": "いのすけは ばか ですけど、つよい おにに かちました。",
    "kanji": "伊之助は馬鹿ですけど、強い鬼に勝ちました。",
    "course": 10,
    "wrongAnswers": [
      "Inosuke est bête et il n’a pas battu le démon fort.",
      "Inosuke est bête mais il a battu un démon faible.",
      "Inosuke est bête parce qu’il a battu un démon fort."
    ]
  },
  {
    "id": "PB10101",
    "fr": "Le sanctuaire n’est pas loin parce qu’il est derrière le konbini.",
    "romaji": "Jinja wa konbini no ushiro ni arimasu kara, tookunai desu.",
    "kana": "じんじゃは コンビニの うしろに ありますから、とおくない です。",
    "kanji": "神社はコンビニの後ろにありますから、遠くないです。",
    "course": 10,
    "wrongAnswers": [
      "Le sanctuaire est loin parce qu’il est derrière le konbini.",
      "Le sanctuaire n’est pas loin parce qu’il est devant le konbini.",
      "Le sanctuaire n’est pas loin mais il est derrière le konbini."
    ]
  },
  {
    "id": "PB10102",
    "fr": "Aujourd’hui, j’avais école à 8 h 15, mais je ne me suis pas levé.",
    "romaji": "Kyou hachi-ji juugo-fun ni gakkou ga arimashita kedo, okimasen deshita.",
    "kana": "きょう はちじ じゅうごふんに がっこうが ありましたけど、おきませんでした。",
    "kanji": "今日八時十五分に学校がありましたけど、起きませんでした。",
    "course": 10,
    "wrongAnswers": [
      "Aujourd’hui, j’avais école à 8 h 15, et je me suis levé.",
      "Aujourd’hui, j’avais école à 8 h 30, mais je ne me suis pas levé.",
      "Aujourd’hui, je n’avais pas école à 8 h 15, mais je me suis levé."
    ]
  },
  {
    "id": "PB10103",
    "fr": "Le film est long mais très intéressant.",
    "romaji": "Eiga wa nagai desu kedo, totemo omoshiroi desu.",
    "kana": "えいがは ながい ですけど、とても おもしろい です。",
    "kanji": "映画は長いですけど、とても面白いです。",
    "course": 10,
    "wrongAnswers": [
      "Le film est court mais très intéressant.",
      "Le film est long et pas intéressant.",
      "Le film est long parce qu’il est très intéressant."
    ]
  },
  {
    "id": "PB10104",
    "fr": "J’ai étudié, mais j’ai tout oublié.",
    "romaji": "Benkyou shimashita kedo, zenbu wasuremashita.",
    "kana": "べんきょうしましたけど、ぜんぶ わすれました。",
    "kanji": "勉強しましたけど、全部忘れました。",
    "course": 10,
    "wrongAnswers": [
      "J’ai étudié, et je n’ai rien oublié.",
      "Je n’ai pas étudié, donc j’ai tout oublié.",
      "J’ai étudié parce que j’ai tout oublié."
    ]
  },
  {
    "id": "PB10105",
    "fr": "Le japonais est difficile mais amusant.",
    "romaji": "Nihongo wa muzukashii desu kedo, tanoshii desu.",
    "kana": "にほんごは むずかしい ですけど、たのしい です。",
    "kanji": "日本語は難しいですけど、楽しいです。",
    "course": 10,
    "wrongAnswers": [
      "Le japonais est facile mais amusant.",
      "Le japonais est difficile et pas amusant.",
      "Le japonais est amusant parce qu’il est difficile."
    ]
  },
  {
    "id": "PB10106",
    "fr": "Luffy est bête mais fort.",
    "romaji": "Rufi wa baka desu kedo, tsuyoi desu.",
    "kana": "ルフィは ばか ですけど、つよい です。",
    "kanji": "ルフィは馬鹿ですけど、強いです。",
    "course": 10,
    "wrongAnswers": [
      "Luffy est bête et faible.",
      "Luffy est fort parce qu’il est bête.",
      "Luffy n’est pas bête mais il est fort."
    ]
  }
];
 window.JAPONAIS_PHRASE_BANK = Object.freeze(phrases.map(p => Object.freeze({...p,wrongAnswers:Object.freeze(p.wrongAnswers)})));
 window.JAPONAIS_PHRASE_BANK_STATS = Object.freeze({total:phrases.length,perCourse:Object.freeze(Object.fromEntries([1,2,3,4,5,6,7,8,9,10].map(c=>[c,phrases.filter(p=>p.course===c).length])))});
})();
