.pragma library

var WORDS = [
    {
        "id": "funny-001",
        "category": "funny",
        "kanji": "わくわく",
        "kana": "わくわく",
        "meaning": "excited anticipation"
    },
    {
        "id": "concept-001",
        "category": "concept",
        "kanji": "生きがい",
        "kana": "いきがい",
        "meaning": "purpose in life"
    },
    {
        "id": "object-001",
        "category": "object",
        "kanji": "冷蔵庫",
        "kana": "れいぞうこ",
        "meaning": "fridge"
    },
    {
        "id": "funny-002",
        "category": "funny",
        "kanji": "どきどき",
        "kana": "どきどき",
        "meaning": "pounding heartbeat"
    },
    {
        "id": "concept-002",
        "category": "concept",
        "kanji": "もったいない",
        "kana": "もったいない",
        "meaning": "waste-not regret"
    },
    {
        "id": "object-002",
        "category": "object",
        "kanji": "金づち",
        "kana": "かなづち",
        "meaning": "hammer"
    },
    {
        "id": "funny-003",
        "category": "funny",
        "kanji": "ふわふわ",
        "kana": "ふわふわ",
        "meaning": "fluffy softness"
    },
    {
        "id": "concept-003",
        "category": "concept",
        "kanji": "懐かしい",
        "kana": "なつかしい",
        "meaning": "nostalgic warmth"
    },
    {
        "id": "object-003",
        "category": "object",
        "kanji": "机",
        "kana": "つくえ",
        "meaning": "desk"
    },
    {
        "id": "funny-004",
        "category": "funny",
        "kanji": "もふもふ",
        "kana": "もふもふ",
        "meaning": "extra fluffiness"
    },
    {
        "id": "concept-004",
        "category": "concept",
        "kanji": "気合",
        "kana": "きあい",
        "meaning": "fighting spirit"
    },
    {
        "id": "object-004",
        "category": "object",
        "kanji": "椅子",
        "kana": "いす",
        "meaning": "chair"
    },
    {
        "id": "funny-005",
        "category": "funny",
        "kanji": "きらきら",
        "kana": "きらきら",
        "meaning": "sparkling shine"
    },
    {
        "id": "concept-005",
        "category": "concept",
        "kanji": "本音",
        "kana": "ほんね",
        "meaning": "true feelings"
    },
    {
        "id": "object-005",
        "category": "object",
        "kanji": "傘",
        "kana": "かさ",
        "meaning": "umbrella"
    },
    {
        "id": "funny-006",
        "category": "funny",
        "kanji": "ぴかぴか",
        "kana": "ぴかぴか",
        "meaning": "squeaky clean shine"
    },
    {
        "id": "concept-006",
        "category": "concept",
        "kanji": "建前",
        "kana": "たてまえ",
        "meaning": "public facade"
    },
    {
        "id": "object-006",
        "category": "object",
        "kanji": "鍵",
        "kana": "かぎ",
        "meaning": "key"
    },
    {
        "id": "funny-007",
        "category": "funny",
        "kanji": "ぐだぐだ",
        "kana": "ぐだぐだ",
        "meaning": "rambling mess"
    },
    {
        "id": "concept-007",
        "category": "concept",
        "kanji": "空気",
        "kana": "くうき",
        "meaning": "social atmosphere"
    },
    {
        "id": "object-007",
        "category": "object",
        "kanji": "時計",
        "kana": "とけい",
        "meaning": "clock"
    },
    {
        "id": "funny-008",
        "category": "funny",
        "kanji": "へとへと",
        "kana": "へとへと",
        "meaning": "dead tired"
    },
    {
        "id": "concept-008",
        "category": "concept",
        "kanji": "間",
        "kana": "ま",
        "meaning": "meaningful pause"
    },
    {
        "id": "object-008",
        "category": "object",
        "kanji": "鏡",
        "kana": "かがみ",
        "meaning": "mirror"
    },
    {
        "id": "funny-009",
        "category": "funny",
        "kanji": "ぺこぺこ",
        "kana": "ぺこぺこ",
        "meaning": "very hungry"
    },
    {
        "id": "concept-009",
        "category": "concept",
        "kanji": "縁",
        "kana": "えん",
        "meaning": "meaningful connection"
    },
    {
        "id": "object-009",
        "category": "object",
        "kanji": "皿",
        "kana": "さら",
        "meaning": "plate"
    },
    {
        "id": "funny-010",
        "category": "funny",
        "kanji": "しょんぼり",
        "kana": "しょんぼり",
        "meaning": "crestfallen"
    },
    {
        "id": "concept-010",
        "category": "concept",
        "kanji": "侘び寂び",
        "kana": "わびさび",
        "meaning": "beauty in imperfection"
    },
    {
        "id": "object-010",
        "category": "object",
        "kanji": "茶碗",
        "kana": "ちゃわん",
        "meaning": "rice bowl"
    },
    {
        "id": "funny-011",
        "category": "funny",
        "kanji": "うとうと",
        "kana": "うとうと",
        "meaning": "dozing off"
    },
    {
        "id": "concept-011",
        "category": "concept",
        "kanji": "甘え",
        "kana": "あまえ",
        "meaning": "cozy dependence"
    },
    {
        "id": "object-011",
        "category": "object",
        "kanji": "箸",
        "kana": "はし",
        "meaning": "chopsticks"
    },
    {
        "id": "funny-012",
        "category": "funny",
        "kanji": "すやすや",
        "kana": "すやすや",
        "meaning": "sleeping peacefully"
    },
    {
        "id": "concept-012",
        "category": "concept",
        "kanji": "根性",
        "kana": "こんじょう",
        "meaning": "grit"
    },
    {
        "id": "object-012",
        "category": "object",
        "kanji": "湯のみ",
        "kana": "ゆのみ",
        "meaning": "teacup"
    },
    {
        "id": "funny-013",
        "category": "funny",
        "kanji": "ごろごろ",
        "kana": "ごろごろ",
        "meaning": "lounging around"
    },
    {
        "id": "concept-013",
        "category": "concept",
        "kanji": "我慢",
        "kana": "がまん",
        "meaning": "endurance"
    },
    {
        "id": "object-013",
        "category": "object",
        "kanji": "包丁",
        "kana": "ほうちょう",
        "meaning": "kitchen knife"
    },
    {
        "id": "funny-014",
        "category": "funny",
        "kanji": "のんびり",
        "kana": "のんびり",
        "meaning": "easygoing pace"
    },
    {
        "id": "concept-014",
        "category": "concept",
        "kanji": "思いやり",
        "kana": "おもいやり",
        "meaning": "thoughtfulness"
    },
    {
        "id": "object-014",
        "category": "object",
        "kanji": "まな板",
        "kana": "まないた",
        "meaning": "cutting board"
    },
    {
        "id": "funny-015",
        "category": "funny",
        "kanji": "ぎゅうぎゅう",
        "kana": "ぎゅうぎゅう",
        "meaning": "packed tight"
    },
    {
        "id": "concept-015",
        "category": "concept",
        "kanji": "気配り",
        "kana": "きくばり",
        "meaning": "attentiveness"
    },
    {
        "id": "object-015",
        "category": "object",
        "kanji": "鍋",
        "kana": "なべ",
        "meaning": "cooking pot"
    },
    {
        "id": "funny-016",
        "category": "funny",
        "kanji": "ばたばた",
        "kana": "ばたばた",
        "meaning": "hectic scramble"
    },
    {
        "id": "concept-016",
        "category": "concept",
        "kanji": "信頼",
        "kana": "しんらい",
        "meaning": "trust"
    },
    {
        "id": "object-016",
        "category": "object",
        "kanji": "やかん",
        "kana": "やかん",
        "meaning": "kettle"
    },
    {
        "id": "funny-017",
        "category": "funny",
        "kanji": "ぼんやり",
        "kana": "ぼんやり",
        "meaning": "absentminded haze"
    },
    {
        "id": "concept-017",
        "category": "concept",
        "kanji": "勇気",
        "kana": "ゆうき",
        "meaning": "courage"
    },
    {
        "id": "object-017",
        "category": "object",
        "kanji": "炊飯器",
        "kana": "すいはんき",
        "meaning": "rice cooker"
    },
    {
        "id": "funny-018",
        "category": "funny",
        "kanji": "そわそわ",
        "kana": "そわそわ",
        "meaning": "restless nerves"
    },
    {
        "id": "concept-018",
        "category": "concept",
        "kanji": "調和",
        "kana": "ちょうわ",
        "meaning": "harmony"
    },
    {
        "id": "object-018",
        "category": "object",
        "kanji": "電子レンジ",
        "kana": "でんしれんじ",
        "meaning": "microwave"
    },
    {
        "id": "funny-019",
        "category": "funny",
        "kanji": "にこにこ",
        "kana": "にこにこ",
        "meaning": "smiling brightly"
    },
    {
        "id": "concept-019",
        "category": "concept",
        "kanji": "静寂",
        "kana": "せいじゃく",
        "meaning": "stillness"
    },
    {
        "id": "object-019",
        "category": "object",
        "kanji": "トースター",
        "kana": "とーすたー",
        "meaning": "toaster"
    },
    {
        "id": "funny-020",
        "category": "funny",
        "kanji": "ぷんぷん",
        "kana": "ぷんぷん",
        "meaning": "fuming mad"
    },
    {
        "id": "concept-020",
        "category": "concept",
        "kanji": "余裕",
        "kana": "よゆう",
        "meaning": "breathing room"
    },
    {
        "id": "object-020",
        "category": "object",
        "kanji": "洗濯機",
        "kana": "せんたくき",
        "meaning": "washing machine"
    },
    {
        "id": "funny-021",
        "category": "funny",
        "kanji": "ぐるぐる",
        "kana": "ぐるぐる",
        "meaning": "spinning around"
    },
    {
        "id": "concept-021",
        "category": "concept",
        "kanji": "好奇心",
        "kana": "こうきしん",
        "meaning": "curiosity"
    },
    {
        "id": "object-021",
        "category": "object",
        "kanji": "掃除機",
        "kana": "そうじき",
        "meaning": "vacuum cleaner"
    },
    {
        "id": "funny-022",
        "category": "funny",
        "kanji": "くたくた",
        "kana": "くたくた",
        "meaning": "worn out"
    },
    {
        "id": "concept-022",
        "category": "concept",
        "kanji": "自由",
        "kana": "じゆう",
        "meaning": "freedom"
    },
    {
        "id": "object-022",
        "category": "object",
        "kanji": "扇風機",
        "kana": "せんぷうき",
        "meaning": "electric fan"
    },
    {
        "id": "funny-023",
        "category": "funny",
        "kanji": "じろじろ",
        "kana": "じろじろ",
        "meaning": "staring hard"
    },
    {
        "id": "concept-023",
        "category": "concept",
        "kanji": "希望",
        "kana": "きぼう",
        "meaning": "hope"
    },
    {
        "id": "object-023",
        "category": "object",
        "kanji": "ストーブ",
        "kana": "すとーぶ",
        "meaning": "heater"
    },
    {
        "id": "funny-024",
        "category": "funny",
        "kanji": "ちらちら",
        "kana": "ちらちら",
        "meaning": "glancing around"
    },
    {
        "id": "concept-024",
        "category": "concept",
        "kanji": "現実",
        "kana": "げんじつ",
        "meaning": "reality"
    },
    {
        "id": "object-024",
        "category": "object",
        "kanji": "毛布",
        "kana": "もうふ",
        "meaning": "blanket"
    },
    {
        "id": "funny-025",
        "category": "funny",
        "kanji": "もぐもぐ",
        "kana": "もぐもぐ",
        "meaning": "munching away"
    },
    {
        "id": "concept-025",
        "category": "concept",
        "kanji": "理想",
        "kana": "りそう",
        "meaning": "ideal"
    },
    {
        "id": "object-025",
        "category": "object",
        "kanji": "枕",
        "kana": "まくら",
        "meaning": "pillow"
    },
    {
        "id": "funny-026",
        "category": "funny",
        "kanji": "ぺらぺら",
        "kana": "ぺらぺら",
        "meaning": "chatterbox fluency"
    },
    {
        "id": "concept-026",
        "category": "concept",
        "kanji": "冒険",
        "kana": "ぼうけん",
        "meaning": "adventure"
    },
    {
        "id": "object-026",
        "category": "object",
        "kanji": "布団",
        "kana": "ふとん",
        "meaning": "futon"
    },
    {
        "id": "funny-027",
        "category": "funny",
        "kanji": "ふにゃふにゃ",
        "kana": "ふにゃふにゃ",
        "meaning": "floppy and limp"
    },
    {
        "id": "concept-027",
        "category": "concept",
        "kanji": "成長",
        "kana": "せいちょう",
        "meaning": "growth"
    },
    {
        "id": "object-027",
        "category": "object",
        "kanji": "本棚",
        "kana": "ほんだな",
        "meaning": "bookshelf"
    },
    {
        "id": "funny-028",
        "category": "funny",
        "kanji": "ごちゃごちゃ",
        "kana": "ごちゃごちゃ",
        "meaning": "cluttered chaos"
    },
    {
        "id": "concept-028",
        "category": "concept",
        "kanji": "挑戦",
        "kana": "ちょうせん",
        "meaning": "challenge"
    },
    {
        "id": "object-028",
        "category": "object",
        "kanji": "本",
        "kana": "ほん",
        "meaning": "book"
    },
    {
        "id": "funny-029",
        "category": "funny",
        "kanji": "きょろきょろ",
        "kana": "きょろきょろ",
        "meaning": "looking all around"
    },
    {
        "id": "concept-029",
        "category": "concept",
        "kanji": "工夫",
        "kana": "くふう",
        "meaning": "ingenuity"
    },
    {
        "id": "object-029",
        "category": "object",
        "kanji": "ノート",
        "kana": "のーと",
        "meaning": "notebook"
    },
    {
        "id": "funny-030",
        "category": "funny",
        "kanji": "もじもじ",
        "kana": "もじもじ",
        "meaning": "bashfully fidgeting"
    },
    {
        "id": "concept-030",
        "category": "concept",
        "kanji": "継続",
        "kana": "けいぞく",
        "meaning": "consistency"
    },
    {
        "id": "object-030",
        "category": "object",
        "kanji": "鉛筆",
        "kana": "えんぴつ",
        "meaning": "pencil"
    },
    {
        "id": "funny-031",
        "category": "funny",
        "kanji": "うきうき",
        "kana": "うきうき",
        "meaning": "buoyant excitement"
    },
    {
        "id": "concept-031",
        "category": "concept",
        "kanji": "習慣",
        "kana": "しゅうかん",
        "meaning": "habit"
    },
    {
        "id": "object-031",
        "category": "object",
        "kanji": "消しゴム",
        "kana": "けしごむ",
        "meaning": "eraser"
    },
    {
        "id": "funny-032",
        "category": "funny",
        "kanji": "いらいら",
        "kana": "いらいら",
        "meaning": "irritation"
    },
    {
        "id": "concept-032",
        "category": "concept",
        "kanji": "覚悟",
        "kana": "かくご",
        "meaning": "resolve"
    },
    {
        "id": "object-032",
        "category": "object",
        "kanji": "定規",
        "kana": "じょうぎ",
        "meaning": "ruler"
    },
    {
        "id": "funny-033",
        "category": "funny",
        "kanji": "ぐっすり",
        "kana": "ぐっすり",
        "meaning": "sound asleep"
    },
    {
        "id": "concept-033",
        "category": "concept",
        "kanji": "約束",
        "kana": "やくそく",
        "meaning": "promise"
    },
    {
        "id": "object-033",
        "category": "object",
        "kanji": "はさみ",
        "kana": "はさみ",
        "meaning": "scissors"
    },
    {
        "id": "funny-034",
        "category": "funny",
        "kanji": "ぽかぽか",
        "kana": "ぽかぽか",
        "meaning": "pleasantly warm"
    },
    {
        "id": "concept-034",
        "category": "concept",
        "kanji": "幸福",
        "kana": "こうふく",
        "meaning": "happiness"
    },
    {
        "id": "object-034",
        "category": "object",
        "kanji": "のり",
        "kana": "のり",
        "meaning": "glue"
    },
    {
        "id": "funny-035",
        "category": "funny",
        "kanji": "じめじめ",
        "kana": "じめじめ",
        "meaning": "damp and muggy"
    },
    {
        "id": "concept-035",
        "category": "concept",
        "kanji": "喜び",
        "kana": "よろこび",
        "meaning": "joy"
    },
    {
        "id": "object-035",
        "category": "object",
        "kanji": "付箋",
        "kana": "ふせん",
        "meaning": "sticky note"
    },
    {
        "id": "funny-036",
        "category": "funny",
        "kanji": "さらさら",
        "kana": "さらさら",
        "meaning": "silky smooth"
    },
    {
        "id": "concept-036",
        "category": "concept",
        "kanji": "悲しみ",
        "kana": "かなしみ",
        "meaning": "sadness"
    },
    {
        "id": "object-036",
        "category": "object",
        "kanji": "封筒",
        "kana": "ふうとう",
        "meaning": "envelope"
    },
    {
        "id": "funny-037",
        "category": "funny",
        "kanji": "ざらざら",
        "kana": "ざらざら",
        "meaning": "rough texture"
    },
    {
        "id": "concept-037",
        "category": "concept",
        "kanji": "怒り",
        "kana": "いかり",
        "meaning": "anger"
    },
    {
        "id": "object-037",
        "category": "object",
        "kanji": "切手",
        "kana": "きって",
        "meaning": "stamp"
    },
    {
        "id": "funny-038",
        "category": "funny",
        "kanji": "べたべた",
        "kana": "べたべた",
        "meaning": "sticky mess"
    },
    {
        "id": "concept-038",
        "category": "concept",
        "kanji": "不安",
        "kana": "ふあん",
        "meaning": "anxiety"
    },
    {
        "id": "object-038",
        "category": "object",
        "kanji": "かばん",
        "kana": "かばん",
        "meaning": "bag"
    },
    {
        "id": "funny-039",
        "category": "funny",
        "kanji": "こそこそ",
        "kana": "こそこそ",
        "meaning": "sneaking around"
    },
    {
        "id": "concept-039",
        "category": "concept",
        "kanji": "安心",
        "kana": "あんしん",
        "meaning": "peace of mind"
    },
    {
        "id": "object-039",
        "category": "object",
        "kanji": "財布",
        "kana": "さいふ",
        "meaning": "wallet"
    },
    {
        "id": "funny-040",
        "category": "funny",
        "kanji": "どんより",
        "kana": "どんより",
        "meaning": "gloomy heaviness"
    },
    {
        "id": "concept-040",
        "category": "concept",
        "kanji": "緊張",
        "kana": "きんちょう",
        "meaning": "tension"
    },
    {
        "id": "object-040",
        "category": "object",
        "kanji": "小銭入れ",
        "kana": "こぜにいれ",
        "meaning": "coin purse"
    },
    {
        "id": "funny-041",
        "category": "funny",
        "kanji": "にやにや",
        "kana": "にやにや",
        "meaning": "smug grin"
    },
    {
        "id": "concept-041",
        "category": "concept",
        "kanji": "誇り",
        "kana": "ほこり",
        "meaning": "pride"
    },
    {
        "id": "object-041",
        "category": "object",
        "kanji": "携帯電話",
        "kana": "けいたいでんわ",
        "meaning": "mobile phone"
    },
    {
        "id": "funny-042",
        "category": "funny",
        "kanji": "ぶつぶつ",
        "kana": "ぶつぶつ",
        "meaning": "muttering"
    },
    {
        "id": "concept-042",
        "category": "concept",
        "kanji": "謙虚",
        "kana": "けんきょ",
        "meaning": "humility"
    },
    {
        "id": "object-042",
        "category": "object",
        "kanji": "充電器",
        "kana": "じゅうでんき",
        "meaning": "charger"
    },
    {
        "id": "funny-043",
        "category": "funny",
        "kanji": "わいわい",
        "kana": "わいわい",
        "meaning": "lively chatter"
    },
    {
        "id": "concept-043",
        "category": "concept",
        "kanji": "敬意",
        "kana": "けいい",
        "meaning": "respect"
    },
    {
        "id": "object-043",
        "category": "object",
        "kanji": "イヤホン",
        "kana": "いやほん",
        "meaning": "earbuds"
    },
    {
        "id": "funny-044",
        "category": "funny",
        "kanji": "しーん",
        "kana": "しーん",
        "meaning": "total silence"
    },
    {
        "id": "concept-044",
        "category": "concept",
        "kanji": "集中",
        "kana": "しゅうちゅう",
        "meaning": "focus"
    },
    {
        "id": "object-044",
        "category": "object",
        "kanji": "パソコン",
        "kana": "ぱそこん",
        "meaning": "computer"
    },
    {
        "id": "funny-045",
        "category": "funny",
        "kanji": "ずるずる",
        "kana": "ずるずる",
        "meaning": "slurping drag"
    },
    {
        "id": "concept-045",
        "category": "concept",
        "kanji": "直感",
        "kana": "ちょっかん",
        "meaning": "intuition"
    },
    {
        "id": "object-045",
        "category": "object",
        "kanji": "マウス",
        "kana": "まうす",
        "meaning": "mouse"
    },
    {
        "id": "funny-046",
        "category": "funny",
        "kanji": "こつこつ",
        "kana": "こつこつ",
        "meaning": "steady effort"
    },
    {
        "id": "concept-046",
        "category": "concept",
        "kanji": "誠実",
        "kana": "せいじつ",
        "meaning": "sincerity"
    },
    {
        "id": "object-046",
        "category": "object",
        "kanji": "キーボード",
        "kana": "きーぼーど",
        "meaning": "keyboard"
    },
    {
        "id": "funny-047",
        "category": "funny",
        "kanji": "ぱちぱち",
        "kana": "ぱちぱち",
        "meaning": "crackling applause"
    },
    {
        "id": "concept-047",
        "category": "concept",
        "kanji": "素直",
        "kana": "すなお",
        "meaning": "openness"
    },
    {
        "id": "object-047",
        "category": "object",
        "kanji": "画面",
        "kana": "がめん",
        "meaning": "screen"
    },
    {
        "id": "funny-048",
        "category": "funny",
        "kanji": "ぼろぼろ",
        "kana": "ぼろぼろ",
        "meaning": "ragged and worn"
    },
    {
        "id": "concept-048",
        "category": "concept",
        "kanji": "柔軟性",
        "kana": "じゅうなんせい",
        "meaning": "flexibility"
    },
    {
        "id": "object-048",
        "category": "object",
        "kanji": "カメラ",
        "kana": "かめら",
        "meaning": "camera"
    },
    {
        "id": "funny-049",
        "category": "funny",
        "kanji": "ぎりぎり",
        "kana": "ぎりぎり",
        "meaning": "just barely"
    },
    {
        "id": "concept-049",
        "category": "concept",
        "kanji": "責任",
        "kana": "せきにん",
        "meaning": "responsibility"
    },
    {
        "id": "object-049",
        "category": "object",
        "kanji": "三脚",
        "kana": "さんきゃく",
        "meaning": "tripod"
    },
    {
        "id": "funny-050",
        "category": "funny",
        "kanji": "めちゃくちゃ",
        "kana": "めちゃくちゃ",
        "meaning": "total mess"
    },
    {
        "id": "concept-050",
        "category": "concept",
        "kanji": "好意",
        "kana": "こうい",
        "meaning": "goodwill"
    },
    {
        "id": "object-050",
        "category": "object",
        "kanji": "懐中電灯",
        "kana": "かいちゅうでんとう",
        "meaning": "flashlight"
    },
    {
        "id": "funny-051",
        "category": "funny",
        "kanji": "ふらふら",
        "kana": "ふらふら",
        "meaning": "woozy wobble"
    },
    {
        "id": "concept-051",
        "category": "concept",
        "kanji": "覚醒",
        "kana": "かくせい",
        "meaning": "awakening"
    },
    {
        "id": "object-051",
        "category": "object",
        "kanji": "電池",
        "kana": "でんち",
        "meaning": "battery"
    },
    {
        "id": "funny-052",
        "category": "funny",
        "kanji": "ぷりぷり",
        "kana": "ぷりぷり",
        "meaning": "pouting huff"
    },
    {
        "id": "concept-052",
        "category": "concept",
        "kanji": "内省",
        "kana": "ないせい",
        "meaning": "introspection"
    },
    {
        "id": "object-052",
        "category": "object",
        "kanji": "延長コード",
        "kana": "えんちょうこーど",
        "meaning": "extension cord"
    },
    {
        "id": "funny-053",
        "category": "funny",
        "kanji": "ぴょんぴょん",
        "kana": "ぴょんぴょん",
        "meaning": "hopping around"
    },
    {
        "id": "concept-053",
        "category": "concept",
        "kanji": "共感",
        "kana": "きょうかん",
        "meaning": "empathy"
    },
    {
        "id": "object-053",
        "category": "object",
        "kanji": "ごみ箱",
        "kana": "ごみばこ",
        "meaning": "trash can"
    },
    {
        "id": "funny-054",
        "category": "funny",
        "kanji": "どんどん",
        "kana": "どんどん",
        "meaning": "rapidly and boldly"
    },
    {
        "id": "concept-054",
        "category": "concept",
        "kanji": "愛情",
        "kana": "あいじょう",
        "meaning": "affection"
    },
    {
        "id": "object-054",
        "category": "object",
        "kanji": "ティッシュ",
        "kana": "てぃっしゅ",
        "meaning": "tissues"
    },
    {
        "id": "funny-055",
        "category": "funny",
        "kanji": "ころころ",
        "kana": "ころころ",
        "meaning": "rolling about"
    },
    {
        "id": "concept-055",
        "category": "concept",
        "kanji": "絆",
        "kana": "きずな",
        "meaning": "bond"
    },
    {
        "id": "object-055",
        "category": "object",
        "kanji": "歯ブラシ",
        "kana": "はぶらし",
        "meaning": "toothbrush"
    },
    {
        "id": "funny-056",
        "category": "funny",
        "kanji": "わんわん",
        "kana": "わんわん",
        "meaning": "barking loudly"
    },
    {
        "id": "concept-056",
        "category": "concept",
        "kanji": "努力",
        "kana": "どりょく",
        "meaning": "effort"
    },
    {
        "id": "object-056",
        "category": "object",
        "kanji": "歯みがき粉",
        "kana": "はみがきこ",
        "meaning": "toothpaste"
    },
    {
        "id": "funny-057",
        "category": "funny",
        "kanji": "にゃーにゃー",
        "kana": "にゃーにゃー",
        "meaning": "meowing away"
    },
    {
        "id": "concept-057",
        "category": "concept",
        "kanji": "忍耐",
        "kana": "にんたい",
        "meaning": "patience"
    },
    {
        "id": "object-057",
        "category": "object",
        "kanji": "石けん",
        "kana": "せっけん",
        "meaning": "soap"
    },
    {
        "id": "funny-058",
        "category": "funny",
        "kanji": "ぴんぴん",
        "kana": "ぴんぴん",
        "meaning": "full of energy"
    },
    {
        "id": "concept-058",
        "category": "concept",
        "kanji": "熱意",
        "kana": "ねつい",
        "meaning": "enthusiasm"
    },
    {
        "id": "object-058",
        "category": "object",
        "kanji": "タオル",
        "kana": "たおる",
        "meaning": "towel"
    },
    {
        "id": "funny-059",
        "category": "funny",
        "kanji": "ぎらぎら",
        "kana": "ぎらぎら",
        "meaning": "glaring intensity"
    },
    {
        "id": "concept-059",
        "category": "concept",
        "kanji": "向上心",
        "kana": "こうじょうしん",
        "meaning": "drive to improve"
    },
    {
        "id": "object-059",
        "category": "object",
        "kanji": "くし",
        "kana": "くし",
        "meaning": "comb"
    },
    {
        "id": "funny-060",
        "category": "funny",
        "kanji": "すべすべ",
        "kana": "すべすべ",
        "meaning": "velvety smooth"
    },
    {
        "id": "concept-060",
        "category": "concept",
        "kanji": "充実",
        "kana": "じゅうじつ",
        "meaning": "fulfillment"
    },
    {
        "id": "object-060",
        "category": "object",
        "kanji": "爪切り",
        "kana": "つめきり",
        "meaning": "nail clippers"
    },
    {
        "id": "funny-061",
        "category": "funny",
        "kanji": "ぷかぷか",
        "kana": "ぷかぷか",
        "meaning": "bobbing afloat"
    },
    {
        "id": "concept-061",
        "category": "concept",
        "kanji": "満足",
        "kana": "まんぞく",
        "meaning": "satisfaction"
    },
    {
        "id": "object-061",
        "category": "object",
        "kanji": "眼鏡",
        "kana": "めがね",
        "meaning": "glasses"
    },
    {
        "id": "funny-062",
        "category": "funny",
        "kanji": "しとしと",
        "kana": "しとしと",
        "meaning": "soft steady rain"
    },
    {
        "id": "concept-062",
        "category": "concept",
        "kanji": "快適",
        "kana": "かいてき",
        "meaning": "comfort"
    },
    {
        "id": "object-062",
        "category": "object",
        "kanji": "帽子",
        "kana": "ぼうし",
        "meaning": "hat"
    },
    {
        "id": "funny-063",
        "category": "funny",
        "kanji": "がたがた",
        "kana": "がたがた",
        "meaning": "rattling shake"
    },
    {
        "id": "concept-063",
        "category": "concept",
        "kanji": "平和",
        "kana": "へいわ",
        "meaning": "peace"
    },
    {
        "id": "object-063",
        "category": "object",
        "kanji": "手袋",
        "kana": "てぶくろ",
        "meaning": "gloves"
    },
    {
        "id": "funny-064",
        "category": "funny",
        "kanji": "ざわざわ",
        "kana": "ざわざわ",
        "meaning": "noisy rustle"
    },
    {
        "id": "concept-064",
        "category": "concept",
        "kanji": "秩序",
        "kana": "ちつじょ",
        "meaning": "order"
    },
    {
        "id": "object-064",
        "category": "object",
        "kanji": "靴下",
        "kana": "くつした",
        "meaning": "socks"
    },
    {
        "id": "funny-065",
        "category": "funny",
        "kanji": "ほかほか",
        "kana": "ほかほか",
        "meaning": "piping hot"
    },
    {
        "id": "concept-065",
        "category": "concept",
        "kanji": "混乱",
        "kana": "こんらん",
        "meaning": "confusion"
    },
    {
        "id": "object-065",
        "category": "object",
        "kanji": "靴",
        "kana": "くつ",
        "meaning": "shoes"
    },
    {
        "id": "funny-066",
        "category": "funny",
        "kanji": "たまたま",
        "kana": "たまたま",
        "meaning": "by pure chance"
    },
    {
        "id": "concept-066",
        "category": "concept",
        "kanji": "理解",
        "kana": "りかい",
        "meaning": "understanding"
    },
    {
        "id": "object-066",
        "category": "object",
        "kanji": "上着",
        "kana": "うわぎ",
        "meaning": "jacket"
    },
    {
        "id": "funny-067",
        "category": "funny",
        "kanji": "くるくる",
        "kana": "くるくる",
        "meaning": "twirling round"
    },
    {
        "id": "concept-067",
        "category": "concept",
        "kanji": "認識",
        "kana": "にんしき",
        "meaning": "awareness"
    },
    {
        "id": "object-067",
        "category": "object",
        "kanji": "ベルト",
        "kana": "べると",
        "meaning": "belt"
    },
    {
        "id": "funny-068",
        "category": "funny",
        "kanji": "しっかり",
        "kana": "しっかり",
        "meaning": "rock solid"
    },
    {
        "id": "concept-068",
        "category": "concept",
        "kanji": "発見",
        "kana": "はっけん",
        "meaning": "discovery"
    },
    {
        "id": "object-068",
        "category": "object",
        "kanji": "ボタン",
        "kana": "ぼたん",
        "meaning": "button"
    },
    {
        "id": "funny-069",
        "category": "funny",
        "kanji": "だらだら",
        "kana": "だらだら",
        "meaning": "lazily dragging on"
    },
    {
        "id": "concept-069",
        "category": "concept",
        "kanji": "閃き",
        "kana": "ひらめき",
        "meaning": "flash of insight"
    },
    {
        "id": "object-069",
        "category": "object",
        "kanji": "針",
        "kana": "はり",
        "meaning": "needle"
    },
    {
        "id": "funny-070",
        "category": "funny",
        "kanji": "きっちり",
        "kana": "きっちり",
        "meaning": "exactly right"
    },
    {
        "id": "concept-070",
        "category": "concept",
        "kanji": "発想",
        "kana": "はっそう",
        "meaning": "idea"
    },
    {
        "id": "object-070",
        "category": "object",
        "kanji": "糸",
        "kana": "いと",
        "meaning": "thread"
    },
    {
        "id": "funny-071",
        "category": "funny",
        "kanji": "ぬくぬく",
        "kana": "ぬくぬく",
        "meaning": "cozy warmth"
    },
    {
        "id": "concept-071",
        "category": "concept",
        "kanji": "発明",
        "kana": "はつめい",
        "meaning": "invention"
    },
    {
        "id": "object-071",
        "category": "object",
        "kanji": "ミシン",
        "kana": "みしん",
        "meaning": "sewing machine"
    },
    {
        "id": "funny-072",
        "category": "funny",
        "kanji": "ひそひそ",
        "kana": "ひそひそ",
        "meaning": "whispering softly"
    },
    {
        "id": "concept-072",
        "category": "concept",
        "kanji": "余韻",
        "kana": "よいん",
        "meaning": "lingering afterglow"
    },
    {
        "id": "object-072",
        "category": "object",
        "kanji": "巻尺",
        "kana": "まきじゃく",
        "meaning": "tape measure"
    },
    {
        "id": "funny-073",
        "category": "funny",
        "kanji": "ぐんぐん",
        "kana": "ぐんぐん",
        "meaning": "steadily surging"
    },
    {
        "id": "concept-073",
        "category": "concept",
        "kanji": "余白",
        "kana": "よはく",
        "meaning": "open breathing space"
    },
    {
        "id": "object-073",
        "category": "object",
        "kanji": "ドライバー",
        "kana": "どらいばー",
        "meaning": "screwdriver"
    },
    {
        "id": "funny-074",
        "category": "funny",
        "kanji": "もりもり",
        "kana": "もりもり",
        "meaning": "full of pep"
    },
    {
        "id": "concept-074",
        "category": "concept",
        "kanji": "美意識",
        "kana": "びいしき",
        "meaning": "aesthetic sense"
    },
    {
        "id": "object-074",
        "category": "object",
        "kanji": "のこぎり",
        "kana": "のこぎり",
        "meaning": "saw"
    },
    {
        "id": "funny-075",
        "category": "funny",
        "kanji": "ぱらぱら",
        "kana": "ぱらぱら",
        "meaning": "scattered bits"
    },
    {
        "id": "concept-075",
        "category": "concept",
        "kanji": "礼儀",
        "kana": "れいぎ",
        "meaning": "etiquette"
    },
    {
        "id": "object-075",
        "category": "object",
        "kanji": "ペンチ",
        "kana": "ぺんち",
        "meaning": "pliers"
    },
    {
        "id": "funny-076",
        "category": "funny",
        "kanji": "ぞろぞろ",
        "kana": "ぞろぞろ",
        "meaning": "trailing along"
    },
    {
        "id": "concept-076",
        "category": "concept",
        "kanji": "義理",
        "kana": "ぎり",
        "meaning": "social duty"
    },
    {
        "id": "object-076",
        "category": "object",
        "kanji": "ねじ",
        "kana": "ねじ",
        "meaning": "screw"
    },
    {
        "id": "funny-077",
        "category": "funny",
        "kanji": "ちゃっかり",
        "kana": "ちゃっかり",
        "meaning": "slyly clever"
    },
    {
        "id": "concept-077",
        "category": "concept",
        "kanji": "配慮",
        "kana": "はいりょ",
        "meaning": "consideration"
    },
    {
        "id": "object-077",
        "category": "object",
        "kanji": "くぎ",
        "kana": "くぎ",
        "meaning": "nail"
    },
    {
        "id": "funny-078",
        "category": "funny",
        "kanji": "まごまご",
        "kana": "まごまご",
        "meaning": "flustered confusion"
    },
    {
        "id": "concept-078",
        "category": "concept",
        "kanji": "無念",
        "kana": "むねん",
        "meaning": "bitter regret"
    },
    {
        "id": "object-078",
        "category": "object",
        "kanji": "箱",
        "kana": "はこ",
        "meaning": "box"
    },
    {
        "id": "funny-079",
        "category": "funny",
        "kanji": "よろよろ",
        "kana": "よろよろ",
        "meaning": "staggering weakly"
    },
    {
        "id": "concept-079",
        "category": "concept",
        "kanji": "心得",
        "kana": "こころえ",
        "meaning": "guiding principle"
    },
    {
        "id": "object-079",
        "category": "object",
        "kanji": "籠",
        "kana": "かご",
        "meaning": "basket"
    },
    {
        "id": "funny-080",
        "category": "funny",
        "kanji": "むずむず",
        "kana": "むずむず",
        "meaning": "itchy restlessness"
    },
    {
        "id": "concept-080",
        "category": "concept",
        "kanji": "達成",
        "kana": "たっせい",
        "meaning": "achievement"
    },
    {
        "id": "object-080",
        "category": "object",
        "kanji": "花瓶",
        "kana": "かびん",
        "meaning": "vase"
    },
    {
        "id": "funny-081",
        "category": "funny",
        "kanji": "げっそり",
        "kana": "げっそり",
        "meaning": "haggard and drained"
    },
    {
        "id": "concept-081",
        "category": "concept",
        "kanji": "挫折",
        "kana": "ざせつ",
        "meaning": "setback"
    },
    {
        "id": "object-081",
        "category": "object",
        "kanji": "ろうそく",
        "kana": "ろうそく",
        "meaning": "candle"
    },
    {
        "id": "funny-082",
        "category": "funny",
        "kanji": "ほろほろ",
        "kana": "ほろほろ",
        "meaning": "gently falling apart"
    },
    {
        "id": "concept-082",
        "category": "concept",
        "kanji": "反省",
        "kana": "はんせい",
        "meaning": "reflection"
    },
    {
        "id": "object-082",
        "category": "object",
        "kanji": "ライター",
        "kana": "らいたー",
        "meaning": "lighter"
    },
    {
        "id": "funny-083",
        "category": "funny",
        "kanji": "きびきび",
        "kana": "きびきび",
        "meaning": "brisk and snappy"
    },
    {
        "id": "concept-083",
        "category": "concept",
        "kanji": "解放",
        "kana": "かいほう",
        "meaning": "liberation"
    },
    {
        "id": "object-083",
        "category": "object",
        "kanji": "マッチ",
        "kana": "まっち",
        "meaning": "match"
    },
    {
        "id": "funny-084",
        "category": "funny",
        "kanji": "ひらひら",
        "kana": "ひらひら",
        "meaning": "fluttering lightly"
    },
    {
        "id": "concept-084",
        "category": "concept",
        "kanji": "克服",
        "kana": "こくふく",
        "meaning": "overcoming"
    },
    {
        "id": "object-084",
        "category": "object",
        "kanji": "カーテン",
        "kana": "かーてん",
        "meaning": "curtain"
    },
    {
        "id": "funny-085",
        "category": "funny",
        "kanji": "ぺたぺた",
        "kana": "ぺたぺた",
        "meaning": "pattering and sticking"
    },
    {
        "id": "concept-085",
        "category": "concept",
        "kanji": "対話",
        "kana": "たいわ",
        "meaning": "dialogue"
    },
    {
        "id": "object-085",
        "category": "object",
        "kanji": "座布団",
        "kana": "ざぶとん",
        "meaning": "floor cushion"
    },
    {
        "id": "funny-086",
        "category": "funny",
        "kanji": "もやもや",
        "kana": "もやもや",
        "meaning": "hazy unease"
    },
    {
        "id": "concept-086",
        "category": "concept",
        "kanji": "沈黙",
        "kana": "ちんもく",
        "meaning": "silence"
    },
    {
        "id": "object-086",
        "category": "object",
        "kanji": "玄関マット",
        "kana": "げんかんまっと",
        "meaning": "doormat"
    },
    {
        "id": "funny-087",
        "category": "funny",
        "kanji": "かちかち",
        "kana": "かちかち",
        "meaning": "rock hard"
    },
    {
        "id": "concept-087",
        "category": "concept",
        "kanji": "誘惑",
        "kana": "ゆうわく",
        "meaning": "temptation"
    },
    {
        "id": "object-087",
        "category": "object",
        "kanji": "じょうろ",
        "kana": "じょうろ",
        "meaning": "watering can"
    },
    {
        "id": "funny-088",
        "category": "funny",
        "kanji": "すかすか",
        "kana": "すかすか",
        "meaning": "full of gaps"
    },
    {
        "id": "concept-088",
        "category": "concept",
        "kanji": "自信",
        "kana": "じしん",
        "meaning": "confidence"
    },
    {
        "id": "object-088",
        "category": "object",
        "kanji": "ほうき",
        "kana": "ほうき",
        "meaning": "broom"
    },
    {
        "id": "funny-089",
        "category": "funny",
        "kanji": "ごしごし",
        "kana": "ごしごし",
        "meaning": "scrubbing hard"
    },
    {
        "id": "concept-089",
        "category": "concept",
        "kanji": "自覚",
        "kana": "じかく",
        "meaning": "self-awareness"
    },
    {
        "id": "object-089",
        "category": "object",
        "kanji": "ちりとり",
        "kana": "ちりとり",
        "meaning": "dustpan"
    },
    {
        "id": "funny-090",
        "category": "funny",
        "kanji": "むにむに",
        "kana": "むにむに",
        "meaning": "squishy texture"
    },
    {
        "id": "concept-090",
        "category": "concept",
        "kanji": "価値",
        "kana": "かち",
        "meaning": "value"
    },
    {
        "id": "object-090",
        "category": "object",
        "kanji": "バケツ",
        "kana": "ばけつ",
        "meaning": "bucket"
    },
    {
        "id": "funny-091",
        "category": "funny",
        "kanji": "ぽろぽろ",
        "kana": "ぽろぽろ",
        "meaning": "falling in drops"
    },
    {
        "id": "concept-091",
        "category": "concept",
        "kanji": "感謝",
        "kana": "かんしゃ",
        "meaning": "gratitude"
    },
    {
        "id": "object-091",
        "category": "object",
        "kanji": "洗剤",
        "kana": "せんざい",
        "meaning": "detergent"
    },
    {
        "id": "funny-092",
        "category": "funny",
        "kanji": "ぱんぱん",
        "kana": "ぱんぱん",
        "meaning": "stuffed full"
    },
    {
        "id": "concept-092",
        "category": "concept",
        "kanji": "親切",
        "kana": "しんせつ",
        "meaning": "kindness"
    },
    {
        "id": "object-092",
        "category": "object",
        "kanji": "スポンジ",
        "kana": "すぽんじ",
        "meaning": "sponge"
    },
    {
        "id": "funny-093",
        "category": "funny",
        "kanji": "きんきん",
        "kana": "きんきん",
        "meaning": "piercingly shrill"
    },
    {
        "id": "concept-093",
        "category": "concept",
        "kanji": "幸運",
        "kana": "こううん",
        "meaning": "good fortune"
    },
    {
        "id": "object-093",
        "category": "object",
        "kanji": "石けん入れ",
        "kana": "せっけんいれ",
        "meaning": "soap dish"
    },
    {
        "id": "funny-094",
        "category": "funny",
        "kanji": "どろどろ",
        "kana": "どろどろ",
        "meaning": "sludgy mess"
    },
    {
        "id": "concept-094",
        "category": "concept",
        "kanji": "偶然",
        "kana": "ぐうぜん",
        "meaning": "coincidence"
    },
    {
        "id": "object-094",
        "category": "object",
        "kanji": "ハンガー",
        "kana": "はんがー",
        "meaning": "hanger"
    },
    {
        "id": "funny-095",
        "category": "funny",
        "kanji": "へらへら",
        "kana": "へらへら",
        "meaning": "foolish grin"
    },
    {
        "id": "concept-095",
        "category": "concept",
        "kanji": "必然",
        "kana": "ひつぜん",
        "meaning": "inevitability"
    },
    {
        "id": "object-095",
        "category": "object",
        "kanji": "洗濯ばさみ",
        "kana": "せんたくばさみ",
        "meaning": "clothespin"
    },
    {
        "id": "funny-096",
        "category": "funny",
        "kanji": "こてこて",
        "kana": "こてこて",
        "meaning": "over-the-top style"
    },
    {
        "id": "concept-096",
        "category": "concept",
        "kanji": "孤独",
        "kana": "こどく",
        "meaning": "solitude"
    },
    {
        "id": "object-096",
        "category": "object",
        "kanji": "アイロン",
        "kana": "あいろん",
        "meaning": "iron"
    },
    {
        "id": "funny-097",
        "category": "funny",
        "kanji": "うじゃうじゃ",
        "kana": "うじゃうじゃ",
        "meaning": "swarming all over"
    },
    {
        "id": "concept-097",
        "category": "concept",
        "kanji": "仲間意識",
        "kana": "なかまいしき",
        "meaning": "camaraderie"
    },
    {
        "id": "object-097",
        "category": "object",
        "kanji": "アイロン台",
        "kana": "あいろんだい",
        "meaning": "ironing board"
    },
    {
        "id": "funny-098",
        "category": "funny",
        "kanji": "ひやひや",
        "kana": "ひやひや",
        "meaning": "edge-of-seat nerves"
    },
    {
        "id": "concept-098",
        "category": "concept",
        "kanji": "愛着",
        "kana": "あいちゃく",
        "meaning": "fond attachment"
    },
    {
        "id": "object-098",
        "category": "object",
        "kanji": "水筒",
        "kana": "すいとう",
        "meaning": "thermos bottle"
    },
    {
        "id": "funny-099",
        "category": "funny",
        "kanji": "てくてく",
        "kana": "てくてく",
        "meaning": "toddling along"
    },
    {
        "id": "concept-099",
        "category": "concept",
        "kanji": "自立",
        "kana": "じりつ",
        "meaning": "independence"
    },
    {
        "id": "object-099",
        "category": "object",
        "kanji": "弁当箱",
        "kana": "べんとうばこ",
        "meaning": "lunch box"
    },
    {
        "id": "funny-100",
        "category": "funny",
        "kanji": "わさわさ",
        "kana": "わさわさ",
        "meaning": "rustling bustle"
    },
    {
        "id": "concept-100",
        "category": "concept",
        "kanji": "依存",
        "kana": "いぞん",
        "meaning": "dependence"
    },
    {
        "id": "object-100",
        "category": "object",
        "kanji": "しゃもじ",
        "kana": "しゃもじ",
        "meaning": "rice paddle"
    },
    {
        "id": "funny-101",
        "category": "funny",
        "kanji": "ぐしゃぐしゃ",
        "kana": "ぐしゃぐしゃ",
        "meaning": "crumpled mess"
    },
    {
        "id": "concept-101",
        "category": "concept",
        "kanji": "真心",
        "kana": "まごころ",
        "meaning": "sincerity of heart"
    },
    {
        "id": "object-101",
        "category": "object",
        "kanji": "ペンケース",
        "kana": "ぺんけーす",
        "meaning": "pencil case"
    },
    {
        "id": "funny-102",
        "category": "funny",
        "kanji": "ぴたり",
        "kana": "ぴたり",
        "meaning": "right on the mark"
    },
    {
        "id": "concept-102",
        "category": "concept",
        "kanji": "気遣い",
        "kana": "きづかい",
        "meaning": "mindful concern"
    },
    {
        "id": "object-102",
        "category": "object",
        "kanji": "ホッチキス",
        "kana": "ほっちきす",
        "meaning": "stapler"
    },
    {
        "id": "funny-103",
        "category": "funny",
        "kanji": "こってり",
        "kana": "こってり",
        "meaning": "rich and heavy"
    },
    {
        "id": "concept-103",
        "category": "concept",
        "kanji": "決意",
        "kana": "けつい",
        "meaning": "determination"
    },
    {
        "id": "object-103",
        "category": "object",
        "kanji": "クリップ",
        "kana": "くりっぷ",
        "meaning": "paper clip"
    },
    {
        "id": "funny-104",
        "category": "funny",
        "kanji": "しなしな",
        "kana": "しなしな",
        "meaning": "wilted and limp"
    },
    {
        "id": "concept-104",
        "category": "concept",
        "kanji": "納得",
        "kana": "なっとく",
        "meaning": "satisfied understanding"
    },
    {
        "id": "object-104",
        "category": "object",
        "kanji": "穴あけパンチ",
        "kana": "あなあけぱんち",
        "meaning": "hole punch"
    },
    {
        "id": "funny-105",
        "category": "funny",
        "kanji": "くねくね",
        "kana": "くねくね",
        "meaning": "wriggling around"
    },
    {
        "id": "concept-105",
        "category": "concept",
        "kanji": "受容",
        "kana": "じゅよう",
        "meaning": "acceptance"
    },
    {
        "id": "object-105",
        "category": "object",
        "kanji": "電卓",
        "kana": "でんたく",
        "meaning": "calculator"
    },
    {
        "id": "funny-106",
        "category": "funny",
        "kanji": "ふるふる",
        "kana": "ふるふる",
        "meaning": "trembling lightly"
    },
    {
        "id": "concept-106",
        "category": "concept",
        "kanji": "安堵",
        "kana": "あんど",
        "meaning": "relief"
    },
    {
        "id": "object-106",
        "category": "object",
        "kanji": "メモ帳",
        "kana": "めもちょう",
        "meaning": "memo pad"
    },
    {
        "id": "funny-107",
        "category": "funny",
        "kanji": "ばきばき",
        "kana": "ばきばき",
        "meaning": "stiff and cracking"
    },
    {
        "id": "concept-107",
        "category": "concept",
        "kanji": "一体感",
        "kana": "いったいかん",
        "meaning": "sense of unity"
    },
    {
        "id": "object-107",
        "category": "object",
        "kanji": "しおり",
        "kana": "しおり",
        "meaning": "bookmark"
    },
    {
        "id": "funny-108",
        "category": "funny",
        "kanji": "ぽつぽつ",
        "kana": "ぽつぽつ",
        "meaning": "in sparse drops"
    },
    {
        "id": "concept-108",
        "category": "concept",
        "kanji": "本気",
        "kana": "ほんき",
        "meaning": "serious intent"
    },
    {
        "id": "object-108",
        "category": "object",
        "kanji": "便箋",
        "kana": "びんせん",
        "meaning": "letter paper"
    },
    {
        "id": "funny-109",
        "category": "funny",
        "kanji": "じわじわ",
        "kana": "じわじわ",
        "meaning": "creeping slowly"
    },
    {
        "id": "concept-109",
        "category": "concept",
        "kanji": "信念",
        "kana": "しんねん",
        "meaning": "conviction"
    },
    {
        "id": "object-109",
        "category": "object",
        "kanji": "印鑑",
        "kana": "いんかん",
        "meaning": "personal seal"
    },
    {
        "id": "funny-110",
        "category": "funny",
        "kanji": "ぷにぷに",
        "kana": "ぷにぷに",
        "meaning": "squishy and soft"
    },
    {
        "id": "concept-110",
        "category": "concept",
        "kanji": "品格",
        "kana": "ひんかく",
        "meaning": "dignity"
    },
    {
        "id": "object-110",
        "category": "object",
        "kanji": "名刺入れ",
        "kana": "めいしいれ",
        "meaning": "card holder"
    },
    {
        "id": "funny-111",
        "category": "funny",
        "kanji": "がぶがぶ",
        "kana": "がぶがぶ",
        "meaning": "gulping greedily"
    },
    {
        "id": "concept-111",
        "category": "concept",
        "kanji": "純粋さ",
        "kana": "じゅんすいさ",
        "meaning": "purity"
    },
    {
        "id": "object-111",
        "category": "object",
        "kanji": "湯たんぽ",
        "kana": "ゆたんぽ",
        "meaning": "hot water bottle"
    },
    {
        "id": "funny-112",
        "category": "funny",
        "kanji": "めそめそ",
        "kana": "めそめそ",
        "meaning": "sniffling sadly"
    },
    {
        "id": "concept-112",
        "category": "concept",
        "kanji": "情熱",
        "kana": "じょうねつ",
        "meaning": "passion"
    },
    {
        "id": "object-112",
        "category": "object",
        "kanji": "掛け布団",
        "kana": "かけぶとん",
        "meaning": "comforter"
    },
    {
        "id": "funny-113",
        "category": "funny",
        "kanji": "きゅんきゅん",
        "kana": "きゅんきゅん",
        "meaning": "heart-tugging squeeze"
    },
    {
        "id": "concept-113",
        "category": "concept",
        "kanji": "遠慮",
        "kana": "えんりょ",
        "meaning": "social restraint"
    },
    {
        "id": "object-113",
        "category": "object",
        "kanji": "目覚まし時計",
        "kana": "めざましどけい",
        "meaning": "alarm clock"
    },
    {
        "id": "funny-114",
        "category": "funny",
        "kanji": "がみがみ",
        "kana": "がみがみ",
        "meaning": "nagging nonstop"
    },
    {
        "id": "concept-114",
        "category": "concept",
        "kanji": "共鳴",
        "kana": "きょうめい",
        "meaning": "resonance"
    },
    {
        "id": "object-114",
        "category": "object",
        "kanji": "体温計",
        "kana": "たいおんけい",
        "meaning": "thermometer"
    },
    {
        "id": "funny-115",
        "category": "funny",
        "kanji": "ほわほわ",
        "kana": "ほわほわ",
        "meaning": "airy and dreamy"
    },
    {
        "id": "concept-115",
        "category": "concept",
        "kanji": "愛嬌",
        "kana": "あいきょう",
        "meaning": "natural charm"
    },
    {
        "id": "object-115",
        "category": "object",
        "kanji": "爪やすり",
        "kana": "つめやすり",
        "meaning": "nail file"
    },
    {
        "id": "funny-116",
        "category": "funny",
        "kanji": "びしょびしょ",
        "kana": "びしょびしょ",
        "meaning": "soaking wet"
    },
    {
        "id": "concept-116",
        "category": "concept",
        "kanji": "思索",
        "kana": "しさく",
        "meaning": "contemplation"
    },
    {
        "id": "object-116",
        "category": "object",
        "kanji": "絆創膏",
        "kana": "ばんそうこう",
        "meaning": "adhesive bandage"
    },
    {
        "id": "funny-117",
        "category": "funny",
        "kanji": "ちまちま",
        "kana": "ちまちま",
        "meaning": "fussing over tiny bits"
    },
    {
        "id": "concept-117",
        "category": "concept",
        "kanji": "自尊心",
        "kana": "じそんしん",
        "meaning": "self-respect"
    },
    {
        "id": "object-117",
        "category": "object",
        "kanji": "ピンセット",
        "kana": "ぴんせっと",
        "meaning": "tweezers"
    },
    {
        "id": "funny-118",
        "category": "funny",
        "kanji": "ひりひり",
        "kana": "ひりひり",
        "meaning": "stinging pain"
    },
    {
        "id": "concept-118",
        "category": "concept",
        "kanji": "余暇",
        "kana": "よか",
        "meaning": "leisure time"
    },
    {
        "id": "object-118",
        "category": "object",
        "kanji": "マグカップ",
        "kana": "まぐかっぷ",
        "meaning": "mug"
    },
    {
        "id": "funny-119",
        "category": "funny",
        "kanji": "どたばた",
        "kana": "どたばた",
        "meaning": "slapstick commotion"
    },
    {
        "id": "concept-119",
        "category": "concept",
        "kanji": "没頭",
        "kana": "ぼっとう",
        "meaning": "deep absorption"
    },
    {
        "id": "object-119",
        "category": "object",
        "kanji": "霧吹き",
        "kana": "きりふき",
        "meaning": "spray bottle"
    },
    {
        "id": "funny-120",
        "category": "funny",
        "kanji": "ぐにゃぐにゃ",
        "kana": "ぐにゃぐにゃ",
        "meaning": "bendy and floppy"
    },
    {
        "id": "concept-120",
        "category": "concept",
        "kanji": "節度",
        "kana": "せつど",
        "meaning": "moderation"
    },
    {
        "id": "object-120",
        "category": "object",
        "kanji": "栓抜き",
        "kana": "せんぬき",
        "meaning": "bottle opener"
    },
    {
        "id": "funny-121",
        "category": "funny",
        "kanji": "いそいそ",
        "kana": "いそいそ",
        "meaning": "cheerfully bustling"
    },
    {
        "id": "concept-121",
        "category": "concept",
        "kanji": "恩返し",
        "kana": "おんがえし",
        "meaning": "returning a favor"
    },
    {
        "id": "object-121",
        "category": "object",
        "kanji": "缶切り",
        "kana": "かんきり",
        "meaning": "can opener"
    },
    {
        "id": "funny-122",
        "category": "funny",
        "kanji": "すっきり",
        "kana": "すっきり",
        "meaning": "crisp and refreshed"
    },
    {
        "id": "concept-122",
        "category": "concept",
        "kanji": "達観",
        "kana": "たっかん",
        "meaning": "detached perspective"
    },
    {
        "id": "object-122",
        "category": "object",
        "kanji": "急須",
        "kana": "きゅうす",
        "meaning": "teapot"
    },
    {
        "id": "funny-123",
        "category": "funny",
        "kanji": "うっかり",
        "kana": "うっかり",
        "meaning": "inadvertent slip"
    },
    {
        "id": "concept-123",
        "category": "concept",
        "kanji": "誠意",
        "kana": "せいい",
        "meaning": "good faith"
    },
    {
        "id": "object-123",
        "category": "object",
        "kanji": "おたま",
        "kana": "おたま",
        "meaning": "ladle"
    },
    {
        "id": "funny-124",
        "category": "funny",
        "kanji": "もたもた",
        "kana": "もたもた",
        "meaning": "slow and clumsy"
    },
    {
        "id": "concept-124",
        "category": "concept",
        "kanji": "気品",
        "kana": "きひん",
        "meaning": "elegance"
    },
    {
        "id": "object-124",
        "category": "object",
        "kanji": "ざる",
        "kana": "ざる",
        "meaning": "colander"
    },
    {
        "id": "funny-125",
        "category": "funny",
        "kanji": "にたにた",
        "kana": "にたにた",
        "meaning": "creepy grin"
    },
    {
        "id": "concept-125",
        "category": "concept",
        "kanji": "柔和",
        "kana": "にゅうわ",
        "meaning": "gentleness"
    },
    {
        "id": "object-125",
        "category": "object",
        "kanji": "フライパン",
        "kana": "ふらいぱん",
        "meaning": "frying pan"
    },
    {
        "id": "funny-126",
        "category": "funny",
        "kanji": "ぎょっと",
        "kana": "ぎょっと",
        "meaning": "startled jolt"
    },
    {
        "id": "concept-126",
        "category": "concept",
        "kanji": "自律",
        "kana": "じりつ",
        "meaning": "self-discipline"
    },
    {
        "id": "object-126",
        "category": "object",
        "kanji": "おろし金",
        "kana": "おろしがね",
        "meaning": "grater"
    },
    {
        "id": "funny-127",
        "category": "funny",
        "kanji": "ずきずき",
        "kana": "ずきずき",
        "meaning": "throbbing pain"
    },
    {
        "id": "concept-127",
        "category": "concept",
        "kanji": "節目",
        "kana": "ふしめ",
        "meaning": "turning point"
    },
    {
        "id": "object-127",
        "category": "object",
        "kanji": "泡立て器",
        "kana": "あわだてき",
        "meaning": "whisk"
    },
    {
        "id": "funny-128",
        "category": "funny",
        "kanji": "ふむふむ",
        "kana": "ふむふむ",
        "meaning": "thoughtful nod"
    },
    {
        "id": "concept-128",
        "category": "concept",
        "kanji": "徳",
        "kana": "とく",
        "meaning": "virtue"
    },
    {
        "id": "object-128",
        "category": "object",
        "kanji": "保存容器",
        "kana": "ほぞんようき",
        "meaning": "storage container"
    },
    {
        "id": "funny-129",
        "category": "funny",
        "kanji": "ぽかん",
        "kana": "ぽかん",
        "meaning": "blankly stunned"
    },
    {
        "id": "concept-129",
        "category": "concept",
        "kanji": "志",
        "kana": "こころざし",
        "meaning": "aspiration"
    },
    {
        "id": "object-129",
        "category": "object",
        "kanji": "弁当袋",
        "kana": "べんとうぶくろ",
        "meaning": "lunch pouch"
    },
    {
        "id": "funny-130",
        "category": "funny",
        "kanji": "てきぱき",
        "kana": "てきぱき",
        "meaning": "briskly efficient"
    },
    {
        "id": "concept-130",
        "category": "concept",
        "kanji": "気丈",
        "kana": "きじょう",
        "meaning": "inner fortitude"
    },
    {
        "id": "object-130",
        "category": "object",
        "kanji": "定期入れ",
        "kana": "ていきいれ",
        "meaning": "transit pass case"
    },
    {
        "id": "funny-131",
        "category": "funny",
        "kanji": "じーっ",
        "kana": "じーっ",
        "meaning": "fixed stare"
    },
    {
        "id": "concept-131",
        "category": "concept",
        "kanji": "余情",
        "kana": "よじょう",
        "meaning": "lingering feeling"
    },
    {
        "id": "object-131",
        "category": "object",
        "kanji": "鍵束",
        "kana": "かぎたば",
        "meaning": "keyring"
    },
    {
        "id": "funny-132",
        "category": "funny",
        "kanji": "ぶかぶか",
        "kana": "ぶかぶか",
        "meaning": "baggy and oversized"
    },
    {
        "id": "concept-132",
        "category": "concept",
        "kanji": "心構え",
        "kana": "こころがまえ",
        "meaning": "mindset"
    },
    {
        "id": "object-132",
        "category": "object",
        "kanji": "コルク抜き",
        "kana": "こるくぬき",
        "meaning": "corkscrew"
    },
    {
        "id": "funny-133",
        "category": "funny",
        "kanji": "しゃきしゃき",
        "kana": "しゃきしゃき",
        "meaning": "crisp and lively"
    },
    {
        "id": "concept-133",
        "category": "concept",
        "kanji": "栄光",
        "kana": "えいこう",
        "meaning": "glory"
    },
    {
        "id": "object-133",
        "category": "object",
        "kanji": "文鎮",
        "kana": "ぶんちん",
        "meaning": "paperweight"
    },
    {
        "id": "funny-134",
        "category": "funny",
        "kanji": "ぴりぴり",
        "kana": "ぴりぴり",
        "meaning": "tense and prickly"
    },
    {
        "id": "concept-134",
        "category": "concept",
        "kanji": "繊細さ",
        "kana": "せんさいさ",
        "meaning": "sensitivity"
    },
    {
        "id": "object-134",
        "category": "object",
        "kanji": "朱肉",
        "kana": "しゅにく",
        "meaning": "stamp pad"
    },
    {
        "id": "funny-135",
        "category": "funny",
        "kanji": "ころり",
        "kana": "ころり",
        "meaning": "tumbling over"
    },
    {
        "id": "concept-135",
        "category": "concept",
        "kanji": "親近感",
        "kana": "しんきんかん",
        "meaning": "familiarity"
    },
    {
        "id": "object-135",
        "category": "object",
        "kanji": "充電ケーブル",
        "kana": "じゅうでんけーぶる",
        "meaning": "charging cable"
    },
    {
        "id": "funny-136",
        "category": "funny",
        "kanji": "しみじみ",
        "kana": "しみじみ",
        "meaning": "deeply moved"
    },
    {
        "id": "concept-136",
        "category": "concept",
        "kanji": "気高さ",
        "kana": "けだかさ",
        "meaning": "nobility"
    },
    {
        "id": "object-136",
        "category": "object",
        "kanji": "モバイルバッテリー",
        "kana": "もばいるばってりー",
        "meaning": "power bank"
    },
    {
        "id": "funny-137",
        "category": "funny",
        "kanji": "ずんずん",
        "kana": "ずんずん",
        "meaning": "charging ahead"
    },
    {
        "id": "concept-137",
        "category": "concept",
        "kanji": "平常心",
        "kana": "へいじょうしん",
        "meaning": "calm composure"
    },
    {
        "id": "object-137",
        "category": "object",
        "kanji": "電源タップ",
        "kana": "でんげんたっぷ",
        "meaning": "power strip"
    },
    {
        "id": "funny-138",
        "category": "funny",
        "kanji": "もぞもぞ",
        "kana": "もぞもぞ",
        "meaning": "squirming around"
    },
    {
        "id": "concept-138",
        "category": "concept",
        "kanji": "魅力",
        "kana": "みりょく",
        "meaning": "appeal"
    },
    {
        "id": "object-138",
        "category": "object",
        "kanji": "卓上ライト",
        "kana": "たくじょうらいと",
        "meaning": "desk lamp"
    },
    {
        "id": "funny-139",
        "category": "funny",
        "kanji": "ばらばら",
        "kana": "ばらばら",
        "meaning": "scattered to pieces"
    },
    {
        "id": "concept-139",
        "category": "concept",
        "kanji": "野心",
        "kana": "やしん",
        "meaning": "ambition"
    },
    {
        "id": "object-139",
        "category": "object",
        "kanji": "置き時計",
        "kana": "おきどけい",
        "meaning": "mantel clock"
    },
    {
        "id": "funny-140",
        "category": "funny",
        "kanji": "ふふふ",
        "kana": "ふふふ",
        "meaning": "sly little laugh"
    },
    {
        "id": "concept-140",
        "category": "concept",
        "kanji": "良心",
        "kana": "りょうしん",
        "meaning": "conscience"
    },
    {
        "id": "object-140",
        "category": "object",
        "kanji": "湿度計",
        "kana": "しつどけい",
        "meaning": "hygrometer"
    },
    {
        "id": "funny-141",
        "category": "funny",
        "kanji": "ぱたぱた",
        "kana": "ぱたぱた",
        "meaning": "flapping around"
    },
    {
        "id": "concept-141",
        "category": "concept",
        "kanji": "美学",
        "kana": "びがく",
        "meaning": "aesthetic creed"
    },
    {
        "id": "object-141",
        "category": "object",
        "kanji": "耳栓",
        "kana": "みみせん",
        "meaning": "earplugs"
    },
    {
        "id": "funny-142",
        "category": "funny",
        "kanji": "ずっしり",
        "kana": "ずっしり",
        "meaning": "pleasantly heavy"
    },
    {
        "id": "concept-142",
        "category": "concept",
        "kanji": "風格",
        "kana": "ふうかく",
        "meaning": "presence and dignity"
    },
    {
        "id": "object-142",
        "category": "object",
        "kanji": "目薬",
        "kana": "めぐすり",
        "meaning": "eye drops"
    },
    {
        "id": "funny-143",
        "category": "funny",
        "kanji": "ほくほく",
        "kana": "ほくほく",
        "meaning": "warm and pleased"
    },
    {
        "id": "concept-143",
        "category": "concept",
        "kanji": "幸せ",
        "kana": "しあわせ",
        "meaning": "contented happiness"
    },
    {
        "id": "object-143",
        "category": "object",
        "kanji": "体重計",
        "kana": "たいじゅうけい",
        "meaning": "bathroom scale"
    },
    {
        "id": "funny-144",
        "category": "funny",
        "kanji": "むしゃむしゃ",
        "kana": "むしゃむしゃ",
        "meaning": "munching hungrily"
    },
    {
        "id": "concept-144",
        "category": "concept",
        "kanji": "友情",
        "kana": "ゆうじょう",
        "meaning": "friendship"
    },
    {
        "id": "object-144",
        "category": "object",
        "kanji": "爪楊枝",
        "kana": "つまようじ",
        "meaning": "toothpick"
    },
    {
        "id": "funny-145",
        "category": "funny",
        "kanji": "もっちり",
        "kana": "もっちり",
        "meaning": "pleasantly chewy"
    },
    {
        "id": "concept-145",
        "category": "concept",
        "kanji": "信用",
        "kana": "しんよう",
        "meaning": "credibility"
    },
    {
        "id": "object-145",
        "category": "object",
        "kanji": "菜箸",
        "kana": "さいばし",
        "meaning": "cooking chopsticks"
    },
    {
        "id": "funny-146",
        "category": "funny",
        "kanji": "がっくり",
        "kana": "がっくり",
        "meaning": "slumping with disappointment"
    },
    {
        "id": "concept-146",
        "category": "concept",
        "kanji": "団結",
        "kana": "だんけつ",
        "meaning": "solidarity"
    },
    {
        "id": "object-146",
        "category": "object",
        "kanji": "鍋つかみ",
        "kana": "なべつかみ",
        "meaning": "oven mitt"
    },
    {
        "id": "funny-147",
        "category": "funny",
        "kanji": "ぺこり",
        "kana": "ぺこり",
        "meaning": "polite little bow"
    },
    {
        "id": "concept-147",
        "category": "concept",
        "kanji": "潔さ",
        "kana": "いさぎよさ",
        "meaning": "clean decisiveness"
    },
    {
        "id": "object-147",
        "category": "object",
        "kanji": "裁縫箱",
        "kana": "さいほうばこ",
        "meaning": "sewing box"
    },
    {
        "id": "funny-148",
        "category": "funny",
        "kanji": "ひょいと",
        "kana": "ひょいと",
        "meaning": "lightly and easily"
    },
    {
        "id": "concept-148",
        "category": "concept",
        "kanji": "気迫",
        "kana": "きはく",
        "meaning": "force of spirit"
    },
    {
        "id": "object-148",
        "category": "object",
        "kanji": "針山",
        "kana": "はりやま",
        "meaning": "pincushion"
    },
    {
        "id": "funny-149",
        "category": "funny",
        "kanji": "ふっと",
        "kana": "ふっと",
        "meaning": "in a quick instant"
    },
    {
        "id": "concept-149",
        "category": "concept",
        "kanji": "探究心",
        "kana": "たんきゅうしん",
        "meaning": "inquisitiveness"
    },
    {
        "id": "object-149",
        "category": "object",
        "kanji": "糸切りばさみ",
        "kana": "いときりばさみ",
        "meaning": "thread snips"
    },
    {
        "id": "funny-150",
        "category": "funny",
        "kanji": "しゃかしゃか",
        "kana": "しゃかしゃか",
        "meaning": "brisk rattling"
    },
    {
        "id": "concept-150",
        "category": "concept",
        "kanji": "自愛",
        "kana": "じあい",
        "meaning": "self-care"
    },
    {
        "id": "object-150",
        "category": "object",
        "kanji": "雑巾",
        "kana": "ぞうきん",
        "meaning": "cleaning rag"
    },
    {
        "id": "funny-151",
        "category": "funny",
        "kanji": "まったり",
        "kana": "まったり",
        "meaning": "mellow and relaxed"
    },
    {
        "id": "concept-151",
        "category": "concept",
        "kanji": "情緒",
        "kana": "じょうちょ",
        "meaning": "emotional nuance"
    },
    {
        "id": "object-151",
        "category": "object",
        "kanji": "モップ",
        "kana": "もっぷ",
        "meaning": "mop"
    },
    {
        "id": "funny-152",
        "category": "funny",
        "kanji": "くすくす",
        "kana": "くすくす",
        "meaning": "quiet giggling"
    },
    {
        "id": "concept-152",
        "category": "concept",
        "kanji": "気楽",
        "kana": "きらく",
        "meaning": "easygoing comfort"
    },
    {
        "id": "object-152",
        "category": "object",
        "kanji": "バスタオル",
        "kana": "ばすたおる",
        "meaning": "bath towel"
    },
    {
        "id": "funny-153",
        "category": "funny",
        "kanji": "ぼーっと",
        "kana": "ぼーっと",
        "meaning": "spacing out"
    },
    {
        "id": "concept-153",
        "category": "concept",
        "kanji": "思慮",
        "kana": "しりょ",
        "meaning": "thoughtfulness"
    },
    {
        "id": "object-153",
        "category": "object",
        "kanji": "スリッパ",
        "kana": "すりっぱ",
        "meaning": "slippers"
    },
    {
        "id": "funny-154",
        "category": "funny",
        "kanji": "にやり",
        "kana": "にやり",
        "meaning": "sly grin"
    },
    {
        "id": "concept-154",
        "category": "concept",
        "kanji": "気概",
        "kana": "きがい",
        "meaning": "backbone and drive"
    },
    {
        "id": "object-154",
        "category": "object",
        "kanji": "砂時計",
        "kana": "すなどけい",
        "meaning": "hourglass"
    },
    {
        "id": "funny-155",
        "category": "funny",
        "kanji": "はっと",
        "kana": "はっと",
        "meaning": "sudden realization"
    },
    {
        "id": "concept-155",
        "category": "concept",
        "kanji": "洞察",
        "kana": "どうさつ",
        "meaning": "insight"
    },
    {
        "id": "object-155",
        "category": "object",
        "kanji": "日記帳",
        "kana": "にっきちょう",
        "meaning": "diary notebook"
    },
    {
        "id": "funny-156",
        "category": "funny",
        "kanji": "ぐいぐい",
        "kana": "ぐいぐい",
        "meaning": "pushy momentum"
    },
    {
        "id": "concept-156",
        "category": "concept",
        "kanji": "信条",
        "kana": "しんじょう",
        "meaning": "guiding creed"
    },
    {
        "id": "object-156",
        "category": "object",
        "kanji": "小物入れ",
        "kana": "こものいれ",
        "meaning": "trinket box"
    },
    {
        "id": "funny-157",
        "category": "funny",
        "kanji": "くたっ",
        "kana": "くたっ",
        "meaning": "limp collapse"
    },
    {
        "id": "concept-157",
        "category": "concept",
        "kanji": "風情",
        "kana": "ふぜい",
        "meaning": "poetic charm"
    },
    {
        "id": "object-157",
        "category": "object",
        "kanji": "セロハンテープ",
        "kana": "せろはんてーぷ",
        "meaning": "adhesive tape"
    },
    {
        "id": "funny-158",
        "category": "funny",
        "kanji": "わなわな",
        "kana": "わなわな",
        "meaning": "trembling with emotion"
    },
    {
        "id": "concept-158",
        "category": "concept",
        "kanji": "温もり",
        "kana": "ぬくもり",
        "meaning": "emotional warmth"
    },
    {
        "id": "object-158",
        "category": "object",
        "kanji": "テープカッター",
        "kana": "てーぷかったー",
        "meaning": "tape dispenser"
    },
    {
        "id": "funny-159",
        "category": "funny",
        "kanji": "きょとん",
        "kana": "きょとん",
        "meaning": "blankly puzzled"
    },
    {
        "id": "concept-159",
        "category": "concept",
        "kanji": "包容力",
        "kana": "ほうようりょく",
        "meaning": "generosity of heart"
    },
    {
        "id": "object-159",
        "category": "object",
        "kanji": "印鑑ケース",
        "kana": "いんかんけーす",
        "meaning": "seal case"
    },
    {
        "id": "funny-160",
        "category": "funny",
        "kanji": "ずばっと",
        "kana": "ずばっと",
        "meaning": "cleanly decisive"
    },
    {
        "id": "concept-160",
        "category": "concept",
        "kanji": "自制",
        "kana": "じせい",
        "meaning": "self-control"
    },
    {
        "id": "object-160",
        "category": "object",
        "kanji": "リュック",
        "kana": "りゅっく",
        "meaning": "backpack"
    },
    {
        "id": "funny-161",
        "category": "funny",
        "kanji": "もこもこ",
        "kana": "もこもこ",
        "meaning": "puffy and fluffy"
    },
    {
        "id": "concept-161",
        "category": "concept",
        "kanji": "信義",
        "kana": "しんぎ",
        "meaning": "fidelity to principles"
    },
    {
        "id": "object-161",
        "category": "object",
        "kanji": "エプロン",
        "kana": "えぷろん",
        "meaning": "apron"
    },
    {
        "id": "funny-162",
        "category": "funny",
        "kanji": "ぺたん",
        "kana": "ぺたん",
        "meaning": "flat and squashed"
    },
    {
        "id": "concept-162",
        "category": "concept",
        "kanji": "使命",
        "kana": "しめい",
        "meaning": "sense of mission"
    },
    {
        "id": "object-162",
        "category": "object",
        "kanji": "腕時計",
        "kana": "うでどけい",
        "meaning": "wristwatch"
    },
    {
        "id": "funny-163",
        "category": "funny",
        "kanji": "ぬるぬる",
        "kana": "ぬるぬる",
        "meaning": "slippery slick"
    },
    {
        "id": "concept-163",
        "category": "concept",
        "kanji": "信仰",
        "kana": "しんこう",
        "meaning": "faith"
    },
    {
        "id": "object-163",
        "category": "object",
        "kanji": "物干しざお",
        "kana": "ものほしざお",
        "meaning": "clothesline pole"
    },
    {
        "id": "funny-164",
        "category": "funny",
        "kanji": "ちゅるちゅる",
        "kana": "ちゅるちゅる",
        "meaning": "slurpy smoothness"
    },
    {
        "id": "concept-164",
        "category": "concept",
        "kanji": "分別",
        "kana": "ふんべつ",
        "meaning": "sound judgment"
    },
    {
        "id": "object-164",
        "category": "object",
        "kanji": "洗濯かご",
        "kana": "せんたくかご",
        "meaning": "laundry basket"
    },
    {
        "id": "funny-165",
        "category": "funny",
        "kanji": "かんかん",
        "kana": "かんかん",
        "meaning": "blazing mad"
    },
    {
        "id": "concept-165",
        "category": "concept",
        "kanji": "慈しみ",
        "kana": "いつくしみ",
        "meaning": "tenderness"
    },
    {
        "id": "object-165",
        "category": "object",
        "kanji": "衣装ケース",
        "kana": "いしょうけーす",
        "meaning": "storage bin"
    },
    {
        "id": "funny-166",
        "category": "funny",
        "kanji": "がやがや",
        "kana": "がやがや",
        "meaning": "loud crowd noise"
    },
    {
        "id": "concept-166",
        "category": "concept",
        "kanji": "向学心",
        "kana": "こうがくしん",
        "meaning": "love of learning"
    },
    {
        "id": "object-166",
        "category": "object",
        "kanji": "ハンディファン",
        "kana": "はんでぃふぁん",
        "meaning": "handheld fan"
    },
    {
        "id": "funny-167",
        "category": "funny",
        "kanji": "ほろり",
        "kana": "ほろり",
        "meaning": "tears welling up"
    },
    {
        "id": "concept-167",
        "category": "concept",
        "kanji": "静けさ",
        "kana": "しずけさ",
        "meaning": "quietude"
    },
    {
        "id": "object-167",
        "category": "object",
        "kanji": "タイマー",
        "kana": "たいまー",
        "meaning": "timer"
    },
    {
        "id": "funny-168",
        "category": "funny",
        "kanji": "ぐらぐら",
        "kana": "ぐらぐら",
        "meaning": "wobbling unstably"
    },
    {
        "id": "concept-168",
        "category": "concept",
        "kanji": "躍動",
        "kana": "やくどう",
        "meaning": "vital energy"
    },
    {
        "id": "object-168",
        "category": "object",
        "kanji": "ふきん",
        "kana": "ふきん",
        "meaning": "dishcloth"
    },
    {
        "id": "funny-169",
        "category": "funny",
        "kanji": "ぱしゃぱしゃ",
        "kana": "ぱしゃぱしゃ",
        "meaning": "splashing water"
    },
    {
        "id": "concept-169",
        "category": "concept",
        "kanji": "冷静さ",
        "kana": "れいせいさ",
        "meaning": "composure"
    },
    {
        "id": "object-169",
        "category": "object",
        "kanji": "茶こし",
        "kana": "ちゃこし",
        "meaning": "tea strainer"
    },
    {
        "id": "funny-170",
        "category": "funny",
        "kanji": "つるつる",
        "kana": "つるつる",
        "meaning": "smooth and slick"
    },
    {
        "id": "concept-170",
        "category": "concept",
        "kanji": "敬愛",
        "kana": "けいあい",
        "meaning": "esteem"
    },
    {
        "id": "object-170",
        "category": "object",
        "kanji": "調味料入れ",
        "kana": "ちょうみりょういれ",
        "meaning": "condiment container"
    },
    {
        "id": "funny-171",
        "category": "funny",
        "kanji": "びくびく",
        "kana": "びくびく",
        "meaning": "jumpy with fear"
    },
    {
        "id": "concept-171",
        "category": "concept",
        "kanji": "叙情",
        "kana": "じょじょう",
        "meaning": "lyric feeling"
    },
    {
        "id": "object-171",
        "category": "object",
        "kanji": "計量カップ",
        "kana": "けいりょうかっぷ",
        "meaning": "measuring cup"
    },
    {
        "id": "funny-172",
        "category": "funny",
        "kanji": "ずしん",
        "kana": "ずしん",
        "meaning": "heavy thud"
    },
    {
        "id": "concept-172",
        "category": "concept",
        "kanji": "自負",
        "kana": "じふ",
        "meaning": "confident pride"
    },
    {
        "id": "object-172",
        "category": "object",
        "kanji": "計量スプーン",
        "kana": "けいりょうすぷーん",
        "meaning": "measuring spoon"
    },
    {
        "id": "funny-173",
        "category": "funny",
        "kanji": "にょろにょろ",
        "kana": "にょろにょろ",
        "meaning": "slithering around"
    },
    {
        "id": "concept-173",
        "category": "concept",
        "kanji": "透明感",
        "kana": "とうめいかん",
        "meaning": "clarity"
    },
    {
        "id": "object-173",
        "category": "object",
        "kanji": "缶バッジ",
        "kana": "かんばっじ",
        "meaning": "button badge"
    },
    {
        "id": "funny-174",
        "category": "funny",
        "kanji": "こねこね",
        "kana": "こねこね",
        "meaning": "kneading and squishing"
    },
    {
        "id": "concept-174",
        "category": "concept",
        "kanji": "高揚",
        "kana": "こうよう",
        "meaning": "uplifted elation"
    },
    {
        "id": "object-174",
        "category": "object",
        "kanji": "収納棚",
        "kana": "しゅうのうだな",
        "meaning": "storage shelf"
    },
    {
        "id": "funny-175",
        "category": "funny",
        "kanji": "ふにゃり",
        "kana": "ふにゃり",
        "meaning": "going limp"
    },
    {
        "id": "concept-175",
        "category": "concept",
        "kanji": "真摯さ",
        "kana": "しんしさ",
        "meaning": "earnestness"
    },
    {
        "id": "object-175",
        "category": "object",
        "kanji": "竹串",
        "kana": "たけぐし",
        "meaning": "bamboo skewer"
    },
    {
        "id": "funny-176",
        "category": "funny",
        "kanji": "どしどし",
        "kana": "どしどし",
        "meaning": "one after another"
    },
    {
        "id": "concept-176",
        "category": "concept",
        "kanji": "慈悲",
        "kana": "じひ",
        "meaning": "compassion"
    },
    {
        "id": "object-176",
        "category": "object",
        "kanji": "保冷剤",
        "kana": "ほれいざい",
        "meaning": "ice pack"
    },
    {
        "id": "funny-177",
        "category": "funny",
        "kanji": "ほいほい",
        "kana": "ほいほい",
        "meaning": "readily and easily"
    },
    {
        "id": "concept-177",
        "category": "concept",
        "kanji": "精進",
        "kana": "しょうじん",
        "meaning": "diligent devotion"
    },
    {
        "id": "object-177",
        "category": "object",
        "kanji": "電気毛布",
        "kana": "でんきもうふ",
        "meaning": "electric blanket"
    },
    {
        "id": "funny-178",
        "category": "funny",
        "kanji": "ぱくぱく",
        "kana": "ぱくぱく",
        "meaning": "gobbling eagerly"
    },
    {
        "id": "concept-178",
        "category": "concept",
        "kanji": "志向",
        "kana": "しこう",
        "meaning": "inclination"
    },
    {
        "id": "object-178",
        "category": "object",
        "kanji": "ひざ掛け",
        "kana": "ひざかけ",
        "meaning": "lap blanket"
    },
    {
        "id": "funny-179",
        "category": "funny",
        "kanji": "うろうろ",
        "kana": "うろうろ",
        "meaning": "wandering around"
    },
    {
        "id": "concept-179",
        "category": "concept",
        "kanji": "温情",
        "kana": "おんじょう",
        "meaning": "warmheartedness"
    },
    {
        "id": "object-179",
        "category": "object",
        "kanji": "湯切りざる",
        "kana": "ゆきりざる",
        "meaning": "draining strainer"
    },
    {
        "id": "funny-180",
        "category": "funny",
        "kanji": "ふらっと",
        "kana": "ふらっと",
        "meaning": "casually dropping by"
    },
    {
        "id": "concept-180",
        "category": "concept",
        "kanji": "期待",
        "kana": "きたい",
        "meaning": "hopeful expectation"
    },
    {
        "id": "object-180",
        "category": "object",
        "kanji": "シリコンへら",
        "kana": "しりこんへら",
        "meaning": "rubber spatula"
    },
    {
        "id": "funny-181",
        "category": "funny",
        "kanji": "じたばた",
        "kana": "じたばた",
        "meaning": "flailing about"
    },
    {
        "id": "concept-181",
        "category": "concept",
        "kanji": "連帯感",
        "kana": "れんたいかん",
        "meaning": "sense of solidarity"
    },
    {
        "id": "object-181",
        "category": "object",
        "kanji": "鍋敷き",
        "kana": "なべしき",
        "meaning": "trivet"
    },
    {
        "id": "funny-182",
        "category": "funny",
        "kanji": "きっぱり",
        "kana": "きっぱり",
        "meaning": "flatly decisive"
    },
    {
        "id": "concept-182",
        "category": "concept",
        "kanji": "克己",
        "kana": "こっき",
        "meaning": "self-mastery"
    },
    {
        "id": "object-182",
        "category": "object",
        "kanji": "ドアストッパー",
        "kana": "どあすとっぱー",
        "meaning": "doorstop"
    },
    {
        "id": "funny-183",
        "category": "funny",
        "kanji": "ちくちく",
        "kana": "ちくちく",
        "meaning": "prickly sting"
    },
    {
        "id": "concept-183",
        "category": "concept",
        "kanji": "不屈",
        "kana": "ふくつ",
        "meaning": "indomitability"
    },
    {
        "id": "object-183",
        "category": "object",
        "kanji": "ほこり取り",
        "kana": "ほこりとり",
        "meaning": "duster"
    },
    {
        "id": "funny-184",
        "category": "funny",
        "kanji": "ひんやり",
        "kana": "ひんやり",
        "meaning": "pleasantly cool"
    },
    {
        "id": "concept-184",
        "category": "concept",
        "kanji": "寛容",
        "kana": "かんよう",
        "meaning": "tolerance"
    },
    {
        "id": "object-184",
        "category": "object",
        "kanji": "靴べら",
        "kana": "くつべら",
        "meaning": "shoehorn"
    },
    {
        "id": "funny-185",
        "category": "funny",
        "kanji": "ぎっしり",
        "kana": "ぎっしり",
        "meaning": "tightly packed"
    },
    {
        "id": "concept-185",
        "category": "concept",
        "kanji": "郷愁",
        "kana": "きょうしゅう",
        "meaning": "homesick nostalgia"
    },
    {
        "id": "object-185",
        "category": "object",
        "kanji": "ランドリーネット",
        "kana": "らんどりーねっと",
        "meaning": "laundry net"
    },
    {
        "id": "funny-186",
        "category": "funny",
        "kanji": "すいすい",
        "kana": "すいすい",
        "meaning": "smoothly gliding"
    },
    {
        "id": "concept-186",
        "category": "concept",
        "kanji": "高潔",
        "kana": "こうけつ",
        "meaning": "integrity"
    },
    {
        "id": "object-186",
        "category": "object",
        "kanji": "ピンチハンガー",
        "kana": "ぴんちはんがー",
        "meaning": "clip hanger"
    },
    {
        "id": "funny-187",
        "category": "funny",
        "kanji": "ごろり",
        "kana": "ごろり",
        "meaning": "flopping down"
    },
    {
        "id": "concept-187",
        "category": "concept",
        "kanji": "飛躍",
        "kana": "ひやく",
        "meaning": "breakthrough leap"
    },
    {
        "id": "object-187",
        "category": "object",
        "kanji": "消臭剤",
        "kana": "しょうしゅうざい",
        "meaning": "deodorizer"
    },
    {
        "id": "funny-188",
        "category": "funny",
        "kanji": "からっと",
        "kana": "からっと",
        "meaning": "dry and breezy"
    },
    {
        "id": "concept-188",
        "category": "concept",
        "kanji": "探索",
        "kana": "たんさく",
        "meaning": "exploration"
    },
    {
        "id": "object-188",
        "category": "object",
        "kanji": "傘立て",
        "kana": "かさたて",
        "meaning": "umbrella stand"
    },
    {
        "id": "funny-189",
        "category": "funny",
        "kanji": "ぎらり",
        "kana": "ぎらり",
        "meaning": "sharp glint"
    },
    {
        "id": "concept-189",
        "category": "concept",
        "kanji": "安寧",
        "kana": "あんねい",
        "meaning": "tranquility"
    },
    {
        "id": "object-189",
        "category": "object",
        "kanji": "保温ポット",
        "kana": "ほおんぽっと",
        "meaning": "thermal pot"
    },
    {
        "id": "funny-190",
        "category": "funny",
        "kanji": "うるうる",
        "kana": "うるうる",
        "meaning": "teary-eyed"
    },
    {
        "id": "concept-190",
        "category": "concept",
        "kanji": "気骨",
        "kana": "きこつ",
        "meaning": "moral backbone"
    },
    {
        "id": "object-190",
        "category": "object",
        "kanji": "保存袋",
        "kana": "ほぞんぶくろ",
        "meaning": "storage bag"
    },
    {
        "id": "funny-191",
        "category": "funny",
        "kanji": "どっしり",
        "kana": "どっしり",
        "meaning": "solidly grounded"
    },
    {
        "id": "concept-191",
        "category": "concept",
        "kanji": "気質",
        "kana": "きしつ",
        "meaning": "temperament"
    },
    {
        "id": "object-191",
        "category": "object",
        "kanji": "ラップ",
        "kana": "らっぷ",
        "meaning": "plastic wrap"
    },
    {
        "id": "funny-192",
        "category": "funny",
        "kanji": "ぽろり",
        "kana": "ぽろり",
        "meaning": "slipping out"
    },
    {
        "id": "concept-192",
        "category": "concept",
        "kanji": "親和性",
        "kana": "しんわせい",
        "meaning": "affinity"
    },
    {
        "id": "object-192",
        "category": "object",
        "kanji": "アルミホイル",
        "kana": "あるみほいる",
        "meaning": "aluminum foil"
    },
    {
        "id": "funny-193",
        "category": "funny",
        "kanji": "がっしり",
        "kana": "がっしり",
        "meaning": "sturdy and solid"
    },
    {
        "id": "concept-193",
        "category": "concept",
        "kanji": "熱望",
        "kana": "ねつぼう",
        "meaning": "deep longing"
    },
    {
        "id": "object-193",
        "category": "object",
        "kanji": "トング",
        "kana": "とんぐ",
        "meaning": "tongs"
    },
    {
        "id": "funny-194",
        "category": "funny",
        "kanji": "ひらり",
        "kana": "ひらり",
        "meaning": "lightly fluttering"
    },
    {
        "id": "concept-194",
        "category": "concept",
        "kanji": "真価",
        "kana": "しんか",
        "meaning": "true worth"
    },
    {
        "id": "object-194",
        "category": "object",
        "kanji": "ピーラー",
        "kana": "ぴーらー",
        "meaning": "peeler"
    },
    {
        "id": "funny-195",
        "category": "funny",
        "kanji": "かさかさ",
        "kana": "かさかさ",
        "meaning": "dry rustle"
    },
    {
        "id": "concept-195",
        "category": "concept",
        "kanji": "円熟",
        "kana": "えんじゅく",
        "meaning": "maturity"
    },
    {
        "id": "object-195",
        "category": "object",
        "kanji": "キッチンスケール",
        "kana": "きっちんすけーる",
        "meaning": "kitchen scale"
    },
    {
        "id": "funny-196",
        "category": "funny",
        "kanji": "ふわり",
        "kana": "ふわり",
        "meaning": "lightly drifting"
    },
    {
        "id": "concept-196",
        "category": "concept",
        "kanji": "初心",
        "kana": "しょしん",
        "meaning": "beginner's spirit"
    },
    {
        "id": "object-196",
        "category": "object",
        "kanji": "ゴム手袋",
        "kana": "ごむてぶくろ",
        "meaning": "rubber gloves"
    },
    {
        "id": "funny-197",
        "category": "funny",
        "kanji": "でれでれ",
        "kana": "でれでれ",
        "meaning": "gooey and lovestruck"
    },
    {
        "id": "concept-197",
        "category": "concept",
        "kanji": "清廉",
        "kana": "せいれん",
        "meaning": "purity and integrity"
    },
    {
        "id": "object-197",
        "category": "object",
        "kanji": "S字フック",
        "kana": "えすじふっく",
        "meaning": "S-hook"
    },
    {
        "id": "funny-198",
        "category": "funny",
        "kanji": "ちゃぷん",
        "kana": "ちゃぷん",
        "meaning": "gentle splash"
    },
    {
        "id": "concept-198",
        "category": "concept",
        "kanji": "気風",
        "kana": "きふう",
        "meaning": "prevailing spirit"
    },
    {
        "id": "object-198",
        "category": "object",
        "kanji": "ドライヤー",
        "kana": "どらいやー",
        "meaning": "hair dryer"
    },
    {
        "id": "funny-199",
        "category": "funny",
        "kanji": "ぎくり",
        "kana": "ぎくり",
        "meaning": "startled flinch"
    },
    {
        "id": "concept-199",
        "category": "concept",
        "kanji": "無邪気",
        "kana": "むじゃき",
        "meaning": "innocence"
    },
    {
        "id": "object-199",
        "category": "object",
        "kanji": "空気入れ",
        "kana": "くうきいれ",
        "meaning": "air pump"
    },
    {
        "id": "funny-200",
        "category": "funny",
        "kanji": "のろのろ",
        "kana": "のろのろ",
        "meaning": "moving sluggishly"
    },
    {
        "id": "concept-200",
        "category": "concept",
        "kanji": "豊かさ",
        "kana": "ゆたかさ",
        "meaning": "richness"
    },
    {
        "id": "object-200",
        "category": "object",
        "kanji": "工具箱",
        "kana": "こうぐばこ",
        "meaning": "toolbox"
    },
    {
        "id": "funny-201",
        "category": "funny",
        "kanji": "しょぼしょぼ",
        "kana": "しょぼしょぼ",
        "meaning": "watery-eyed and droopy"
    },
    {
        "id": "concept-201",
        "category": "concept",
        "kanji": "誠実さ",
        "kana": "せいじつさ",
        "meaning": "sincerity"
    },
    {
        "id": "object-201",
        "category": "object",
        "kanji": "踏み台",
        "kana": "ふみだい",
        "meaning": "step stool"
    },
    {
        "id": "funny-202",
        "category": "funny",
        "kanji": "のそのそ",
        "kana": "のそのそ",
        "meaning": "lumbering slowly"
    },
    {
        "id": "concept-202",
        "category": "concept",
        "kanji": "分かち合い",
        "kana": "わかちあい",
        "meaning": "sharing"
    },
    {
        "id": "object-202",
        "category": "object",
        "kanji": "洗面器",
        "kana": "せんめんき",
        "meaning": "washbasin"
    },
    {
        "id": "funny-203",
        "category": "funny",
        "kanji": "さくさく",
        "kana": "さくさく",
        "meaning": "crisp and quick"
    },
    {
        "id": "concept-203",
        "category": "concept",
        "kanji": "気づき",
        "kana": "きづき",
        "meaning": "realization"
    },
    {
        "id": "object-203",
        "category": "object",
        "kanji": "救急箱",
        "kana": "きゅうきゅうばこ",
        "meaning": "first-aid kit"
    },
    {
        "id": "funny-204",
        "category": "funny",
        "kanji": "ぶるぶる",
        "kana": "ぶるぶる",
        "meaning": "shivering"
    },
    {
        "id": "concept-204",
        "category": "concept",
        "kanji": "探求",
        "kana": "たんきゅう",
        "meaning": "pursuit"
    },
    {
        "id": "object-204",
        "category": "object",
        "kanji": "裁ちばさみ",
        "kana": "たちばさみ",
        "meaning": "fabric scissors"
    },
    {
        "id": "funny-205",
        "category": "funny",
        "kanji": "たぷたぷ",
        "kana": "たぷたぷ",
        "meaning": "sloshy fullness"
    },
    {
        "id": "concept-205",
        "category": "concept",
        "kanji": "安定",
        "kana": "あんてい",
        "meaning": "stability"
    },
    {
        "id": "object-205",
        "category": "object",
        "kanji": "調理ばさみ",
        "kana": "ちょうりばさみ",
        "meaning": "kitchen scissors"
    },
    {
        "id": "funny-206",
        "category": "funny",
        "kanji": "よちよち",
        "kana": "よちよち",
        "meaning": "toddling steps"
    },
    {
        "id": "concept-206",
        "category": "concept",
        "kanji": "率直さ",
        "kana": "そっちょくさ",
        "meaning": "frankness"
    },
    {
        "id": "object-206",
        "category": "object",
        "kanji": "片手鍋",
        "kana": "かたてなべ",
        "meaning": "saucepan"
    },
    {
        "id": "funny-207",
        "category": "funny",
        "kanji": "ぽよぽよ",
        "kana": "ぽよぽよ",
        "meaning": "soft and bouncy"
    },
    {
        "id": "concept-207",
        "category": "concept",
        "kanji": "静観",
        "kana": "せいかん",
        "meaning": "calm observation"
    },
    {
        "id": "object-207",
        "category": "object",
        "kanji": "両手鍋",
        "kana": "りょうてなべ",
        "meaning": "stockpot"
    },
    {
        "id": "funny-208",
        "category": "funny",
        "kanji": "ぐにぐに",
        "kana": "ぐにぐに",
        "meaning": "squishing around"
    },
    {
        "id": "concept-208",
        "category": "concept",
        "kanji": "献身",
        "kana": "けんしん",
        "meaning": "devotion"
    },
    {
        "id": "object-208",
        "category": "object",
        "kanji": "網じゃくし",
        "kana": "あみじゃくし",
        "meaning": "skimmer ladle"
    },
    {
        "id": "funny-209",
        "category": "funny",
        "kanji": "わしゃわしゃ",
        "kana": "わしゃわしゃ",
        "meaning": "messy rustling"
    },
    {
        "id": "concept-209",
        "category": "concept",
        "kanji": "友愛",
        "kana": "ゆうあい",
        "meaning": "brotherly affection"
    },
    {
        "id": "object-209",
        "category": "object",
        "kanji": "箸置き",
        "kana": "はしおき",
        "meaning": "chopstick rest"
    },
    {
        "id": "funny-210",
        "category": "funny",
        "kanji": "せかせか",
        "kana": "せかせか",
        "meaning": "scurrying restlessly"
    },
    {
        "id": "concept-210",
        "category": "concept",
        "kanji": "気前",
        "kana": "きまえ",
        "meaning": "generosity"
    },
    {
        "id": "object-210",
        "category": "object",
        "kanji": "こし器",
        "kana": "こしき",
        "meaning": "strainer"
    },
    {
        "id": "funny-211",
        "category": "funny",
        "kanji": "へろへろ",
        "kana": "へろへろ",
        "meaning": "totally wiped out"
    },
    {
        "id": "concept-211",
        "category": "concept",
        "kanji": "節制",
        "kana": "せっせい",
        "meaning": "self-restraint"
    },
    {
        "id": "object-211",
        "category": "object",
        "kanji": "密閉容器",
        "kana": "みっぺいようき",
        "meaning": "airtight container"
    },
    {
        "id": "funny-212",
        "category": "funny",
        "kanji": "とぼとぼ",
        "kana": "とぼとぼ",
        "meaning": "trudging along"
    },
    {
        "id": "concept-212",
        "category": "concept",
        "kanji": "親密さ",
        "kana": "しんみつさ",
        "meaning": "intimacy"
    },
    {
        "id": "object-212",
        "category": "object",
        "kanji": "茶さじ",
        "kana": "ちゃさじ",
        "meaning": "tea scoop"
    },
    {
        "id": "funny-213",
        "category": "funny",
        "kanji": "ぐつぐつ",
        "kana": "ぐつぐつ",
        "meaning": "bubbling away"
    },
    {
        "id": "concept-213",
        "category": "concept",
        "kanji": "自在",
        "kana": "じざい",
        "meaning": "freedom of movement"
    },
    {
        "id": "object-213",
        "category": "object",
        "kanji": "れんげ",
        "kana": "れんげ",
        "meaning": "soup spoon"
    },
    {
        "id": "funny-214",
        "category": "funny",
        "kanji": "くるり",
        "kana": "くるり",
        "meaning": "quick turn"
    },
    {
        "id": "concept-214",
        "category": "concept",
        "kanji": "機転",
        "kana": "きてん",
        "meaning": "quick-witted tact"
    },
    {
        "id": "object-214",
        "category": "object",
        "kanji": "鍋ぶた",
        "kana": "なべぶた",
        "meaning": "pot lid"
    },
    {
        "id": "funny-215",
        "category": "funny",
        "kanji": "すたすた",
        "kana": "すたすた",
        "meaning": "striding briskly"
    },
    {
        "id": "concept-215",
        "category": "concept",
        "kanji": "丁寧さ",
        "kana": "ていねいさ",
        "meaning": "care and precision"
    },
    {
        "id": "object-215",
        "category": "object",
        "kanji": "保温マグ",
        "kana": "ほおんまぐ",
        "meaning": "insulated mug"
    },
    {
        "id": "funny-216",
        "category": "funny",
        "kanji": "にたり",
        "kana": "にたり",
        "meaning": "mischievous grin"
    },
    {
        "id": "concept-216",
        "category": "concept",
        "kanji": "楽観",
        "kana": "らっかん",
        "meaning": "optimism"
    },
    {
        "id": "object-216",
        "category": "object",
        "kanji": "電気ケトル",
        "kana": "でんきけとる",
        "meaning": "electric kettle"
    },
    {
        "id": "funny-217",
        "category": "funny",
        "kanji": "ぎょろぎょろ",
        "kana": "ぎょろぎょろ",
        "meaning": "staring wildly"
    },
    {
        "id": "concept-217",
        "category": "concept",
        "kanji": "真剣さ",
        "kana": "しんけんさ",
        "meaning": "earnest intensity"
    },
    {
        "id": "object-217",
        "category": "object",
        "kanji": "製氷皿",
        "kana": "せいひょうざら",
        "meaning": "ice tray"
    },
    {
        "id": "funny-218",
        "category": "funny",
        "kanji": "ぱたん",
        "kana": "ぱたん",
        "meaning": "flopping shut"
    },
    {
        "id": "concept-218",
        "category": "concept",
        "kanji": "共生",
        "kana": "きょうせい",
        "meaning": "coexistence"
    },
    {
        "id": "object-218",
        "category": "object",
        "kanji": "菜切り包丁",
        "kana": "なきりぼうちょう",
        "meaning": "vegetable knife"
    },
    {
        "id": "funny-219",
        "category": "funny",
        "kanji": "もじゃもじゃ",
        "kana": "もじゃもじゃ",
        "meaning": "shaggy and messy"
    },
    {
        "id": "concept-219",
        "category": "concept",
        "kanji": "底力",
        "kana": "そこぢから",
        "meaning": "inner strength"
    },
    {
        "id": "object-219",
        "category": "object",
        "kanji": "おひつ",
        "kana": "おひつ",
        "meaning": "rice container"
    },
    {
        "id": "funny-220",
        "category": "funny",
        "kanji": "しゅん",
        "kana": "しゅん",
        "meaning": "dejected slump"
    },
    {
        "id": "concept-220",
        "category": "concept",
        "kanji": "慈愛",
        "kana": "じあい",
        "meaning": "deep loving kindness"
    },
    {
        "id": "object-220",
        "category": "object",
        "kanji": "米びつ",
        "kana": "こめびつ",
        "meaning": "rice bin"
    },
    {
        "id": "funny-221",
        "category": "funny",
        "kanji": "くしゃくしゃ",
        "kana": "くしゃくしゃ",
        "meaning": "crumpled and messy"
    },
    {
        "id": "concept-221",
        "category": "concept",
        "kanji": "公平",
        "kana": "こうへい",
        "meaning": "fairness"
    },
    {
        "id": "object-221",
        "category": "object",
        "kanji": "布巾掛け",
        "kana": "ふきんかけ",
        "meaning": "towel rack"
    },
    {
        "id": "funny-222",
        "category": "funny",
        "kanji": "ぎゅっと",
        "kana": "ぎゅっと",
        "meaning": "tightly squeezed"
    },
    {
        "id": "concept-222",
        "category": "concept",
        "kanji": "緻密さ",
        "kana": "ちみつさ",
        "meaning": "meticulousness"
    },
    {
        "id": "object-222",
        "category": "object",
        "kanji": "水切りかご",
        "kana": "みずきりかご",
        "meaning": "dish rack"
    },
    {
        "id": "funny-223",
        "category": "funny",
        "kanji": "ころん",
        "kana": "ころん",
        "meaning": "rolling over"
    },
    {
        "id": "concept-223",
        "category": "concept",
        "kanji": "朗らかさ",
        "kana": "ほがらかさ",
        "meaning": "cheerful openness"
    },
    {
        "id": "object-223",
        "category": "object",
        "kanji": "シンクマット",
        "kana": "しんくまっと",
        "meaning": "sink mat"
    },
    {
        "id": "funny-224",
        "category": "funny",
        "kanji": "どたん",
        "kana": "どたん",
        "meaning": "heavy thump"
    },
    {
        "id": "concept-224",
        "category": "concept",
        "kanji": "持久力",
        "kana": "じきゅうりょく",
        "meaning": "staying power"
    },
    {
        "id": "object-224",
        "category": "object",
        "kanji": "枕カバー",
        "kana": "まくらかばー",
        "meaning": "pillowcase"
    },
    {
        "id": "funny-225",
        "category": "funny",
        "kanji": "ふわっ",
        "kana": "ふわっ",
        "meaning": "softly lifting"
    },
    {
        "id": "concept-225",
        "category": "concept",
        "kanji": "回復力",
        "kana": "かいふくりょく",
        "meaning": "resilience"
    },
    {
        "id": "object-225",
        "category": "object",
        "kanji": "ハンディモップ",
        "kana": "はんでぃもっぷ",
        "meaning": "hand duster"
    },
    {
        "id": "funny-226",
        "category": "funny",
        "kanji": "じんわり",
        "kana": "じんわり",
        "meaning": "gently spreading"
    },
    {
        "id": "concept-226",
        "category": "concept",
        "kanji": "見識",
        "kana": "けんしき",
        "meaning": "good judgment"
    },
    {
        "id": "object-226",
        "category": "object",
        "kanji": "収納ボックス",
        "kana": "しゅうのうぼっくす",
        "meaning": "storage box"
    },
    {
        "id": "funny-227",
        "category": "funny",
        "kanji": "ぴょこぴょこ",
        "kana": "ぴょこぴょこ",
        "meaning": "bobbing up and down"
    },
    {
        "id": "concept-227",
        "category": "concept",
        "kanji": "変化",
        "kana": "へんか",
        "meaning": "change"
    },
    {
        "id": "object-227",
        "category": "object",
        "kanji": "卓上鏡",
        "kana": "たくじょうかがみ",
        "meaning": "tabletop mirror"
    },
    {
        "id": "funny-228",
        "category": "funny",
        "kanji": "ぱらり",
        "kana": "ぱらり",
        "meaning": "drifting down"
    },
    {
        "id": "concept-228",
        "category": "concept",
        "kanji": "熟慮",
        "kana": "じゅくりょ",
        "meaning": "careful deliberation"
    },
    {
        "id": "object-228",
        "category": "object",
        "kanji": "温湿度計",
        "kana": "おんしつどけい",
        "meaning": "thermo-hygrometer"
    },
    {
        "id": "funny-229",
        "category": "funny",
        "kanji": "ぐしゃっ",
        "kana": "ぐしゃっ",
        "meaning": "crumpling instantly"
    },
    {
        "id": "concept-229",
        "category": "concept",
        "kanji": "自重",
        "kana": "じちょう",
        "meaning": "prudence"
    },
    {
        "id": "object-229",
        "category": "object",
        "kanji": "置物",
        "kana": "おきもの",
        "meaning": "ornament"
    },
    {
        "id": "funny-230",
        "category": "funny",
        "kanji": "ごくごく",
        "kana": "ごくごく",
        "meaning": "gulping down"
    },
    {
        "id": "concept-230",
        "category": "concept",
        "kanji": "融和",
        "kana": "ゆうわ",
        "meaning": "reconciliation"
    },
    {
        "id": "object-230",
        "category": "object",
        "kanji": "電動歯ブラシ",
        "kana": "でんどうはぶらし",
        "meaning": "electric toothbrush"
    },
    {
        "id": "funny-231",
        "category": "funny",
        "kanji": "ゆらゆら",
        "kana": "ゆらゆら",
        "meaning": "swaying gently"
    },
    {
        "id": "concept-231",
        "category": "concept",
        "kanji": "真面目さ",
        "kana": "まじめさ",
        "meaning": "seriousness"
    },
    {
        "id": "object-231",
        "category": "object",
        "kanji": "ソープディスペンサー",
        "kana": "そーぷでぃすぺんさー",
        "meaning": "soap dispenser"
    },
    {
        "id": "funny-232",
        "category": "funny",
        "kanji": "がたん",
        "kana": "がたん",
        "meaning": "loud clatter"
    },
    {
        "id": "concept-232",
        "category": "concept",
        "kanji": "快活さ",
        "kana": "かいかつさ",
        "meaning": "cheerfulness"
    },
    {
        "id": "object-232",
        "category": "object",
        "kanji": "詰め替えボトル",
        "kana": "つめかえぼとる",
        "meaning": "refill bottle"
    },
    {
        "id": "funny-233",
        "category": "funny",
        "kanji": "ぺろり",
        "kana": "ぺろり",
        "meaning": "finishing food in one go"
    },
    {
        "id": "concept-233",
        "category": "concept",
        "kanji": "気丈さ",
        "kana": "きじょうさ",
        "meaning": "resilience and poise"
    },
    {
        "id": "object-233",
        "category": "object",
        "kanji": "シャワーカーテン",
        "kana": "しゃわーかーてん",
        "meaning": "shower curtain"
    },
    {
        "id": "funny-234",
        "category": "funny",
        "kanji": "ぴたっと",
        "kana": "ぴたっと",
        "meaning": "snapping into place"
    },
    {
        "id": "concept-234",
        "category": "concept",
        "kanji": "透明性",
        "kana": "とうめいせい",
        "meaning": "transparency"
    },
    {
        "id": "object-234",
        "category": "object",
        "kanji": "風呂おけ",
        "kana": "ふろおけ",
        "meaning": "bath bucket"
    },
    {
        "id": "funny-235",
        "category": "funny",
        "kanji": "ぬるっと",
        "kana": "ぬるっと",
        "meaning": "slippery slide"
    },
    {
        "id": "concept-235",
        "category": "concept",
        "kanji": "向上",
        "kana": "こうじょう",
        "meaning": "improvement"
    },
    {
        "id": "object-235",
        "category": "object",
        "kanji": "浴室マット",
        "kana": "よくしつまっと",
        "meaning": "bath mat"
    },
    {
        "id": "funny-236",
        "category": "funny",
        "kanji": "ごそごそ",
        "kana": "ごそごそ",
        "meaning": "rummaging around"
    },
    {
        "id": "concept-236",
        "category": "concept",
        "kanji": "機微",
        "kana": "きび",
        "meaning": "subtle feeling"
    },
    {
        "id": "object-236",
        "category": "object",
        "kanji": "洗濯板",
        "kana": "せんたくいた",
        "meaning": "washboard"
    },
    {
        "id": "funny-237",
        "category": "funny",
        "kanji": "きらり",
        "kana": "きらり",
        "meaning": "quick sparkle"
    },
    {
        "id": "concept-237",
        "category": "concept",
        "kanji": "品位",
        "kana": "ひんい",
        "meaning": "refinement"
    },
    {
        "id": "object-237",
        "category": "object",
        "kanji": "物干しハンガー",
        "kana": "ものほしはんがー",
        "meaning": "clothes hanger rack"
    },
    {
        "id": "funny-238",
        "category": "funny",
        "kanji": "もっさり",
        "kana": "もっさり",
        "meaning": "bulky and shaggy"
    },
    {
        "id": "concept-238",
        "category": "concept",
        "kanji": "健やかさ",
        "kana": "すこやかさ",
        "meaning": "well-being"
    },
    {
        "id": "object-238",
        "category": "object",
        "kanji": "毛玉取り",
        "kana": "けだまとり",
        "meaning": "lint remover"
    },
    {
        "id": "funny-239",
        "category": "funny",
        "kanji": "すんなり",
        "kana": "すんなり",
        "meaning": "smoothly without fuss"
    },
    {
        "id": "concept-239",
        "category": "concept",
        "kanji": "遊び心",
        "kana": "あそびごころ",
        "meaning": "playfulness"
    },
    {
        "id": "object-239",
        "category": "object",
        "kanji": "靴墨",
        "kana": "くつずみ",
        "meaning": "shoe polish"
    },
    {
        "id": "funny-240",
        "category": "funny",
        "kanji": "ごろん",
        "kana": "ごろん",
        "meaning": "sprawling out"
    },
    {
        "id": "concept-240",
        "category": "concept",
        "kanji": "逆境",
        "kana": "ぎゃっきょう",
        "meaning": "adversity"
    },
    {
        "id": "object-240",
        "category": "object",
        "kanji": "すべり止め",
        "kana": "すべりどめ",
        "meaning": "non-slip pad"
    },
    {
        "id": "funny-241",
        "category": "funny",
        "kanji": "びしゃっ",
        "kana": "びしゃっ",
        "meaning": "splashing smack"
    },
    {
        "id": "concept-241",
        "category": "concept",
        "kanji": "安心感",
        "kana": "あんしんかん",
        "meaning": "sense of security"
    },
    {
        "id": "object-241",
        "category": "object",
        "kanji": "電源コード",
        "kana": "でんげんこーど",
        "meaning": "power cord"
    },
    {
        "id": "funny-242",
        "category": "funny",
        "kanji": "ぴたぴた",
        "kana": "ぴたぴた",
        "meaning": "pattering slaps"
    },
    {
        "id": "concept-242",
        "category": "concept",
        "kanji": "融通",
        "kana": "ゆうずう",
        "meaning": "flexibility"
    },
    {
        "id": "object-242",
        "category": "object",
        "kanji": "ケーブルクリップ",
        "kana": "けーぶるくりっぷ",
        "meaning": "cable clip"
    },
    {
        "id": "funny-243",
        "category": "funny",
        "kanji": "ぎしぎし",
        "kana": "ぎしぎし",
        "meaning": "creaking stiffly"
    },
    {
        "id": "concept-243",
        "category": "concept",
        "kanji": "多幸感",
        "kana": "たこうかん",
        "meaning": "feeling of bliss"
    },
    {
        "id": "object-243",
        "category": "object",
        "kanji": "クリアファイル",
        "kana": "くりあふぁいる",
        "meaning": "clear folder"
    },
    {
        "id": "funny-244",
        "category": "funny",
        "kanji": "ぽたぽた",
        "kana": "ぽたぽた",
        "meaning": "dripping steadily"
    },
    {
        "id": "concept-244",
        "category": "concept",
        "kanji": "美徳",
        "kana": "びとく",
        "meaning": "virtue"
    },
    {
        "id": "object-244",
        "category": "object",
        "kanji": "バインダー",
        "kana": "ばいんだー",
        "meaning": "binder"
    },
    {
        "id": "funny-245",
        "category": "funny",
        "kanji": "くるん",
        "kana": "くるん",
        "meaning": "quick little spin"
    },
    {
        "id": "concept-245",
        "category": "concept",
        "kanji": "自省",
        "kana": "じせい",
        "meaning": "self-examination"
    },
    {
        "id": "object-245",
        "category": "object",
        "kanji": "付箋ケース",
        "kana": "ふせんけーす",
        "meaning": "sticky note holder"
    },
    {
        "id": "funny-246",
        "category": "funny",
        "kanji": "じゃんじゃん",
        "kana": "じゃんじゃん",
        "meaning": "one after another"
    },
    {
        "id": "concept-246",
        "category": "concept",
        "kanji": "しなやかさ",
        "kana": "しなやかさ",
        "meaning": "suppleness"
    },
    {
        "id": "object-246",
        "category": "object",
        "kanji": "ペーパーナイフ",
        "kana": "ぺーぱーないふ",
        "meaning": "paper knife"
    },
    {
        "id": "funny-247",
        "category": "funny",
        "kanji": "ほいっと",
        "kana": "ほいっと",
        "meaning": "casually tossing"
    },
    {
        "id": "concept-247",
        "category": "concept",
        "kanji": "一途",
        "kana": "いちず",
        "meaning": "single-minded devotion"
    },
    {
        "id": "object-247",
        "category": "object",
        "kanji": "カッターマット",
        "kana": "かったーまっと",
        "meaning": "cutting mat"
    },
    {
        "id": "funny-248",
        "category": "funny",
        "kanji": "じっと",
        "kana": "じっと",
        "meaning": "staying very still"
    },
    {
        "id": "concept-248",
        "category": "concept",
        "kanji": "気兼ね",
        "kana": "きがね",
        "meaning": "social hesitation"
    },
    {
        "id": "object-248",
        "category": "object",
        "kanji": "印刷用紙",
        "kana": "いんさつようし",
        "meaning": "printer paper"
    },
    {
        "id": "funny-249",
        "category": "funny",
        "kanji": "ふにっと",
        "kana": "ふにっと",
        "meaning": "squishy bend"
    },
    {
        "id": "concept-249",
        "category": "concept",
        "kanji": "解放感",
        "kana": "かいほうかん",
        "meaning": "sense of release"
    },
    {
        "id": "object-249",
        "category": "object",
        "kanji": "卓上ごみ箱",
        "kana": "たくじょうごみばこ",
        "meaning": "desktop trash can"
    },
    {
        "id": "funny-250",
        "category": "funny",
        "kanji": "ぴょこん",
        "kana": "ぴょこん",
        "meaning": "popping up"
    },
    {
        "id": "concept-250",
        "category": "concept",
        "kanji": "安らぎ",
        "kana": "やすらぎ",
        "meaning": "peace and ease"
    },
    {
        "id": "object-250",
        "category": "object",
        "kanji": "名札",
        "kana": "なふだ",
        "meaning": "name tag"
    },
    {
        "id": "funny-251",
        "category": "funny",
        "kanji": "ぐったり",
        "kana": "ぐったり",
        "meaning": "completely drained"
    },
    {
        "id": "concept-251",
        "category": "concept",
        "kanji": "慎み",
        "kana": "つつしみ",
        "meaning": "modest restraint"
    },
    {
        "id": "object-251",
        "category": "object",
        "kanji": "踏み台",
        "kana": "ふみだい",
        "meaning": "step stool"
    },
    {
        "id": "funny-252",
        "category": "funny",
        "kanji": "こわごわ",
        "kana": "こわごわ",
        "meaning": "timidly"
    },
    {
        "id": "concept-252",
        "category": "concept",
        "kanji": "自主性",
        "kana": "じしゅせい",
        "meaning": "initiative"
    },
    {
        "id": "object-252",
        "category": "object",
        "kanji": "洗面器",
        "kana": "せんめんき",
        "meaning": "washbasin"
    },
    {
        "id": "funny-253",
        "category": "funny",
        "kanji": "のびのび",
        "kana": "のびのび",
        "meaning": "freely and comfortably"
    },
    {
        "id": "concept-253",
        "category": "concept",
        "kanji": "包容",
        "kana": "ほうよう",
        "meaning": "acceptance and embrace"
    },
    {
        "id": "object-253",
        "category": "object",
        "kanji": "救急箱",
        "kana": "きゅうきゅうばこ",
        "meaning": "first-aid kit"
    },
    {
        "id": "funny-254",
        "category": "funny",
        "kanji": "るんるん",
        "kana": "るんるん",
        "meaning": "humming with joy"
    },
    {
        "id": "concept-254",
        "category": "concept",
        "kanji": "品性",
        "kana": "ひんせい",
        "meaning": "refinement of character"
    },
    {
        "id": "object-254",
        "category": "object",
        "kanji": "裁ちばさみ",
        "kana": "たちばさみ",
        "meaning": "fabric scissors"
    },
    {
        "id": "funny-255",
        "category": "funny",
        "kanji": "こりこり",
        "kana": "こりこり",
        "meaning": "crunchy and firm"
    },
    {
        "id": "concept-255",
        "category": "concept",
        "kanji": "清らかさ",
        "kana": "きよらかさ",
        "meaning": "purity"
    },
    {
        "id": "object-255",
        "category": "object",
        "kanji": "調理ばさみ",
        "kana": "ちょうりばさみ",
        "meaning": "kitchen scissors"
    },
    {
        "id": "funny-256",
        "category": "funny",
        "kanji": "ひりっと",
        "kana": "ひりっと",
        "meaning": "sharp little sting"
    },
    {
        "id": "concept-256",
        "category": "concept",
        "kanji": "公正",
        "kana": "こうせい",
        "meaning": "fairness"
    },
    {
        "id": "object-256",
        "category": "object",
        "kanji": "片手鍋",
        "kana": "かたてなべ",
        "meaning": "saucepan"
    },
    {
        "id": "funny-257",
        "category": "funny",
        "kanji": "すたこら",
        "kana": "すたこら",
        "meaning": "scampering off"
    },
    {
        "id": "concept-257",
        "category": "concept",
        "kanji": "高尚さ",
        "kana": "こうしょうさ",
        "meaning": "nobility of taste"
    },
    {
        "id": "object-257",
        "category": "object",
        "kanji": "両手鍋",
        "kana": "りょうてなべ",
        "meaning": "stockpot"
    },
    {
        "id": "funny-258",
        "category": "funny",
        "kanji": "ぴょこり",
        "kana": "ぴょこり",
        "meaning": "popping up lightly"
    },
    {
        "id": "concept-258",
        "category": "concept",
        "kanji": "協調",
        "kana": "きょうちょう",
        "meaning": "cooperation"
    },
    {
        "id": "object-258",
        "category": "object",
        "kanji": "網じゃくし",
        "kana": "あみじゃくし",
        "meaning": "skimmer ladle"
    },
    {
        "id": "funny-259",
        "category": "funny",
        "kanji": "どんぶらこ",
        "kana": "どんぶらこ",
        "meaning": "bobbing downstream"
    },
    {
        "id": "concept-259",
        "category": "concept",
        "kanji": "信頼感",
        "kana": "しんらいかん",
        "meaning": "sense of trust"
    },
    {
        "id": "object-259",
        "category": "object",
        "kanji": "箸置き",
        "kana": "はしおき",
        "meaning": "chopstick rest"
    },
    {
        "id": "funny-260",
        "category": "funny",
        "kanji": "ほろっと",
        "kana": "ほろっと",
        "meaning": "tears spilling"
    },
    {
        "id": "concept-260",
        "category": "concept",
        "kanji": "可能性",
        "kana": "かのうせい",
        "meaning": "possibility"
    },
    {
        "id": "object-260",
        "category": "object",
        "kanji": "こし器",
        "kana": "こしき",
        "meaning": "strainer"
    },
    {
        "id": "funny-261",
        "category": "funny",
        "kanji": "びしょり",
        "kana": "びしょり",
        "meaning": "soaking wet"
    },
    {
        "id": "concept-261",
        "category": "concept",
        "kanji": "本質",
        "kana": "ほんしつ",
        "meaning": "essence"
    },
    {
        "id": "object-261",
        "category": "object",
        "kanji": "密閉容器",
        "kana": "みっぺいようき",
        "meaning": "airtight container"
    },
    {
        "id": "funny-262",
        "category": "funny",
        "kanji": "ずるり",
        "kana": "ずるり",
        "meaning": "slipping right off"
    },
    {
        "id": "concept-262",
        "category": "concept",
        "kanji": "温厚さ",
        "kana": "おんこうさ",
        "meaning": "gentle temperament"
    },
    {
        "id": "object-262",
        "category": "object",
        "kanji": "茶さじ",
        "kana": "ちゃさじ",
        "meaning": "tea scoop"
    },
    {
        "id": "funny-263",
        "category": "funny",
        "kanji": "しゃんと",
        "kana": "しゃんと",
        "meaning": "standing straight"
    },
    {
        "id": "concept-263",
        "category": "concept",
        "kanji": "公平性",
        "kana": "こうへいせい",
        "meaning": "impartiality"
    },
    {
        "id": "object-263",
        "category": "object",
        "kanji": "れんげ",
        "kana": "れんげ",
        "meaning": "soup spoon"
    },
    {
        "id": "funny-264",
        "category": "funny",
        "kanji": "どやどや",
        "kana": "どやどや",
        "meaning": "crowding in noisily"
    },
    {
        "id": "concept-264",
        "category": "concept",
        "kanji": "静穏",
        "kana": "せいおん",
        "meaning": "calm tranquility"
    },
    {
        "id": "object-264",
        "category": "object",
        "kanji": "鍋ぶた",
        "kana": "なべぶた",
        "meaning": "pot lid"
    },
    {
        "id": "funny-265",
        "category": "funny",
        "kanji": "くすっと",
        "kana": "くすっと",
        "meaning": "brief little laugh"
    },
    {
        "id": "concept-265",
        "category": "concept",
        "kanji": "多様性",
        "kana": "たようせい",
        "meaning": "diversity"
    },
    {
        "id": "object-265",
        "category": "object",
        "kanji": "保温マグ",
        "kana": "ほおんまぐ",
        "meaning": "insulated mug"
    },
    {
        "id": "funny-266",
        "category": "funny",
        "kanji": "ぽてぽて",
        "kana": "ぽてぽて",
        "meaning": "waddling along"
    },
    {
        "id": "concept-266",
        "category": "concept",
        "kanji": "熟達",
        "kana": "じゅくたつ",
        "meaning": "mastery"
    },
    {
        "id": "object-266",
        "category": "object",
        "kanji": "電気ケトル",
        "kana": "でんきけとる",
        "meaning": "electric kettle"
    },
    {
        "id": "funny-267",
        "category": "funny",
        "kanji": "ぴくり",
        "kana": "ぴくり",
        "meaning": "sudden tiny twitch"
    },
    {
        "id": "concept-267",
        "category": "concept",
        "kanji": "自発性",
        "kana": "じはつせい",
        "meaning": "spontaneity"
    },
    {
        "id": "object-267",
        "category": "object",
        "kanji": "製氷皿",
        "kana": "せいひょうざら",
        "meaning": "ice tray"
    },
    {
        "id": "funny-268",
        "category": "funny",
        "kanji": "そろり",
        "kana": "そろり",
        "meaning": "creeping carefully"
    },
    {
        "id": "concept-268",
        "category": "concept",
        "kanji": "直向きさ",
        "kana": "ひたむきさ",
        "meaning": "earnest dedication"
    },
    {
        "id": "object-268",
        "category": "object",
        "kanji": "菜切り包丁",
        "kana": "なきりぼうちょう",
        "meaning": "vegetable knife"
    },
    {
        "id": "funny-269",
        "category": "funny",
        "kanji": "しんみり",
        "kana": "しんみり",
        "meaning": "quietly sentimental"
    },
    {
        "id": "concept-269",
        "category": "concept",
        "kanji": "心強さ",
        "kana": "こころづよさ",
        "meaning": "reassurance"
    },
    {
        "id": "object-269",
        "category": "object",
        "kanji": "おひつ",
        "kana": "おひつ",
        "meaning": "rice container"
    },
    {
        "id": "funny-270",
        "category": "funny",
        "kanji": "ぐいっと",
        "kana": "ぐいっと",
        "meaning": "with a swift pull"
    },
    {
        "id": "concept-270",
        "category": "concept",
        "kanji": "和やかさ",
        "kana": "なごやかさ",
        "meaning": "warm calmness"
    },
    {
        "id": "object-270",
        "category": "object",
        "kanji": "米びつ",
        "kana": "こめびつ",
        "meaning": "rice bin"
    },
    {
        "id": "funny-271",
        "category": "funny",
        "kanji": "かりかり",
        "kana": "かりかり",
        "meaning": "prickly irritation"
    },
    {
        "id": "concept-271",
        "category": "concept",
        "kanji": "持ち味",
        "kana": "もちあじ",
        "meaning": "distinctive charm"
    },
    {
        "id": "object-271",
        "category": "object",
        "kanji": "布巾掛け",
        "kana": "ふきんかけ",
        "meaning": "towel rack"
    },
    {
        "id": "funny-272",
        "category": "funny",
        "kanji": "ふらり",
        "kana": "ふらり",
        "meaning": "wandering by"
    },
    {
        "id": "concept-272",
        "category": "concept",
        "kanji": "正直さ",
        "kana": "しょうじきさ",
        "meaning": "honesty"
    },
    {
        "id": "object-272",
        "category": "object",
        "kanji": "水切りかご",
        "kana": "みずきりかご",
        "meaning": "dish rack"
    },
    {
        "id": "funny-273",
        "category": "funny",
        "kanji": "しゃきっと",
        "kana": "しゃきっと",
        "meaning": "snapping alert"
    },
    {
        "id": "concept-273",
        "category": "concept",
        "kanji": "豪胆さ",
        "kana": "ごうたんさ",
        "meaning": "boldness"
    },
    {
        "id": "object-273",
        "category": "object",
        "kanji": "シンクマット",
        "kana": "しんくまっと",
        "meaning": "sink mat"
    },
    {
        "id": "funny-274",
        "category": "funny",
        "kanji": "ふるり",
        "kana": "ふるり",
        "meaning": "slight shiver"
    },
    {
        "id": "concept-274",
        "category": "concept",
        "kanji": "矜持",
        "kana": "きょうじ",
        "meaning": "pride and dignity"
    },
    {
        "id": "object-274",
        "category": "object",
        "kanji": "枕カバー",
        "kana": "まくらかばー",
        "meaning": "pillowcase"
    },
    {
        "id": "funny-275",
        "category": "funny",
        "kanji": "ころりん",
        "kana": "ころりん",
        "meaning": "tumbling lightly"
    },
    {
        "id": "concept-275",
        "category": "concept",
        "kanji": "充足感",
        "kana": "じゅうそくかん",
        "meaning": "sense of fullness"
    },
    {
        "id": "object-275",
        "category": "object",
        "kanji": "ハンディモップ",
        "kana": "はんでぃもっぷ",
        "meaning": "hand duster"
    },
    {
        "id": "funny-276",
        "category": "funny",
        "kanji": "ぬぼーっと",
        "kana": "ぬぼーっと",
        "meaning": "blankly dazed"
    },
    {
        "id": "concept-276",
        "category": "concept",
        "kanji": "精神統一",
        "kana": "せいしんとういつ",
        "meaning": "mental concentration"
    },
    {
        "id": "object-276",
        "category": "object",
        "kanji": "収納ボックス",
        "kana": "しゅうのうぼっくす",
        "meaning": "storage box"
    },
    {
        "id": "funny-277",
        "category": "funny",
        "kanji": "かしゃかしゃ",
        "kana": "かしゃかしゃ",
        "meaning": "rattling lightly"
    },
    {
        "id": "concept-277",
        "category": "concept",
        "kanji": "順応",
        "kana": "じゅんのう",
        "meaning": "adaptability"
    },
    {
        "id": "object-277",
        "category": "object",
        "kanji": "卓上鏡",
        "kana": "たくじょうかがみ",
        "meaning": "tabletop mirror"
    },
    {
        "id": "funny-278",
        "category": "funny",
        "kanji": "たんまり",
        "kana": "たんまり",
        "meaning": "in plenty"
    },
    {
        "id": "concept-278",
        "category": "concept",
        "kanji": "包摂",
        "kana": "ほうせつ",
        "meaning": "inclusiveness"
    },
    {
        "id": "object-278",
        "category": "object",
        "kanji": "温湿度計",
        "kana": "おんしつどけい",
        "meaning": "thermo-hygrometer"
    },
    {
        "id": "funny-279",
        "category": "funny",
        "kanji": "もそもそ",
        "kana": "もそもそ",
        "meaning": "mumbling softly"
    },
    {
        "id": "concept-279",
        "category": "concept",
        "kanji": "自在さ",
        "kana": "じざいさ",
        "meaning": "ease and freedom"
    },
    {
        "id": "object-279",
        "category": "object",
        "kanji": "置物",
        "kana": "おきもの",
        "meaning": "ornament"
    },
    {
        "id": "funny-280",
        "category": "funny",
        "kanji": "がぶり",
        "kana": "がぶり",
        "meaning": "taking a big bite"
    },
    {
        "id": "concept-280",
        "category": "concept",
        "kanji": "慎重さ",
        "kana": "しんちょうさ",
        "meaning": "carefulness"
    },
    {
        "id": "object-280",
        "category": "object",
        "kanji": "電動歯ブラシ",
        "kana": "でんどうはぶらし",
        "meaning": "electric toothbrush"
    },
    {
        "id": "funny-281",
        "category": "funny",
        "kanji": "ぽいっと",
        "kana": "ぽいっと",
        "meaning": "tossing lightly"
    },
    {
        "id": "concept-281",
        "category": "concept",
        "kanji": "風流",
        "kana": "ふうりゅう",
        "meaning": "elegant taste"
    },
    {
        "id": "object-281",
        "category": "object",
        "kanji": "ソープディスペンサー",
        "kana": "そーぷでぃすぺんさー",
        "meaning": "soap dispenser"
    },
    {
        "id": "funny-282",
        "category": "funny",
        "kanji": "もんもん",
        "kana": "もんもん",
        "meaning": "brooding uneasily"
    },
    {
        "id": "concept-282",
        "category": "concept",
        "kanji": "ひたむきさ",
        "kana": "ひたむきさ",
        "meaning": "earnest devotion"
    },
    {
        "id": "object-282",
        "category": "object",
        "kanji": "詰め替えボトル",
        "kana": "つめかえぼとる",
        "meaning": "refill bottle"
    },
    {
        "id": "funny-283",
        "category": "funny",
        "kanji": "きょろっ",
        "kana": "きょろっ",
        "meaning": "darting glance"
    },
    {
        "id": "concept-283",
        "category": "concept",
        "kanji": "清潔感",
        "kana": "せいけつかん",
        "meaning": "clean freshness"
    },
    {
        "id": "object-283",
        "category": "object",
        "kanji": "シャワーカーテン",
        "kana": "しゃわーかーてん",
        "meaning": "shower curtain"
    },
    {
        "id": "funny-284",
        "category": "funny",
        "kanji": "くいくい",
        "kana": "くいくい",
        "meaning": "tugging insistently"
    },
    {
        "id": "concept-284",
        "category": "concept",
        "kanji": "勇ましさ",
        "kana": "いさましさ",
        "meaning": "bravery"
    },
    {
        "id": "object-284",
        "category": "object",
        "kanji": "風呂おけ",
        "kana": "ふろおけ",
        "meaning": "bath bucket"
    },
    {
        "id": "funny-285",
        "category": "funny",
        "kanji": "ぶくぶく",
        "kana": "ぶくぶく",
        "meaning": "bubbling up"
    },
    {
        "id": "concept-285",
        "category": "concept",
        "kanji": "親しみ",
        "kana": "したしみ",
        "meaning": "warm familiarity"
    },
    {
        "id": "object-285",
        "category": "object",
        "kanji": "浴室マット",
        "kana": "よくしつまっと",
        "meaning": "bath mat"
    },
    {
        "id": "funny-286",
        "category": "funny",
        "kanji": "ぴしゃり",
        "kana": "ぴしゃり",
        "meaning": "sharp snap shut"
    },
    {
        "id": "concept-286",
        "category": "concept",
        "kanji": "活力",
        "kana": "かつりょく",
        "meaning": "vigor"
    },
    {
        "id": "object-286",
        "category": "object",
        "kanji": "洗濯板",
        "kana": "せんたくいた",
        "meaning": "washboard"
    },
    {
        "id": "funny-287",
        "category": "funny",
        "kanji": "だばだば",
        "kana": "だばだば",
        "meaning": "pouring out"
    },
    {
        "id": "concept-287",
        "category": "concept",
        "kanji": "希求",
        "kana": "ききゅう",
        "meaning": "longing aspiration"
    },
    {
        "id": "object-287",
        "category": "object",
        "kanji": "物干しハンガー",
        "kana": "ものほしはんがー",
        "meaning": "clothes hanger rack"
    },
    {
        "id": "funny-288",
        "category": "funny",
        "kanji": "かちん",
        "kana": "かちん",
        "meaning": "instant irritation"
    },
    {
        "id": "concept-288",
        "category": "concept",
        "kanji": "魅了",
        "kana": "みりょう",
        "meaning": "enchantment"
    },
    {
        "id": "object-288",
        "category": "object",
        "kanji": "毛玉取り",
        "kana": "けだまとり",
        "meaning": "lint remover"
    },
    {
        "id": "funny-289",
        "category": "funny",
        "kanji": "ぺたり",
        "kana": "ぺたり",
        "meaning": "flopping flat"
    },
    {
        "id": "concept-289",
        "category": "concept",
        "kanji": "公徳心",
        "kana": "こうとくしん",
        "meaning": "public spirit"
    },
    {
        "id": "object-289",
        "category": "object",
        "kanji": "靴墨",
        "kana": "くつずみ",
        "meaning": "shoe polish"
    },
    {
        "id": "funny-290",
        "category": "funny",
        "kanji": "こてん",
        "kana": "こてん",
        "meaning": "falling over"
    },
    {
        "id": "concept-290",
        "category": "concept",
        "kanji": "安息",
        "kana": "あんそく",
        "meaning": "restful peace"
    },
    {
        "id": "object-290",
        "category": "object",
        "kanji": "すべり止め",
        "kana": "すべりどめ",
        "meaning": "non-slip pad"
    },
    {
        "id": "funny-291",
        "category": "funny",
        "kanji": "ひょろひょろ",
        "kana": "ひょろひょろ",
        "meaning": "lanky and flimsy"
    },
    {
        "id": "concept-291",
        "category": "concept",
        "kanji": "叡智",
        "kana": "えいち",
        "meaning": "wisdom"
    },
    {
        "id": "object-291",
        "category": "object",
        "kanji": "電源コード",
        "kana": "でんげんこーど",
        "meaning": "power cord"
    },
    {
        "id": "funny-292",
        "category": "funny",
        "kanji": "てらてら",
        "kana": "てらてら",
        "meaning": "greasy shine"
    },
    {
        "id": "concept-292",
        "category": "concept",
        "kanji": "潤い",
        "kana": "うるおい",
        "meaning": "enrichment and softness"
    },
    {
        "id": "object-292",
        "category": "object",
        "kanji": "ケーブルクリップ",
        "kana": "けーぶるくりっぷ",
        "meaning": "cable clip"
    },
    {
        "id": "funny-293",
        "category": "funny",
        "kanji": "どろん",
        "kana": "どろん",
        "meaning": "sudden disappearance"
    },
    {
        "id": "concept-293",
        "category": "concept",
        "kanji": "連携",
        "kana": "れんけい",
        "meaning": "coordination"
    },
    {
        "id": "object-293",
        "category": "object",
        "kanji": "クリアファイル",
        "kana": "くりあふぁいる",
        "meaning": "clear folder"
    },
    {
        "id": "funny-294",
        "category": "funny",
        "kanji": "にょきにょき",
        "kana": "にょきにょき",
        "meaning": "sprouting up"
    },
    {
        "id": "concept-294",
        "category": "concept",
        "kanji": "正念場",
        "kana": "しょうねんば",
        "meaning": "crucial moment"
    },
    {
        "id": "object-294",
        "category": "object",
        "kanji": "バインダー",
        "kana": "ばいんだー",
        "meaning": "binder"
    },
    {
        "id": "funny-295",
        "category": "funny",
        "kanji": "もたっと",
        "kana": "もたっと",
        "meaning": "heavy plop"
    },
    {
        "id": "concept-295",
        "category": "concept",
        "kanji": "仁徳",
        "kana": "じんとく",
        "meaning": "benevolence"
    },
    {
        "id": "object-295",
        "category": "object",
        "kanji": "付箋ケース",
        "kana": "ふせんけーす",
        "meaning": "sticky note holder"
    },
    {
        "id": "funny-296",
        "category": "funny",
        "kanji": "ふにゃっと",
        "kana": "ふにゃっと",
        "meaning": "going floppy"
    },
    {
        "id": "concept-296",
        "category": "concept",
        "kanji": "敬虔",
        "kana": "けいけん",
        "meaning": "reverence"
    },
    {
        "id": "object-296",
        "category": "object",
        "kanji": "ペーパーナイフ",
        "kana": "ぺーぱーないふ",
        "meaning": "paper knife"
    },
    {
        "id": "funny-297",
        "category": "funny",
        "kanji": "がんがん",
        "kana": "がんがん",
        "meaning": "pounding hard"
    },
    {
        "id": "concept-297",
        "category": "concept",
        "kanji": "平穏",
        "kana": "へいおん",
        "meaning": "calm stability"
    },
    {
        "id": "object-297",
        "category": "object",
        "kanji": "ドキュメントトレー",
        "kana": "どきゅめんととれー",
        "meaning": "document tray"
    },
    {
        "id": "funny-298",
        "category": "funny",
        "kanji": "どっぷり",
        "kana": "どっぷり",
        "meaning": "fully immersed"
    },
    {
        "id": "concept-298",
        "category": "concept",
        "kanji": "多面性",
        "kana": "ためんせい",
        "meaning": "complexity"
    },
    {
        "id": "object-298",
        "category": "object",
        "kanji": "ラベルシール",
        "kana": "らべるしーる",
        "meaning": "label sticker"
    },
    {
        "id": "funny-299",
        "category": "funny",
        "kanji": "ぱたり",
        "kana": "ぱたり",
        "meaning": "sudden stop"
    },
    {
        "id": "concept-299",
        "category": "concept",
        "kanji": "余地",
        "kana": "よち",
        "meaning": "room for possibility"
    },
    {
        "id": "object-299",
        "category": "object",
        "kanji": "USBハブ",
        "kana": "ゆーえすびーはぶ",
        "meaning": "USB hub"
    },
    {
        "id": "funny-300",
        "category": "funny",
        "kanji": "ふるっと",
        "kana": "ふるっと",
        "meaning": "quick shiver"
    },
    {
        "id": "concept-300",
        "category": "concept",
        "kanji": "寛ぎ",
        "kana": "くつろぎ",
        "meaning": "relaxation"
    },
    {
        "id": "object-300",
        "category": "object",
        "kanji": "読書灯",
        "kana": "どくしょとう",
        "meaning": "reading light"
    },
    {
        "id": "funny-301",
        "category": "funny",
        "kanji": "むくっと",
        "kana": "むくっと",
        "meaning": "popping upright"
    },
    {
        "id": "concept-301",
        "category": "concept",
        "kanji": "柔らかさ",
        "kana": "やわらかさ",
        "meaning": "gentleness"
    },
    {
        "id": "object-301",
        "category": "object",
        "kanji": "レターオープナー",
        "kana": "れたーおーぷんなー",
        "meaning": "letter opener"
    },
    {
        "id": "funny-302",
        "category": "funny",
        "kanji": "へにゃへにゃ",
        "kana": "へにゃへにゃ",
        "meaning": "totally floppy"
    },
    {
        "id": "concept-302",
        "category": "concept",
        "kanji": "志操",
        "kana": "しそう",
        "meaning": "principles"
    },
    {
        "id": "object-302",
        "category": "object",
        "kanji": "封かんシール",
        "kana": "ふうかんしーる",
        "meaning": "sealing sticker"
    },
    {
        "id": "funny-303",
        "category": "funny",
        "kanji": "ぽけーっと",
        "kana": "ぽけーっと",
        "meaning": "zoning out"
    },
    {
        "id": "concept-303",
        "category": "concept",
        "kanji": "愛想",
        "kana": "あいそ",
        "meaning": "cordial charm"
    },
    {
        "id": "object-303",
        "category": "object",
        "kanji": "書類ケース",
        "kana": "しょるいけーす",
        "meaning": "document case"
    },
    {
        "id": "funny-304",
        "category": "funny",
        "kanji": "きっかり",
        "kana": "きっかり",
        "meaning": "exactly on time"
    },
    {
        "id": "concept-304",
        "category": "concept",
        "kanji": "精妙さ",
        "kana": "せいみょうさ",
        "meaning": "finesse"
    },
    {
        "id": "object-304",
        "category": "object",
        "kanji": "卓上カレンダー",
        "kana": "たくじょうかれんだー",
        "meaning": "desk calendar"
    },
    {
        "id": "funny-305",
        "category": "funny",
        "kanji": "ばくばく",
        "kana": "ばくばく",
        "meaning": "heart racing hard"
    },
    {
        "id": "concept-305",
        "category": "concept",
        "kanji": "慎ましさ",
        "kana": "つつましさ",
        "meaning": "modesty"
    },
    {
        "id": "object-305",
        "category": "object",
        "kanji": "マグネットクリップ",
        "kana": "まぐねっとくりっぷ",
        "meaning": "magnetic clip"
    },
    {
        "id": "funny-306",
        "category": "funny",
        "kanji": "じわっ",
        "kana": "じわっ",
        "meaning": "slowly welling up"
    },
    {
        "id": "concept-306",
        "category": "concept",
        "kanji": "丁重さ",
        "kana": "ていちょうさ",
        "meaning": "courtesy"
    },
    {
        "id": "object-306",
        "category": "object",
        "kanji": "ケーブルタイ",
        "kana": "けーぶるたい",
        "meaning": "cable tie"
    },
    {
        "id": "funny-307",
        "category": "funny",
        "kanji": "つやつや",
        "kana": "つやつや",
        "meaning": "glossy shine"
    },
    {
        "id": "concept-307",
        "category": "concept",
        "kanji": "芯の強さ",
        "kana": "しんのつよさ",
        "meaning": "inner strength"
    },
    {
        "id": "object-307",
        "category": "object",
        "kanji": "コイン電池",
        "kana": "こいんでんち",
        "meaning": "coin cell battery"
    },
    {
        "id": "funny-308",
        "category": "funny",
        "kanji": "ぱんっと",
        "kana": "ぱんっと",
        "meaning": "with a quick snap"
    },
    {
        "id": "concept-308",
        "category": "concept",
        "kanji": "悠然",
        "kana": "ゆうぜん",
        "meaning": "calm composure"
    },
    {
        "id": "object-308",
        "category": "object",
        "kanji": "スマホスタンド",
        "kana": "すまほすたんど",
        "meaning": "phone stand"
    },
    {
        "id": "funny-309",
        "category": "funny",
        "kanji": "ぎゅるぎゅる",
        "kana": "ぎゅるぎゅる",
        "meaning": "spinning wildly"
    },
    {
        "id": "concept-309",
        "category": "concept",
        "kanji": "躍進",
        "kana": "やくしん",
        "meaning": "rapid progress"
    },
    {
        "id": "object-309",
        "category": "object",
        "kanji": "眼鏡ケース",
        "kana": "めがねけーす",
        "meaning": "glasses case"
    },
    {
        "id": "funny-310",
        "category": "funny",
        "kanji": "ひょこひょこ",
        "kana": "ひょこひょこ",
        "meaning": "bobbing along"
    },
    {
        "id": "concept-310",
        "category": "concept",
        "kanji": "分相応",
        "kana": "ぶんそうおう",
        "meaning": "knowing one's place"
    },
    {
        "id": "object-310",
        "category": "object",
        "kanji": "ペン立て",
        "kana": "ぺんたて",
        "meaning": "pen holder"
    },
    {
        "id": "funny-311",
        "category": "funny",
        "kanji": "しゅわしゅわ",
        "kana": "しゅわしゅわ",
        "meaning": "fizzy bubbling"
    },
    {
        "id": "concept-311",
        "category": "concept",
        "kanji": "美しさ",
        "kana": "うつくしさ",
        "meaning": "beauty"
    },
    {
        "id": "object-311",
        "category": "object",
        "kanji": "レシート入れ",
        "kana": "れしーといれ",
        "meaning": "receipt holder"
    },
    {
        "id": "funny-312",
        "category": "funny",
        "kanji": "ぬたぬた",
        "kana": "ぬたぬた",
        "meaning": "sticky and muddy"
    },
    {
        "id": "concept-312",
        "category": "concept",
        "kanji": "懐の深さ",
        "kana": "ふところのふかさ",
        "meaning": "generosity"
    },
    {
        "id": "object-312",
        "category": "object",
        "kanji": "キーケース",
        "kana": "きーけーす",
        "meaning": "key case"
    },
    {
        "id": "funny-313",
        "category": "funny",
        "kanji": "すくっと",
        "kana": "すくっと",
        "meaning": "springing to one's feet"
    },
    {
        "id": "concept-313",
        "category": "concept",
        "kanji": "一貫性",
        "kana": "いっかんせい",
        "meaning": "consistency"
    },
    {
        "id": "object-313",
        "category": "object",
        "kanji": "ブックエンド",
        "kana": "ぶっくえんど",
        "meaning": "bookend"
    },
    {
        "id": "funny-314",
        "category": "funny",
        "kanji": "ぽやぽや",
        "kana": "ぽやぽや",
        "meaning": "hazy and dreamy"
    },
    {
        "id": "concept-314",
        "category": "concept",
        "kanji": "純朴さ",
        "kana": "じゅんぼくさ",
        "meaning": "simplicity"
    },
    {
        "id": "object-314",
        "category": "object",
        "kanji": "書見台",
        "kana": "しょけんだい",
        "meaning": "reading stand"
    },
    {
        "id": "funny-315",
        "category": "funny",
        "kanji": "ばたん",
        "kana": "ばたん",
        "meaning": "abrupt slam"
    },
    {
        "id": "concept-315",
        "category": "concept",
        "kanji": "気品",
        "kana": "きひん",
        "meaning": "elegance"
    },
    {
        "id": "object-315",
        "category": "object",
        "kanji": "ラミネーター",
        "kana": "らみねーたー",
        "meaning": "laminator"
    },
    {
        "id": "funny-316",
        "category": "funny",
        "kanji": "ぴしっと",
        "kana": "ぴしっと",
        "meaning": "crisp and sharp"
    },
    {
        "id": "concept-316",
        "category": "concept",
        "kanji": "緩急",
        "kana": "かんきゅう",
        "meaning": "rhythm of pace"
    },
    {
        "id": "object-316",
        "category": "object",
        "kanji": "穴補強シール",
        "kana": "あなほきょうしーる",
        "meaning": "reinforcement stickers"
    },
    {
        "id": "funny-317",
        "category": "funny",
        "kanji": "じりじり",
        "kana": "じりじり",
        "meaning": "inching closer"
    },
    {
        "id": "concept-317",
        "category": "concept",
        "kanji": "安堵感",
        "kana": "あんどかん",
        "meaning": "sense of relief"
    },
    {
        "id": "object-317",
        "category": "object",
        "kanji": "梱包テープ",
        "kana": "こんぽうてーぷ",
        "meaning": "packing tape"
    },
    {
        "id": "funny-318",
        "category": "funny",
        "kanji": "ほてほて",
        "kana": "ほてほて",
        "meaning": "warmly flushed"
    },
    {
        "id": "concept-318",
        "category": "concept",
        "kanji": "円満",
        "kana": "えんまん",
        "meaning": "harmony"
    },
    {
        "id": "object-318",
        "category": "object",
        "kanji": "はんだごて",
        "kana": "はんだごて",
        "meaning": "soldering iron"
    },
    {
        "id": "funny-319",
        "category": "funny",
        "kanji": "びしびし",
        "kana": "びしびし",
        "meaning": "strict and intense"
    },
    {
        "id": "concept-319",
        "category": "concept",
        "kanji": "高潔さ",
        "kana": "こうけつさ",
        "meaning": "integrity"
    },
    {
        "id": "object-319",
        "category": "object",
        "kanji": "六角レンチ",
        "kana": "ろっかくれんち",
        "meaning": "Allen key"
    },
    {
        "id": "funny-320",
        "category": "funny",
        "kanji": "ぱくり",
        "kana": "ぱくり",
        "meaning": "biting right into it"
    },
    {
        "id": "concept-320",
        "category": "concept",
        "kanji": "洞察力",
        "kana": "どうさつりょく",
        "meaning": "insightfulness"
    },
    {
        "id": "object-320",
        "category": "object",
        "kanji": "工具袋",
        "kana": "こうぐぶくろ",
        "meaning": "tool bag"
    },
    {
        "id": "funny-321",
        "category": "funny",
        "kanji": "どっかり",
        "kana": "どっかり",
        "meaning": "plopping down"
    },
    {
        "id": "concept-321",
        "category": "concept",
        "kanji": "自律心",
        "kana": "じりつしん",
        "meaning": "self-discipline"
    },
    {
        "id": "object-321",
        "category": "object",
        "kanji": "養生テープ",
        "kana": "ようじょうてーぷ",
        "meaning": "protective tape"
    },
    {
        "id": "funny-322",
        "category": "funny",
        "kanji": "ふにゃり",
        "kana": "ふにゃり",
        "meaning": "going limp"
    },
    {
        "id": "concept-322",
        "category": "concept",
        "kanji": "謙譲",
        "kana": "けんじょう",
        "meaning": "humility"
    },
    {
        "id": "object-322",
        "category": "object",
        "kanji": "変換プラグ",
        "kana": "へんかんぷらぐ",
        "meaning": "plug adapter"
    },
    {
        "id": "funny-323",
        "category": "funny",
        "kanji": "きらん",
        "kana": "きらん",
        "meaning": "quick glitter"
    },
    {
        "id": "concept-323",
        "category": "concept",
        "kanji": "忍耐力",
        "kana": "にんたいりょく",
        "meaning": "patience"
    },
    {
        "id": "object-323",
        "category": "object",
        "kanji": "モニター台",
        "kana": "もにたーだい",
        "meaning": "monitor stand"
    },
    {
        "id": "funny-324",
        "category": "funny",
        "kanji": "じーん",
        "kana": "じーん",
        "meaning": "deep emotional sting"
    },
    {
        "id": "concept-324",
        "category": "concept",
        "kanji": "克服力",
        "kana": "こくふくりょく",
        "meaning": "overcoming power"
    },
    {
        "id": "object-324",
        "category": "object",
        "kanji": "ノートパソコン台",
        "kana": "のーとぱそこんだい",
        "meaning": "laptop stand"
    },
    {
        "id": "funny-325",
        "category": "funny",
        "kanji": "ほっこり",
        "kana": "ほっこり",
        "meaning": "cozy and content"
    },
    {
        "id": "concept-325",
        "category": "concept",
        "kanji": "手応え",
        "kana": "てごたえ",
        "meaning": "tangible progress"
    },
    {
        "id": "object-325",
        "category": "object",
        "kanji": "充電スタンド",
        "kana": "じゅうでんすたんど",
        "meaning": "charging dock"
    },
    {
        "id": "funny-326",
        "category": "funny",
        "kanji": "つんつん",
        "kana": "つんつん",
        "meaning": "prickly and poking"
    },
    {
        "id": "concept-326",
        "category": "concept",
        "kanji": "俊敏さ",
        "kana": "しゅんびんさ",
        "meaning": "agility"
    },
    {
        "id": "object-326",
        "category": "object",
        "kanji": "SDカード",
        "kana": "えすでぃーかーど",
        "meaning": "SD card"
    },
    {
        "id": "funny-327",
        "category": "funny",
        "kanji": "ふかふか",
        "kana": "ふかふか",
        "meaning": "plush softness"
    },
    {
        "id": "concept-327",
        "category": "concept",
        "kanji": "余裕感",
        "kana": "よゆうかん",
        "meaning": "sense of breathing room"
    },
    {
        "id": "object-327",
        "category": "object",
        "kanji": "カードリーダー",
        "kana": "かーどりーだー",
        "meaning": "card reader"
    },
    {
        "id": "funny-328",
        "category": "funny",
        "kanji": "わちゃわちゃ",
        "kana": "わちゃわちゃ",
        "meaning": "chaotic bustle"
    },
    {
        "id": "concept-328",
        "category": "concept",
        "kanji": "調和感",
        "kana": "ちょうわかん",
        "meaning": "sense of harmony"
    },
    {
        "id": "object-328",
        "category": "object",
        "kanji": "マウスパッド",
        "kana": "まうすぱっど",
        "meaning": "mouse pad"
    },
    {
        "id": "funny-329",
        "category": "funny",
        "kanji": "ぐぬぬ",
        "kana": "ぐぬぬ",
        "meaning": "frustrated growl"
    },
    {
        "id": "concept-329",
        "category": "concept",
        "kanji": "一念",
        "kana": "いちねん",
        "meaning": "focused intention"
    },
    {
        "id": "object-329",
        "category": "object",
        "kanji": "クリーニングクロス",
        "kana": "くりーにんぐくろす",
        "meaning": "cleaning cloth"
    },
    {
        "id": "funny-330",
        "category": "funny",
        "kanji": "ちょこん",
        "kana": "ちょこん",
        "meaning": "perched neatly"
    },
    {
        "id": "concept-330",
        "category": "concept",
        "kanji": "向心力",
        "kana": "こうしんりょく",
        "meaning": "cohesion"
    },
    {
        "id": "object-330",
        "category": "object",
        "kanji": "レンズ拭き",
        "kana": "れんずふき",
        "meaning": "lens cloth"
    },
    {
        "id": "funny-331",
        "category": "funny",
        "kanji": "のそっと",
        "kana": "のそっと",
        "meaning": "lumbering out"
    },
    {
        "id": "concept-331",
        "category": "concept",
        "kanji": "率先",
        "kana": "そっせん",
        "meaning": "leading by example"
    },
    {
        "id": "object-331",
        "category": "object",
        "kanji": "裁断機",
        "kana": "さいだんき",
        "meaning": "paper cutter"
    },
    {
        "id": "funny-332",
        "category": "funny",
        "kanji": "ぱきっと",
        "kana": "ぱきっと",
        "meaning": "clean snap"
    },
    {
        "id": "concept-332",
        "category": "concept",
        "kanji": "没入",
        "kana": "ぼつにゅう",
        "meaning": "immersion"
    },
    {
        "id": "object-332",
        "category": "object",
        "kanji": "クリップボード",
        "kana": "くりっぷぼーど",
        "meaning": "clipboard"
    },
    {
        "id": "funny-333",
        "category": "funny",
        "kanji": "じたじた",
        "kana": "じたじた",
        "meaning": "kicking frantically"
    },
    {
        "id": "concept-333",
        "category": "concept",
        "kanji": "誠心",
        "kana": "せいしん",
        "meaning": "sincerity of heart"
    },
    {
        "id": "object-333",
        "category": "object",
        "kanji": "ホワイトボード",
        "kana": "ほわいとぼーど",
        "meaning": "whiteboard"
    },
    {
        "id": "funny-334",
        "category": "funny",
        "kanji": "ゆるゆる",
        "kana": "ゆるゆる",
        "meaning": "loose and relaxed"
    },
    {
        "id": "concept-334",
        "category": "concept",
        "kanji": "無心",
        "kana": "むしん",
        "meaning": "selfless state"
    },
    {
        "id": "object-334",
        "category": "object",
        "kanji": "ボードマーカー",
        "kana": "ぼーどまーかー",
        "meaning": "board marker"
    },
    {
        "id": "funny-335",
        "category": "funny",
        "kanji": "ぴちぴち",
        "kana": "ぴちぴち",
        "meaning": "lively and fresh"
    },
    {
        "id": "concept-335",
        "category": "concept",
        "kanji": "温情味",
        "kana": "おんじょうみ",
        "meaning": "warmth of feeling"
    },
    {
        "id": "object-335",
        "category": "object",
        "kanji": "ホワイトボード消し",
        "kana": "ほわいとぼーどけし",
        "meaning": "whiteboard eraser"
    },
    {
        "id": "funny-336",
        "category": "funny",
        "kanji": "すぽっと",
        "kana": "すぽっと",
        "meaning": "slipping neatly in"
    },
    {
        "id": "concept-336",
        "category": "concept",
        "kanji": "熟考",
        "kana": "じゅっこう",
        "meaning": "deep thought"
    },
    {
        "id": "object-336",
        "category": "object",
        "kanji": "マスキングテープ",
        "kana": "ますきんぐてーぷ",
        "meaning": "masking tape"
    },
    {
        "id": "funny-337",
        "category": "funny",
        "kanji": "わたわた",
        "kana": "わたわた",
        "meaning": "flustered bustle"
    },
    {
        "id": "concept-337",
        "category": "concept",
        "kanji": "純真",
        "kana": "じゅんしん",
        "meaning": "innocence"
    },
    {
        "id": "object-337",
        "category": "object",
        "kanji": "製本テープ",
        "kana": "せいほんてーぷ",
        "meaning": "binding tape"
    },
    {
        "id": "funny-338",
        "category": "funny",
        "kanji": "どきり",
        "kana": "どきり",
        "meaning": "sudden jolt"
    },
    {
        "id": "concept-338",
        "category": "concept",
        "kanji": "配慮深さ",
        "kana": "はいりょぶかさ",
        "meaning": "thoughtfulness"
    },
    {
        "id": "object-338",
        "category": "object",
        "kanji": "替え芯",
        "kana": "かえしん",
        "meaning": "pen refill"
    },
    {
        "id": "funny-339",
        "category": "funny",
        "kanji": "しゅんと",
        "kana": "しゅんと",
        "meaning": "crestfallen and quiet"
    },
    {
        "id": "concept-339",
        "category": "concept",
        "kanji": "親和力",
        "kana": "しんわりょく",
        "meaning": "approachability"
    },
    {
        "id": "object-339",
        "category": "object",
        "kanji": "インクカートリッジ",
        "kana": "いんくかーとりっじ",
        "meaning": "ink cartridge"
    },
    {
        "id": "funny-340",
        "category": "funny",
        "kanji": "ぴょんと",
        "kana": "ぴょんと",
        "meaning": "hopping lightly"
    },
    {
        "id": "concept-340",
        "category": "concept",
        "kanji": "練達",
        "kana": "れんたつ",
        "meaning": "seasoned skill"
    },
    {
        "id": "object-340",
        "category": "object",
        "kanji": "イヤーピース",
        "kana": "いやーぴーす",
        "meaning": "earbud tips"
    },
    {
        "id": "funny-341",
        "category": "funny",
        "kanji": "つるん",
        "kana": "つるん",
        "meaning": "smooth slip"
    },
    {
        "id": "concept-341",
        "category": "concept",
        "kanji": "自在感",
        "kana": "じざいかん",
        "meaning": "effortless freedom"
    },
    {
        "id": "object-341",
        "category": "object",
        "kanji": "ケーブルケース",
        "kana": "けーぶるけーす",
        "meaning": "cable organizer case"
    },
    {
        "id": "funny-342",
        "category": "funny",
        "kanji": "ちょろちょろ",
        "kana": "ちょろちょろ",
        "meaning": "trickling or darting about"
    },
    {
        "id": "concept-342",
        "category": "concept",
        "kanji": "品の良さ",
        "kana": "ひんのよさ",
        "meaning": "refinement"
    },
    {
        "id": "object-342",
        "category": "object",
        "kanji": "タブレットスタンド",
        "kana": "たぶれっとすたんど",
        "meaning": "tablet stand"
    },
    {
        "id": "funny-343",
        "category": "funny",
        "kanji": "かっか",
        "kana": "かっか",
        "meaning": "blazing hot or angry"
    },
    {
        "id": "concept-343",
        "category": "concept",
        "kanji": "進取",
        "kana": "しんしゅ",
        "meaning": "spirit of enterprise"
    },
    {
        "id": "object-343",
        "category": "object",
        "kanji": "リモコン",
        "kana": "りもこん",
        "meaning": "remote control"
    },
    {
        "id": "funny-344",
        "category": "funny",
        "kanji": "もぞっと",
        "kana": "もぞっと",
        "meaning": "sudden wriggle"
    },
    {
        "id": "concept-344",
        "category": "concept",
        "kanji": "慎独",
        "kana": "しんどく",
        "meaning": "integrity in private"
    },
    {
        "id": "object-344",
        "category": "object",
        "kanji": "電池ケース",
        "kana": "でんちけーす",
        "meaning": "battery case"
    },
    {
        "id": "funny-345",
        "category": "funny",
        "kanji": "ぽつん",
        "kana": "ぽつん",
        "meaning": "all alone"
    },
    {
        "id": "concept-345",
        "category": "concept",
        "kanji": "安定感",
        "kana": "あんていかん",
        "meaning": "steadiness"
    },
    {
        "id": "object-345",
        "category": "object",
        "kanji": "突っ張り棒",
        "kana": "つっぱりぼう",
        "meaning": "tension rod"
    },
    {
        "id": "funny-346",
        "category": "funny",
        "kanji": "もりっと",
        "kana": "もりっと",
        "meaning": "heaping up"
    },
    {
        "id": "concept-346",
        "category": "concept",
        "kanji": "納得感",
        "kana": "なっとくかん",
        "meaning": "sense of conviction"
    },
    {
        "id": "object-346",
        "category": "object",
        "kanji": "防虫剤",
        "kana": "ぼうちゅうざい",
        "meaning": "moth repellent"
    },
    {
        "id": "funny-347",
        "category": "funny",
        "kanji": "きりり",
        "kana": "きりり",
        "meaning": "taut and sharp"
    },
    {
        "id": "concept-347",
        "category": "concept",
        "kanji": "情愛",
        "kana": "じょうあい",
        "meaning": "tender affection"
    },
    {
        "id": "object-347",
        "category": "object",
        "kanji": "除湿剤",
        "kana": "じょしつざい",
        "meaning": "dehumidifier pack"
    },
    {
        "id": "funny-348",
        "category": "funny",
        "kanji": "ばっちり",
        "kana": "ばっちり",
        "meaning": "perfectly"
    },
    {
        "id": "concept-348",
        "category": "concept",
        "kanji": "余白感",
        "kana": "よはくかん",
        "meaning": "sense of space"
    },
    {
        "id": "object-348",
        "category": "object",
        "kanji": "ほうろう容器",
        "kana": "ほうろうようき",
        "meaning": "enamel container"
    },
    {
        "id": "funny-349",
        "category": "funny",
        "kanji": "ぬくっと",
        "kana": "ぬくっと",
        "meaning": "easing into warmth"
    },
    {
        "id": "concept-349",
        "category": "concept",
        "kanji": "丹念さ",
        "kana": "たんねんさ",
        "meaning": "careful thoroughness"
    },
    {
        "id": "object-349",
        "category": "object",
        "kanji": "計量ボトル",
        "kana": "けいりょうぼとる",
        "meaning": "measuring bottle"
    },
    {
        "id": "funny-350",
        "category": "funny",
        "kanji": "ごちゃり",
        "kana": "ごちゃり",
        "meaning": "all jumbled up"
    },
    {
        "id": "concept-350",
        "category": "concept",
        "kanji": "快心",
        "kana": "かいしん",
        "meaning": "wholehearted satisfaction"
    },
    {
        "id": "object-350",
        "category": "object",
        "kanji": "ドリッパー",
        "kana": "どりっぱー",
        "meaning": "coffee dripper"
    },
    {
        "id": "funny-351",
        "category": "funny",
        "kanji": "へろっ",
        "kana": "へろっ",
        "meaning": "flopping weakly"
    },
    {
        "id": "concept-351",
        "category": "concept",
        "kanji": "思慮深さ",
        "kana": "しりょぶかさ",
        "meaning": "thoughtfulness"
    },
    {
        "id": "object-351",
        "category": "object",
        "kanji": "書類ばさみ",
        "kana": "しょるいばさみ",
        "meaning": "document clamp"
    },
    {
        "id": "funny-352",
        "category": "funny",
        "kanji": "ぐんにゃり",
        "kana": "ぐんにゃり",
        "meaning": "limply bent"
    },
    {
        "id": "concept-352",
        "category": "concept",
        "kanji": "沈着さ",
        "kana": "ちんちゃくさ",
        "meaning": "composure"
    },
    {
        "id": "object-352",
        "category": "object",
        "kanji": "伝票ばさみ",
        "kana": "でんぴょうばさみ",
        "meaning": "receipt clipboard"
    },
    {
        "id": "funny-353",
        "category": "funny",
        "kanji": "ひたひた",
        "kana": "ひたひた",
        "meaning": "creeping close"
    },
    {
        "id": "concept-353",
        "category": "concept",
        "kanji": "節義",
        "kana": "せつぎ",
        "meaning": "fidelity to principles"
    },
    {
        "id": "object-353",
        "category": "object",
        "kanji": "指サック",
        "kana": "ゆびさっく",
        "meaning": "finger cot"
    },
    {
        "id": "funny-354",
        "category": "funny",
        "kanji": "くしゃっ",
        "kana": "くしゃっ",
        "meaning": "crumpling flat"
    },
    {
        "id": "concept-354",
        "category": "concept",
        "kanji": "志気",
        "kana": "しき",
        "meaning": "morale"
    },
    {
        "id": "object-354",
        "category": "object",
        "kanji": "朱肉ケース",
        "kana": "しゅにくけーす",
        "meaning": "stamp pad case"
    },
    {
        "id": "funny-355",
        "category": "funny",
        "kanji": "ぴたり",
        "kana": "ぴたり",
        "meaning": "stopping dead"
    },
    {
        "id": "concept-355",
        "category": "concept",
        "kanji": "明晰さ",
        "kana": "めいせきさ",
        "meaning": "clarity"
    },
    {
        "id": "object-355",
        "category": "object",
        "kanji": "インデックスシール",
        "kana": "いんでっくすしーる",
        "meaning": "index sticker"
    },
    {
        "id": "funny-356",
        "category": "funny",
        "kanji": "こくり",
        "kana": "こくり",
        "meaning": "nodding off"
    },
    {
        "id": "concept-356",
        "category": "concept",
        "kanji": "奥ゆかしさ",
        "kana": "おくゆかしさ",
        "meaning": "modest grace"
    },
    {
        "id": "object-356",
        "category": "object",
        "kanji": "修正テープ",
        "kana": "しゅうせいてーぷ",
        "meaning": "correction tape"
    },
    {
        "id": "funny-357",
        "category": "funny",
        "kanji": "そそくさ",
        "kana": "そそくさ",
        "meaning": "hurriedly"
    },
    {
        "id": "concept-357",
        "category": "concept",
        "kanji": "好尚",
        "kana": "こうしょう",
        "meaning": "personal taste"
    },
    {
        "id": "object-357",
        "category": "object",
        "kanji": "修正液",
        "kana": "しゅうせいえき",
        "meaning": "correction fluid"
    },
    {
        "id": "funny-358",
        "category": "funny",
        "kanji": "てへへ",
        "kana": "てへへ",
        "meaning": "sheepish laugh"
    },
    {
        "id": "concept-358",
        "category": "concept",
        "kanji": "精神力",
        "kana": "せいしんりょく",
        "meaning": "mental strength"
    },
    {
        "id": "object-358",
        "category": "object",
        "kanji": "両面テープ",
        "kana": "りょうめんてーぷ",
        "meaning": "double-sided tape"
    },
    {
        "id": "funny-359",
        "category": "funny",
        "kanji": "しーっ",
        "kana": "しーっ",
        "meaning": "hushed silence"
    },
    {
        "id": "concept-359",
        "category": "concept",
        "kanji": "節操",
        "kana": "せっそう",
        "meaning": "integrity"
    },
    {
        "id": "object-359",
        "category": "object",
        "kanji": "裁縫メジャー",
        "kana": "さいほうめじゃー",
        "meaning": "sewing tape measure"
    },
    {
        "id": "funny-360",
        "category": "funny",
        "kanji": "わんさか",
        "kana": "わんさか",
        "meaning": "in droves"
    },
    {
        "id": "concept-360",
        "category": "concept",
        "kanji": "胆力",
        "kana": "たんりょく",
        "meaning": "nerve and courage"
    },
    {
        "id": "object-360",
        "category": "object",
        "kanji": "糸通し",
        "kana": "いととおし",
        "meaning": "needle threader"
    },
    {
        "id": "funny-361",
        "category": "funny",
        "kanji": "ごわごわ",
        "kana": "ごわごわ",
        "meaning": "stiff and coarse"
    },
    {
        "id": "concept-361",
        "category": "concept",
        "kanji": "信望",
        "kana": "しんぼう",
        "meaning": "esteem and trust"
    },
    {
        "id": "object-361",
        "category": "object",
        "kanji": "ミニドライバー",
        "kana": "みにどらいばー",
        "meaning": "precision screwdriver"
    },
    {
        "id": "funny-362",
        "category": "funny",
        "kanji": "ひょいっ",
        "kana": "ひょいっ",
        "meaning": "with a quick lift"
    },
    {
        "id": "concept-362",
        "category": "concept",
        "kanji": "包容性",
        "kana": "ほうようせい",
        "meaning": "inclusiveness"
    },
    {
        "id": "object-362",
        "category": "object",
        "kanji": "ニッパー",
        "kana": "にっぱー",
        "meaning": "side cutters"
    },
    {
        "id": "funny-363",
        "category": "funny",
        "kanji": "ずばり",
        "kana": "ずばり",
        "meaning": "right on point"
    },
    {
        "id": "concept-363",
        "category": "concept",
        "kanji": "公明正大",
        "kana": "こうめいせいだい",
        "meaning": "fairness and openness"
    },
    {
        "id": "object-363",
        "category": "object",
        "kanji": "ゴムハンマー",
        "kana": "ごむはんまー",
        "meaning": "rubber mallet"
    },
    {
        "id": "funny-364",
        "category": "funny",
        "kanji": "ぱくっ",
        "kana": "ぱくっ",
        "meaning": "taking a bite"
    },
    {
        "id": "concept-364",
        "category": "concept",
        "kanji": "寛大さ",
        "kana": "かんだいさ",
        "meaning": "magnanimity"
    },
    {
        "id": "object-364",
        "category": "object",
        "kanji": "作業手袋",
        "kana": "さぎょうてぶくろ",
        "meaning": "work gloves"
    },
    {
        "id": "funny-365",
        "category": "funny",
        "kanji": "つるり",
        "kana": "つるり",
        "meaning": "slipping smoothly"
    },
    {
        "id": "concept-365",
        "category": "concept",
        "kanji": "実直さ",
        "kana": "じっちょくさ",
        "meaning": "honesty"
    },
    {
        "id": "object-365",
        "category": "object",
        "kanji": "カラビナ",
        "kana": "からびな",
        "meaning": "carabiner"
    },
    {
        "id": "funny-366",
        "category": "funny",
        "kanji": "ぼそぼそ",
        "kana": "ぼそぼそ",
        "meaning": "mumbling quietly"
    },
    {
        "id": "concept-366",
        "category": "concept",
        "kanji": "謙遜",
        "kana": "けんそん",
        "meaning": "humility"
    },
    {
        "id": "object-366",
        "category": "object",
        "kanji": "結束バンド",
        "kana": "けっそくばんど",
        "meaning": "zip tie"
    },
    {
        "id": "funny-367",
        "category": "funny",
        "kanji": "どよどよ",
        "kana": "どよどよ",
        "meaning": "uneasy rumble"
    },
    {
        "id": "concept-367",
        "category": "concept",
        "kanji": "高まり",
        "kana": "たかまり",
        "meaning": "rising momentum"
    },
    {
        "id": "object-367",
        "category": "object",
        "kanji": "配線カバー",
        "kana": "はいせんかばー",
        "meaning": "cable cover"
    },
    {
        "id": "funny-368",
        "category": "funny",
        "kanji": "ぺたんこ",
        "kana": "ぺたんこ",
        "meaning": "flat as a pancake"
    },
    {
        "id": "concept-368",
        "category": "concept",
        "kanji": "慈愛心",
        "kana": "じあいしん",
        "meaning": "loving kindness"
    },
    {
        "id": "object-368",
        "category": "object",
        "kanji": "巻き取りメジャー",
        "kana": "まきとりめじゃー",
        "meaning": "retractable tape measure"
    },
    {
        "id": "funny-369",
        "category": "funny",
        "kanji": "ぐにゃり",
        "kana": "ぐにゃり",
        "meaning": "bending limply"
    },
    {
        "id": "concept-369",
        "category": "concept",
        "kanji": "大志",
        "kana": "たいし",
        "meaning": "great ambition"
    },
    {
        "id": "object-369",
        "category": "object",
        "kanji": "ドアフック",
        "kana": "どあふっく",
        "meaning": "over-door hook"
    },
    {
        "id": "funny-370",
        "category": "funny",
        "kanji": "ほやほや",
        "kana": "ほやほや",
        "meaning": "freshly made"
    },
    {
        "id": "concept-370",
        "category": "concept",
        "kanji": "研鑽",
        "kana": "けんさん",
        "meaning": "continual study"
    },
    {
        "id": "object-370",
        "category": "object",
        "kanji": "引き出しトレー",
        "kana": "ひきだしとれー",
        "meaning": "drawer tray"
    },
    {
        "id": "funny-371",
        "category": "funny",
        "kanji": "たらり",
        "kana": "たらり",
        "meaning": "dripping down"
    },
    {
        "id": "concept-371",
        "category": "concept",
        "kanji": "熟練",
        "kana": "じゅくれん",
        "meaning": "mastery"
    },
    {
        "id": "object-371",
        "category": "object",
        "kanji": "卓上扇風機",
        "kana": "たくじょうせんぷうき",
        "meaning": "desktop fan"
    },
    {
        "id": "funny-372",
        "category": "funny",
        "kanji": "ぽつり",
        "kana": "ぽつり",
        "meaning": "single quiet drop"
    },
    {
        "id": "concept-372",
        "category": "concept",
        "kanji": "決断力",
        "kana": "けつだんりょく",
        "meaning": "decisiveness"
    },
    {
        "id": "object-372",
        "category": "object",
        "kanji": "ひざ上テーブル",
        "kana": "ひざうえてーぶる",
        "meaning": "lap desk"
    },
    {
        "id": "funny-373",
        "category": "funny",
        "kanji": "じゃぶじゃぶ",
        "kana": "じゃぶじゃぶ",
        "meaning": "sloshing around"
    },
    {
        "id": "concept-373",
        "category": "concept",
        "kanji": "躊躇",
        "kana": "ちゅうちょ",
        "meaning": "hesitation"
    },
    {
        "id": "object-373",
        "category": "object",
        "kanji": "ネックピロー",
        "kana": "ねっくぴろー",
        "meaning": "neck pillow"
    },
    {
        "id": "funny-374",
        "category": "funny",
        "kanji": "ぎょぎょ",
        "kana": "ぎょぎょ",
        "meaning": "yikes"
    },
    {
        "id": "concept-374",
        "category": "concept",
        "kanji": "覚醒感",
        "kana": "かくせいかん",
        "meaning": "sense of awakening"
    },
    {
        "id": "object-374",
        "category": "object",
        "kanji": "アイマスク",
        "kana": "あいますく",
        "meaning": "eye mask"
    },
    {
        "id": "funny-375",
        "category": "funny",
        "kanji": "へにゃり",
        "kana": "へにゃり",
        "meaning": "going floppy"
    },
    {
        "id": "concept-375",
        "category": "concept",
        "kanji": "熱中",
        "kana": "ねっちゅう",
        "meaning": "absorption"
    },
    {
        "id": "object-375",
        "category": "object",
        "kanji": "湯温計",
        "kana": "ゆおんけい",
        "meaning": "bath thermometer"
    },
    {
        "id": "funny-376",
        "category": "funny",
        "kanji": "くいっと",
        "kana": "くいっと",
        "meaning": "with a quick tug"
    },
    {
        "id": "concept-376",
        "category": "concept",
        "kanji": "柔和さ",
        "kana": "にゅうわさ",
        "meaning": "gentleness"
    },
    {
        "id": "object-376",
        "category": "object",
        "kanji": "泡立てネット",
        "kana": "あわだてねっと",
        "meaning": "lather net"
    },
    {
        "id": "funny-377",
        "category": "funny",
        "kanji": "ころっと",
        "kana": "ころっと",
        "meaning": "rolling over"
    },
    {
        "id": "concept-377",
        "category": "concept",
        "kanji": "信憑性",
        "kana": "しんぴょうせい",
        "meaning": "credibility"
    },
    {
        "id": "object-377",
        "category": "object",
        "kanji": "ボディブラシ",
        "kana": "ぼでぃぶらし",
        "meaning": "body brush"
    },
    {
        "id": "funny-378",
        "category": "funny",
        "kanji": "すらすら",
        "kana": "すらすら",
        "meaning": "smoothly and fluently"
    },
    {
        "id": "concept-378",
        "category": "concept",
        "kanji": "熱誠",
        "kana": "ねっせい",
        "meaning": "fervor"
    },
    {
        "id": "object-378",
        "category": "object",
        "kanji": "洗濯ロープ",
        "kana": "せんたくろーぷ",
        "meaning": "laundry line"
    },
    {
        "id": "funny-379",
        "category": "funny",
        "kanji": "ぱちん",
        "kana": "ぱちん",
        "meaning": "snapping shut"
    },
    {
        "id": "concept-379",
        "category": "concept",
        "kanji": "威厳",
        "kana": "いげん",
        "meaning": "dignity"
    },
    {
        "id": "object-379",
        "category": "object",
        "kanji": "折りたたみハンガー",
        "kana": "おりたたみはんがー",
        "meaning": "folding hanger"
    },
    {
        "id": "funny-380",
        "category": "funny",
        "kanji": "もくもく",
        "kana": "もくもく",
        "meaning": "steadily billowing"
    },
    {
        "id": "concept-380",
        "category": "concept",
        "kanji": "融和性",
        "kana": "ゆうわせい",
        "meaning": "cooperativeness"
    },
    {
        "id": "object-380",
        "category": "object",
        "kanji": "シューズラック",
        "kana": "しゅーずらっく",
        "meaning": "shoe rack"
    },
    {
        "id": "funny-381",
        "category": "funny",
        "kanji": "じんじん",
        "kana": "じんじん",
        "meaning": "tinglingly"
    },
    {
        "id": "concept-381",
        "category": "concept",
        "kanji": "篤実",
        "kana": "とくじつ",
        "meaning": "sincerity"
    },
    {
        "id": "object-381",
        "category": "object",
        "kanji": "靴ひも",
        "kana": "くつひも",
        "meaning": "shoelaces"
    },
    {
        "id": "funny-382",
        "category": "funny",
        "kanji": "ぐらり",
        "kana": "ぐらり",
        "meaning": "swaying sharply"
    },
    {
        "id": "concept-382",
        "category": "concept",
        "kanji": "潔白さ",
        "kana": "けっぱくさ",
        "meaning": "purity and honesty"
    },
    {
        "id": "object-382",
        "category": "object",
        "kanji": "中敷き",
        "kana": "なかじき",
        "meaning": "insoles"
    },
    {
        "id": "funny-383",
        "category": "funny",
        "kanji": "かりっと",
        "kana": "かりっと",
        "meaning": "crisply"
    },
    {
        "id": "concept-383",
        "category": "concept",
        "kanji": "向上意欲",
        "kana": "こうじょういよく",
        "meaning": "motivation to improve"
    },
    {
        "id": "object-383",
        "category": "object",
        "kanji": "衣類ブラシ",
        "kana": "いるいぶらし",
        "meaning": "clothes brush"
    },
    {
        "id": "funny-384",
        "category": "funny",
        "kanji": "ぺろっと",
        "kana": "ぺろっと",
        "meaning": "easily finishing"
    },
    {
        "id": "concept-384",
        "category": "concept",
        "kanji": "実り",
        "kana": "みのり",
        "meaning": "fruitfulness"
    },
    {
        "id": "object-384",
        "category": "object",
        "kanji": "防水スプレー",
        "kana": "ぼうすいすぷれー",
        "meaning": "waterproof spray"
    },
    {
        "id": "funny-385",
        "category": "funny",
        "kanji": "ぬめぬめ",
        "kana": "ぬめぬめ",
        "meaning": "slimy slick"
    },
    {
        "id": "concept-385",
        "category": "concept",
        "kanji": "雄志",
        "kana": "ゆうし",
        "meaning": "brave ambition"
    },
    {
        "id": "object-385",
        "category": "object",
        "kanji": "玄関ブラシ",
        "kana": "げんかんぶらし",
        "meaning": "entry brush"
    },
    {
        "id": "funny-386",
        "category": "funny",
        "kanji": "こてんぱん",
        "kana": "こてんぱん",
        "meaning": "completely beaten"
    },
    {
        "id": "concept-386",
        "category": "concept",
        "kanji": "深慮",
        "kana": "しんりょ",
        "meaning": "careful thought"
    },
    {
        "id": "object-386",
        "category": "object",
        "kanji": "ほうきちりとりセット",
        "kana": "ほうきちりとりせっと",
        "meaning": "broom and dustpan set"
    },
    {
        "id": "funny-387",
        "category": "funny",
        "kanji": "さっぱり",
        "kana": "さっぱり",
        "meaning": "refreshingly clean"
    },
    {
        "id": "concept-387",
        "category": "concept",
        "kanji": "清廉さ",
        "kana": "せいれんさ",
        "meaning": "purity and honesty"
    },
    {
        "id": "object-387",
        "category": "object",
        "kanji": "フロアワイパー",
        "kana": "ふろあわいぱー",
        "meaning": "floor wiper"
    },
    {
        "id": "funny-388",
        "category": "funny",
        "kanji": "わさっと",
        "kana": "わさっと",
        "meaning": "in a bunch"
    },
    {
        "id": "concept-388",
        "category": "concept",
        "kanji": "英気",
        "kana": "えいき",
        "meaning": "vigor"
    },
    {
        "id": "object-388",
        "category": "object",
        "kanji": "替えモップ",
        "kana": "かえもっぷ",
        "meaning": "replacement mop pad"
    },
    {
        "id": "funny-389",
        "category": "funny",
        "kanji": "ぬぼっと",
        "kana": "ぬぼっと",
        "meaning": "blankly standing"
    },
    {
        "id": "concept-389",
        "category": "concept",
        "kanji": "情の深さ",
        "kana": "じょうのふかさ",
        "meaning": "depth of feeling"
    },
    {
        "id": "object-389",
        "category": "object",
        "kanji": "窓用ワイパー",
        "kana": "まどようわいぱー",
        "meaning": "window squeegee"
    },
    {
        "id": "funny-390",
        "category": "funny",
        "kanji": "ちゅるん",
        "kana": "ちゅるん",
        "meaning": "slipping down smoothly"
    },
    {
        "id": "concept-390",
        "category": "concept",
        "kanji": "見通し",
        "kana": "みとおし",
        "meaning": "foresight"
    },
    {
        "id": "object-390",
        "category": "object",
        "kanji": "スプレーモップ",
        "kana": "すぷれーもっぷ",
        "meaning": "spray mop"
    },
    {
        "id": "funny-391",
        "category": "funny",
        "kanji": "ぱっぱと",
        "kana": "ぱっぱと",
        "meaning": "quickly and briskly"
    },
    {
        "id": "concept-391",
        "category": "concept",
        "kanji": "求心力",
        "kana": "きゅうしんりょく",
        "meaning": "cohesion"
    },
    {
        "id": "object-391",
        "category": "object",
        "kanji": "コースター",
        "kana": "こーすたー",
        "meaning": "coaster"
    },
    {
        "id": "funny-392",
        "category": "funny",
        "kanji": "どすん",
        "kana": "どすん",
        "meaning": "heavy thump"
    },
    {
        "id": "concept-392",
        "category": "concept",
        "kanji": "粘り強さ",
        "kana": "ねばりづよさ",
        "meaning": "perseverance"
    },
    {
        "id": "object-392",
        "category": "object",
        "kanji": "箸箱",
        "kana": "はしばこ",
        "meaning": "chopstick case"
    },
    {
        "id": "funny-393",
        "category": "funny",
        "kanji": "しんなり",
        "kana": "しんなり",
        "meaning": "softened and wilted"
    },
    {
        "id": "concept-393",
        "category": "concept",
        "kanji": "即応力",
        "kana": "そくおうりょく",
        "meaning": "responsiveness"
    },
    {
        "id": "object-393",
        "category": "object",
        "kanji": "茶たく",
        "kana": "ちゃたく",
        "meaning": "saucer"
    },
    {
        "id": "funny-394",
        "category": "funny",
        "kanji": "ぺろん",
        "kana": "ぺろん",
        "meaning": "flopping over"
    },
    {
        "id": "concept-394",
        "category": "concept",
        "kanji": "受容力",
        "kana": "じゅようりょく",
        "meaning": "receptiveness"
    },
    {
        "id": "object-394",
        "category": "object",
        "kanji": "醤油差し",
        "kana": "しょうゆさし",
        "meaning": "soy sauce dispenser"
    },
    {
        "id": "funny-395",
        "category": "funny",
        "kanji": "こてっ",
        "kana": "こてっ",
        "meaning": "little topple"
    },
    {
        "id": "concept-395",
        "category": "concept",
        "kanji": "達成感",
        "kana": "たっせいかん",
        "meaning": "sense of achievement"
    },
    {
        "id": "object-395",
        "category": "object",
        "kanji": "米とぎボウル",
        "kana": "こめとぎぼうる",
        "meaning": "rice washing bowl"
    },
    {
        "id": "funny-396",
        "category": "funny",
        "kanji": "ずばっ",
        "kana": "ずばっ",
        "meaning": "cleanly slicing through"
    },
    {
        "id": "concept-396",
        "category": "concept",
        "kanji": "剛健さ",
        "kana": "ごうけんさ",
        "meaning": "robustness"
    },
    {
        "id": "object-396",
        "category": "object",
        "kanji": "バターケース",
        "kana": "ばたーけーす",
        "meaning": "butter dish"
    },
    {
        "id": "funny-397",
        "category": "funny",
        "kanji": "ほうっと",
        "kana": "ほうっと",
        "meaning": "brief sigh of relief"
    },
    {
        "id": "concept-397",
        "category": "concept",
        "kanji": "静謐",
        "kana": "せいひつ",
        "meaning": "peaceful stillness"
    },
    {
        "id": "object-397",
        "category": "object",
        "kanji": "まな板立て",
        "kana": "まないたたて",
        "meaning": "cutting board stand"
    },
    {
        "id": "funny-398",
        "category": "funny",
        "kanji": "きゅるきゅる",
        "kana": "きゅるきゅる",
        "meaning": "twisting around"
    },
    {
        "id": "concept-398",
        "category": "concept",
        "kanji": "志向性",
        "kana": "しこうせい",
        "meaning": "orientation"
    },
    {
        "id": "object-398",
        "category": "object",
        "kanji": "お玉立て",
        "kana": "おたまたて",
        "meaning": "ladle stand"
    },
    {
        "id": "funny-399",
        "category": "funny",
        "kanji": "ふにゃっ",
        "kana": "ふにゃっ",
        "meaning": "going soft"
    },
    {
        "id": "concept-399",
        "category": "concept",
        "kanji": "温容",
        "kana": "おんよう",
        "meaning": "gentle kindness"
    },
    {
        "id": "object-399",
        "category": "object",
        "kanji": "砂糖入れ",
        "kana": "さとういれ",
        "meaning": "sugar pot"
    },
    {
        "id": "funny-400",
        "category": "funny",
        "kanji": "ぽてん",
        "kana": "ぽてん",
        "meaning": "plopping down"
    },
    {
        "id": "concept-400",
        "category": "concept",
        "kanji": "幸福感",
        "kana": "こうふくかん",
        "meaning": "sense of happiness"
    },
    {
        "id": "object-400",
        "category": "object",
        "kanji": "調味料ラック",
        "kana": "ちょうみりょうらっく",
        "meaning": "spice rack"
    },
    {
        "id": "funny-401",
        "category": "funny",
        "kanji": "もぞもぞ",
        "kana": "もぞもぞ",
        "meaning": "squirming around"
    },
    {
        "id": "concept-401",
        "category": "concept",
        "kanji": "余裕",
        "kana": "よゆう",
        "meaning": "composure"
    },
    {
        "id": "object-401",
        "category": "object",
        "kanji": "じょうご",
        "kana": "じょうご",
        "meaning": "funnel"
    },
    {
        "id": "funny-402",
        "category": "funny",
        "kanji": "ぴしり",
        "kana": "ぴしり",
        "meaning": "with a crisp snap"
    },
    {
        "id": "concept-402",
        "category": "concept",
        "kanji": "連帯感",
        "kana": "れんたいかん",
        "meaning": "sense of solidarity"
    },
    {
        "id": "object-402",
        "category": "object",
        "kanji": "計量カップ",
        "kana": "けいりょうかっぷ",
        "meaning": "measuring cup"
    },
    {
        "id": "funny-403",
        "category": "funny",
        "kanji": "ぐでん",
        "kana": "ぐでん",
        "meaning": "completely limp"
    },
    {
        "id": "concept-403",
        "category": "concept",
        "kanji": "安堵感",
        "kana": "あんどかん",
        "meaning": "feeling of relief"
    },
    {
        "id": "object-403",
        "category": "object",
        "kanji": "泡立て器",
        "kana": "あわだてき",
        "meaning": "whisk"
    },
    {
        "id": "funny-404",
        "category": "funny",
        "kanji": "くるり",
        "kana": "くるり",
        "meaning": "spinning around"
    },
    {
        "id": "concept-404",
        "category": "concept",
        "kanji": "洞察力",
        "kana": "どうさつりょく",
        "meaning": "insight"
    },
    {
        "id": "object-404",
        "category": "object",
        "kanji": "菜ばし",
        "kana": "さいばし",
        "meaning": "cooking chopsticks"
    },
    {
        "id": "funny-405",
        "category": "funny",
        "kanji": "へなへな",
        "kana": "へなへな",
        "meaning": "going weak and limp"
    },
    {
        "id": "concept-405",
        "category": "concept",
        "kanji": "柔軟性",
        "kana": "じゅうなんせい",
        "meaning": "flexibility"
    },
    {
        "id": "object-405",
        "category": "object",
        "kanji": "皮むき器",
        "kana": "かわむきき",
        "meaning": "peeler"
    },
    {
        "id": "funny-406",
        "category": "funny",
        "kanji": "ささっと",
        "kana": "ささっと",
        "meaning": "quickly and neatly"
    },
    {
        "id": "concept-406",
        "category": "concept",
        "kanji": "向上心",
        "kana": "こうじょうしん",
        "meaning": "drive to improve"
    },
    {
        "id": "object-406",
        "category": "object",
        "kanji": "保存容器",
        "kana": "ほぞんようき",
        "meaning": "storage container"
    },
    {
        "id": "funny-407",
        "category": "funny",
        "kanji": "ぬるっ",
        "kana": "ぬるっ",
        "meaning": "slippery glide"
    },
    {
        "id": "concept-407",
        "category": "concept",
        "kanji": "包容力",
        "kana": "ほうようりょく",
        "meaning": "generosity of spirit"
    },
    {
        "id": "object-407",
        "category": "object",
        "kanji": "密閉びん",
        "kana": "みっぺいびん",
        "meaning": "airtight jar"
    },
    {
        "id": "funny-408",
        "category": "funny",
        "kanji": "ぱらぱら",
        "kana": "ぱらぱら",
        "meaning": "scattering lightly"
    },
    {
        "id": "concept-408",
        "category": "concept",
        "kanji": "公平感",
        "kana": "こうへいかん",
        "meaning": "sense of fairness"
    },
    {
        "id": "object-408",
        "category": "object",
        "kanji": "缶切り",
        "kana": "かんきり",
        "meaning": "can opener"
    },
    {
        "id": "funny-409",
        "category": "funny",
        "kanji": "じろり",
        "kana": "じろり",
        "meaning": "sharp glare"
    },
    {
        "id": "concept-409",
        "category": "concept",
        "kanji": "充実感",
        "kana": "じゅうじつかん",
        "meaning": "fulfillment"
    },
    {
        "id": "object-409",
        "category": "object",
        "kanji": "栓抜き",
        "kana": "せんぬき",
        "meaning": "bottle opener"
    },
    {
        "id": "funny-410",
        "category": "funny",
        "kanji": "ほくほく",
        "kana": "ほくほく",
        "meaning": "warm and fluffy"
    },
    {
        "id": "concept-410",
        "category": "concept",
        "kanji": "気概",
        "kana": "きがい",
        "meaning": "fighting spirit"
    },
    {
        "id": "object-410",
        "category": "object",
        "kanji": "鍋敷き",
        "kana": "なべしき",
        "meaning": "trivet"
    },
    {
        "id": "funny-411",
        "category": "funny",
        "kanji": "ごろり",
        "kana": "ごろり",
        "meaning": "rolling over"
    },
    {
        "id": "concept-411",
        "category": "concept",
        "kanji": "誠実さ",
        "kana": "せいじつさ",
        "meaning": "sincerity"
    },
    {
        "id": "object-411",
        "category": "object",
        "kanji": "ミトン",
        "kana": "みとん",
        "meaning": "oven mitt"
    },
    {
        "id": "funny-412",
        "category": "funny",
        "kanji": "しゃきん",
        "kana": "しゃきん",
        "meaning": "snapping upright"
    },
    {
        "id": "concept-412",
        "category": "concept",
        "kanji": "適応力",
        "kana": "てきおうりょく",
        "meaning": "adaptability"
    },
    {
        "id": "object-412",
        "category": "object",
        "kanji": "キッチンタイマー",
        "kana": "きっちんたいまー",
        "meaning": "kitchen timer"
    },
    {
        "id": "funny-413",
        "category": "funny",
        "kanji": "びしょっ",
        "kana": "びしょっ",
        "meaning": "sudden splash"
    },
    {
        "id": "concept-413",
        "category": "concept",
        "kanji": "高揚感",
        "kana": "こうようかん",
        "meaning": "exhilaration"
    },
    {
        "id": "object-413",
        "category": "object",
        "kanji": "水切りかご",
        "kana": "みずきりかご",
        "meaning": "dish rack"
    },
    {
        "id": "funny-414",
        "category": "funny",
        "kanji": "ふわり",
        "kana": "ふわり",
        "meaning": "lightly floating"
    },
    {
        "id": "concept-414",
        "category": "concept",
        "kanji": "親近感",
        "kana": "しんきんかん",
        "meaning": "sense of familiarity"
    },
    {
        "id": "object-414",
        "category": "object",
        "kanji": "洗濯ばさみ",
        "kana": "せんたくばさみ",
        "meaning": "clothespin"
    },
    {
        "id": "funny-415",
        "category": "funny",
        "kanji": "ずるずる",
        "kana": "ずるずる",
        "meaning": "dragging on"
    },
    {
        "id": "concept-415",
        "category": "concept",
        "kanji": "一貫性",
        "kana": "いっかんせい",
        "meaning": "consistency"
    },
    {
        "id": "object-415",
        "category": "object",
        "kanji": "物干しざお",
        "kana": "ものほしざお",
        "meaning": "clothesline pole"
    },
    {
        "id": "funny-416",
        "category": "funny",
        "kanji": "ちょこん",
        "kana": "ちょこん",
        "meaning": "perched neatly"
    },
    {
        "id": "concept-416",
        "category": "concept",
        "kanji": "余白",
        "kana": "よはく",
        "meaning": "breathing room"
    },
    {
        "id": "object-416",
        "category": "object",
        "kanji": "ハンガーラック",
        "kana": "はんがーらっく",
        "meaning": "garment rack"
    },
    {
        "id": "funny-417",
        "category": "funny",
        "kanji": "ばたばた",
        "kana": "ばたばた",
        "meaning": "flustered rush"
    },
    {
        "id": "concept-417",
        "category": "concept",
        "kanji": "鋭敏さ",
        "kana": "えいびんさ",
        "meaning": "acuity"
    },
    {
        "id": "object-417",
        "category": "object",
        "kanji": "デッキブラシ",
        "kana": "でっきぶらし",
        "meaning": "scrub brush"
    },
    {
        "id": "funny-418",
        "category": "funny",
        "kanji": "ぽやん",
        "kana": "ぽやん",
        "meaning": "vague daze"
    },
    {
        "id": "concept-418",
        "category": "concept",
        "kanji": "希求",
        "kana": "ききゅう",
        "meaning": "aspiration"
    },
    {
        "id": "object-418",
        "category": "object",
        "kanji": "ちりとり",
        "kana": "ちりとり",
        "meaning": "dustpan"
    },
    {
        "id": "funny-419",
        "category": "funny",
        "kanji": "じたばた",
        "kana": "じたばた",
        "meaning": "flailing about"
    },
    {
        "id": "concept-419",
        "category": "concept",
        "kanji": "分別",
        "kana": "ふんべつ",
        "meaning": "good judgment"
    },
    {
        "id": "object-419",
        "category": "object",
        "kanji": "雑巾",
        "kana": "ぞうきん",
        "meaning": "cleaning rag"
    },
    {
        "id": "funny-420",
        "category": "funny",
        "kanji": "にやり",
        "kana": "にやり",
        "meaning": "sly grin"
    },
    {
        "id": "concept-420",
        "category": "concept",
        "kanji": "自負",
        "kana": "じふ",
        "meaning": "pride"
    },
    {
        "id": "object-420",
        "category": "object",
        "kanji": "園芸スコップ",
        "kana": "えんげいすこっぷ",
        "meaning": "garden trowel"
    },
    {
        "id": "funny-421",
        "category": "funny",
        "kanji": "どろん",
        "kana": "どろん",
        "meaning": "slipping away"
    },
    {
        "id": "concept-421",
        "category": "concept",
        "kanji": "信頼感",
        "kana": "しんらいかん",
        "meaning": "sense of trust"
    },
    {
        "id": "object-421",
        "category": "object",
        "kanji": "霧吹き",
        "kana": "きりふき",
        "meaning": "spray bottle"
    },
    {
        "id": "funny-422",
        "category": "funny",
        "kanji": "くたっ",
        "kana": "くたっ",
        "meaning": "collapsing limply"
    },
    {
        "id": "concept-422",
        "category": "concept",
        "kanji": "躍動感",
        "kana": "やくどうかん",
        "meaning": "sense of dynamism"
    },
    {
        "id": "object-422",
        "category": "object",
        "kanji": "延長コード",
        "kana": "えんちょうこーど",
        "meaning": "extension cord"
    },
    {
        "id": "funny-423",
        "category": "funny",
        "kanji": "ぽかん",
        "kana": "ぽかん",
        "meaning": "blankly gaping"
    },
    {
        "id": "concept-423",
        "category": "concept",
        "kanji": "安定感",
        "kana": "あんていかん",
        "meaning": "sense of stability"
    },
    {
        "id": "object-423",
        "category": "object",
        "kanji": "電源タップ",
        "kana": "でんげんたっぷ",
        "meaning": "power strip"
    },
    {
        "id": "funny-424",
        "category": "funny",
        "kanji": "ひゅいっ",
        "kana": "ひゅいっ",
        "meaning": "quick swoop"
    },
    {
        "id": "concept-424",
        "category": "concept",
        "kanji": "俊敏さ",
        "kana": "しゅんびんさ",
        "meaning": "agility"
    },
    {
        "id": "object-424",
        "category": "object",
        "kanji": "懐中電灯",
        "kana": "かいちゅうでんとう",
        "meaning": "flashlight"
    },
    {
        "id": "funny-425",
        "category": "funny",
        "kanji": "みしっ",
        "kana": "みしっ",
        "meaning": "creaking under strain"
    },
    {
        "id": "concept-425",
        "category": "concept",
        "kanji": "温和さ",
        "kana": "おんわさ",
        "meaning": "gentleness"
    },
    {
        "id": "object-425",
        "category": "object",
        "kanji": "電池ケース",
        "kana": "でんちけーす",
        "meaning": "battery case"
    },
    {
        "id": "funny-426",
        "category": "funny",
        "kanji": "ふるふる",
        "kana": "ふるふる",
        "meaning": "gently trembling"
    },
    {
        "id": "concept-426",
        "category": "concept",
        "kanji": "決断力",
        "kana": "けつだんりょく",
        "meaning": "decisiveness"
    },
    {
        "id": "object-426",
        "category": "object",
        "kanji": "裁ちばさみ",
        "kana": "たちばさみ",
        "meaning": "fabric scissors"
    },
    {
        "id": "funny-427",
        "category": "funny",
        "kanji": "かたん",
        "kana": "かたん",
        "meaning": "clacking down"
    },
    {
        "id": "concept-427",
        "category": "concept",
        "kanji": "潜在力",
        "kana": "せんざいりょく",
        "meaning": "latent potential"
    },
    {
        "id": "object-427",
        "category": "object",
        "kanji": "糸切りばさみ",
        "kana": "いときりばさみ",
        "meaning": "thread snips"
    },
    {
        "id": "funny-428",
        "category": "funny",
        "kanji": "とことこ",
        "kana": "とことこ",
        "meaning": "toddling along"
    },
    {
        "id": "concept-428",
        "category": "concept",
        "kanji": "余情",
        "kana": "よじょう",
        "meaning": "lingering feeling"
    },
    {
        "id": "object-428",
        "category": "object",
        "kanji": "針山",
        "kana": "はりやま",
        "meaning": "pin cushion"
    },
    {
        "id": "funny-429",
        "category": "funny",
        "kanji": "しゅたっ",
        "kana": "しゅたっ",
        "meaning": "landing neatly"
    },
    {
        "id": "concept-429",
        "category": "concept",
        "kanji": "敬意",
        "kana": "けいい",
        "meaning": "respect"
    },
    {
        "id": "object-429",
        "category": "object",
        "kanji": "メジャー",
        "kana": "めじゃー",
        "meaning": "measuring tape"
    },
    {
        "id": "funny-430",
        "category": "funny",
        "kanji": "ばしゃっ",
        "kana": "ばしゃっ",
        "meaning": "big splash"
    },
    {
        "id": "concept-430",
        "category": "concept",
        "kanji": "自制心",
        "kana": "じせいしん",
        "meaning": "self-control"
    },
    {
        "id": "object-430",
        "category": "object",
        "kanji": "六角レンチ",
        "kana": "ろっかくれんち",
        "meaning": "hex key"
    },
    {
        "id": "funny-431",
        "category": "funny",
        "kanji": "へにゃっ",
        "kana": "へにゃっ",
        "meaning": "going slack"
    },
    {
        "id": "concept-431",
        "category": "concept",
        "kanji": "自在さ",
        "kana": "じざいさ",
        "meaning": "freedom and ease"
    },
    {
        "id": "object-431",
        "category": "object",
        "kanji": "モンキーレンチ",
        "kana": "もんきーれんち",
        "meaning": "adjustable wrench"
    },
    {
        "id": "funny-432",
        "category": "funny",
        "kanji": "きりり",
        "kana": "きりり",
        "meaning": "crisply composed"
    },
    {
        "id": "concept-432",
        "category": "concept",
        "kanji": "清廉さ",
        "kana": "せいれんさ",
        "meaning": "upright purity"
    },
    {
        "id": "object-432",
        "category": "object",
        "kanji": "ペンチ",
        "kana": "ぺんち",
        "meaning": "pliers"
    },
    {
        "id": "funny-433",
        "category": "funny",
        "kanji": "ぷるぷる",
        "kana": "ぷるぷる",
        "meaning": "quivering"
    },
    {
        "id": "concept-433",
        "category": "concept",
        "kanji": "熟達",
        "kana": "じゅくたつ",
        "meaning": "mastery"
    },
    {
        "id": "object-433",
        "category": "object",
        "kanji": "ゴム手袋",
        "kana": "ごむてぶくろ",
        "meaning": "rubber gloves"
    },
    {
        "id": "funny-434",
        "category": "funny",
        "kanji": "どたどた",
        "kana": "どたどた",
        "meaning": "stomping around"
    },
    {
        "id": "concept-434",
        "category": "concept",
        "kanji": "懐の深さ",
        "kana": "ふところのふかさ",
        "meaning": "magnanimity"
    },
    {
        "id": "object-434",
        "category": "object",
        "kanji": "すり鉢",
        "kana": "すりばち",
        "meaning": "mortar bowl"
    },
    {
        "id": "funny-435",
        "category": "funny",
        "kanji": "くすっ",
        "kana": "くすっ",
        "meaning": "little chuckle"
    },
    {
        "id": "concept-435",
        "category": "concept",
        "kanji": "無邪気さ",
        "kana": "むじゃきさ",
        "meaning": "innocence"
    },
    {
        "id": "object-435",
        "category": "object",
        "kanji": "すりこぎ",
        "kana": "すりこぎ",
        "meaning": "pestle"
    },
    {
        "id": "funny-436",
        "category": "funny",
        "kanji": "ひらり",
        "kana": "ひらり",
        "meaning": "lightly fluttering"
    },
    {
        "id": "concept-436",
        "category": "concept",
        "kanji": "均衡",
        "kana": "きんこう",
        "meaning": "balance"
    },
    {
        "id": "object-436",
        "category": "object",
        "kanji": "おろし金",
        "kana": "おろしがね",
        "meaning": "grater"
    },
    {
        "id": "funny-437",
        "category": "funny",
        "kanji": "すとん",
        "kana": "すとん",
        "meaning": "dropping straight down"
    },
    {
        "id": "concept-437",
        "category": "concept",
        "kanji": "活気",
        "kana": "かっき",
        "meaning": "liveliness"
    },
    {
        "id": "object-437",
        "category": "object",
        "kanji": "スパチュラ",
        "kana": "すぱちゅら",
        "meaning": "spatula"
    },
    {
        "id": "funny-438",
        "category": "funny",
        "kanji": "へろへろ",
        "kana": "へろへろ",
        "meaning": "utterly exhausted"
    },
    {
        "id": "concept-438",
        "category": "concept",
        "kanji": "精妙さ",
        "kana": "せいみょうさ",
        "meaning": "subtle refinement"
    },
    {
        "id": "object-438",
        "category": "object",
        "kanji": "キッチンスケール",
        "kana": "きっちんすけーる",
        "meaning": "kitchen scale"
    },
    {
        "id": "funny-439",
        "category": "funny",
        "kanji": "しれっ",
        "kana": "しれっ",
        "meaning": "acting innocent"
    },
    {
        "id": "concept-439",
        "category": "concept",
        "kanji": "丁寧さ",
        "kana": "ていねいさ",
        "meaning": "carefulness"
    },
    {
        "id": "object-439",
        "category": "object",
        "kanji": "三角コーナー",
        "kana": "さんかくこーなー",
        "meaning": "sink strainer"
    },
    {
        "id": "funny-440",
        "category": "funny",
        "kanji": "しゃなり",
        "kana": "しゃなり",
        "meaning": "mincing elegantly"
    },
    {
        "id": "concept-440",
        "category": "concept",
        "kanji": "率直さ",
        "kana": "そっちょくさ",
        "meaning": "frankness"
    },
    {
        "id": "object-440",
        "category": "object",
        "kanji": "排水口ネット",
        "kana": "はいすいこうねっと",
        "meaning": "drain net"
    },
    {
        "id": "funny-441",
        "category": "funny",
        "kanji": "もたもた",
        "kana": "もたもた",
        "meaning": "moving sluggishly"
    },
    {
        "id": "concept-441",
        "category": "concept",
        "kanji": "先見性",
        "kana": "せんけんせい",
        "meaning": "foresight"
    },
    {
        "id": "object-441",
        "category": "object",
        "kanji": "ラップホルダー",
        "kana": "らっぷほるだー",
        "meaning": "plastic wrap holder"
    },
    {
        "id": "funny-442",
        "category": "funny",
        "kanji": "ぴたっ",
        "kana": "ぴたっ",
        "meaning": "stopping exactly"
    },
    {
        "id": "concept-442",
        "category": "concept",
        "kanji": "安寧",
        "kana": "あんねい",
        "meaning": "tranquility"
    },
    {
        "id": "object-442",
        "category": "object",
        "kanji": "ティッシュケース",
        "kana": "てぃっしゅけーす",
        "meaning": "tissue box cover"
    },
    {
        "id": "funny-443",
        "category": "funny",
        "kanji": "ふにょん",
        "kana": "ふにょん",
        "meaning": "squishing softly"
    },
    {
        "id": "concept-443",
        "category": "concept",
        "kanji": "瑞々しさ",
        "kana": "みずみずしさ",
        "meaning": "freshness"
    },
    {
        "id": "object-443",
        "category": "object",
        "kanji": "くずかご",
        "kana": "くずかご",
        "meaning": "wastebasket"
    },
    {
        "id": "funny-444",
        "category": "funny",
        "kanji": "ざわっ",
        "kana": "ざわっ",
        "meaning": "sudden stir"
    },
    {
        "id": "concept-444",
        "category": "concept",
        "kanji": "胆力",
        "kana": "たんりょく",
        "meaning": "inner nerve"
    },
    {
        "id": "object-444",
        "category": "object",
        "kanji": "玄関マット",
        "kana": "げんかんまっと",
        "meaning": "doormat"
    },
    {
        "id": "funny-445",
        "category": "funny",
        "kanji": "のそのそ",
        "kana": "のそのそ",
        "meaning": "lumbering along"
    },
    {
        "id": "concept-445",
        "category": "concept",
        "kanji": "真摯さ",
        "kana": "しんしさ",
        "meaning": "earnestness"
    },
    {
        "id": "object-445",
        "category": "object",
        "kanji": "靴べら",
        "kana": "くつべら",
        "meaning": "shoehorn"
    },
    {
        "id": "funny-446",
        "category": "funny",
        "kanji": "ころん",
        "kana": "ころん",
        "meaning": "tumbling lightly"
    },
    {
        "id": "concept-446",
        "category": "concept",
        "kanji": "潔さ",
        "kana": "いさぎよさ",
        "meaning": "graceful resolve"
    },
    {
        "id": "object-446",
        "category": "object",
        "kanji": "傘立て",
        "kana": "かさたて",
        "meaning": "umbrella stand"
    },
    {
        "id": "funny-447",
        "category": "funny",
        "kanji": "どやっ",
        "kana": "どやっ",
        "meaning": "smug little grin"
    },
    {
        "id": "concept-447",
        "category": "concept",
        "kanji": "遊び心",
        "kana": "あそびごころ",
        "meaning": "playful spirit"
    },
    {
        "id": "object-447",
        "category": "object",
        "kanji": "印鑑ケース",
        "kana": "いんかんけーす",
        "meaning": "seal case"
    },
    {
        "id": "funny-448",
        "category": "funny",
        "kanji": "しゅわっ",
        "kana": "しゅわっ",
        "meaning": "fizzing up"
    },
    {
        "id": "concept-448",
        "category": "concept",
        "kanji": "自尊心",
        "kana": "じそんしん",
        "meaning": "self-respect"
    },
    {
        "id": "object-448",
        "category": "object",
        "kanji": "書見台",
        "kana": "しょけんだい",
        "meaning": "book stand"
    },
    {
        "id": "funny-449",
        "category": "funny",
        "kanji": "ぺたん",
        "kana": "ぺたん",
        "meaning": "flattening down"
    },
    {
        "id": "concept-449",
        "category": "concept",
        "kanji": "求道心",
        "kana": "きゅうどうしん",
        "meaning": "devotion to a path"
    },
    {
        "id": "object-449",
        "category": "object",
        "kanji": "下敷き",
        "kana": "したじき",
        "meaning": "writing mat"
    },
    {
        "id": "funny-450",
        "category": "funny",
        "kanji": "るんるん",
        "kana": "るんるん",
        "meaning": "in high spirits"
    },
    {
        "id": "concept-450",
        "category": "concept",
        "kanji": "風格",
        "kana": "ふうかく",
        "meaning": "dignity"
    },
    {
        "id": "object-450",
        "category": "object",
        "kanji": "卓上時計",
        "kana": "たくじょうどけい",
        "meaning": "desk clock"
    },
    {
        "id": "funny-451",
        "category": "funny",
        "kanji": "あげぽよ",
        "kana": "あげぽよ",
        "meaning": "super hyped"
    },
    {
        "id": "concept-451",
        "category": "concept",
        "kanji": "盛れる",
        "kana": "もれる",
        "meaning": "looking great in photos"
    },
    {
        "id": "object-451",
        "category": "object",
        "kanji": "つけま",
        "kana": "つけま",
        "meaning": "false eyelashes"
    },
    {
        "id": "funny-452",
        "category": "funny",
        "kanji": "さげぽよ",
        "kana": "さげぽよ",
        "meaning": "feeling down"
    },
    {
        "id": "concept-452",
        "category": "concept",
        "kanji": "ギャルマインド",
        "kana": "ぎゃるまいんど",
        "meaning": "confident gyaru mindset"
    },
    {
        "id": "object-452",
        "category": "object",
        "kanji": "カラコン",
        "kana": "からこん",
        "meaning": "colored contacts"
    },
    {
        "id": "funny-453",
        "category": "funny",
        "kanji": "それな",
        "kana": "それな",
        "meaning": "exactly"
    },
    {
        "id": "concept-453",
        "category": "concept",
        "kanji": "映え",
        "kana": "ばえ",
        "meaning": "photogenic flair"
    },
    {
        "id": "object-453",
        "category": "object",
        "kanji": "ネイルチップ",
        "kana": "ねいるちっぷ",
        "meaning": "press-on nails"
    },
    {
        "id": "funny-454",
        "category": "funny",
        "kanji": "ありよりのあり",
        "kana": "ありよりのあり",
        "meaning": "definite yes"
    },
    {
        "id": "concept-454",
        "category": "concept",
        "kanji": "ノリ",
        "kana": "のり",
        "meaning": "vibe"
    },
    {
        "id": "object-454",
        "category": "object",
        "kanji": "スクバ",
        "kana": "すくば",
        "meaning": "school bag"
    },
    {
        "id": "funny-455",
        "category": "funny",
        "kanji": "ぴえん",
        "kana": "ぴえん",
        "meaning": "tearful upset face"
    },
    {
        "id": "concept-455",
        "category": "concept",
        "kanji": "垢抜け",
        "kana": "あかぬけ",
        "meaning": "polished glow-up"
    },
    {
        "id": "object-455",
        "category": "object",
        "kanji": "ルーズソックス",
        "kana": "るーずそっくす",
        "meaning": "loose socks"
    },
    {
        "id": "funny-456",
        "category": "funny",
        "kanji": "ワンチャン",
        "kana": "わんちゃん",
        "meaning": "maybe, possibly"
    },
    {
        "id": "concept-456",
        "category": "concept",
        "kanji": "イケてる",
        "kana": "いけてる",
        "meaning": "stylish and cool"
    },
    {
        "id": "object-456",
        "category": "object",
        "kanji": "前髪カーラー",
        "kana": "まえがみかーらー",
        "meaning": "bangs roller"
    },
    {
        "id": "funny-457",
        "category": "funny",
        "kanji": "ガチ",
        "kana": "がち",
        "meaning": "for real"
    },
    {
        "id": "concept-457",
        "category": "concept",
        "kanji": "エモい",
        "kana": "えもい",
        "meaning": "emotionally evocative"
    },
    {
        "id": "object-457",
        "category": "object",
        "kanji": "プリ帳",
        "kana": "ぷりちょう",
        "meaning": "purikura album"
    },
    {
        "id": "funny-458",
        "category": "funny",
        "kanji": "秒で",
        "kana": "びょうで",
        "meaning": "instantly"
    },
    {
        "id": "concept-458",
        "category": "concept",
        "kanji": "映え感",
        "kana": "ばえかん",
        "meaning": "camera-ready feel"
    },
    {
        "id": "object-458",
        "category": "object",
        "kanji": "デコ電",
        "kana": "でこでん",
        "meaning": "decorated cellphone"
    },
    {
        "id": "funny-459",
        "category": "funny",
        "kanji": "エグい",
        "kana": "えぐい",
        "meaning": "intense in a wild way"
    },
    {
        "id": "concept-459",
        "category": "concept",
        "kanji": "陽キャ",
        "kana": "ようきゃ",
        "meaning": "outgoing social type"
    },
    {
        "id": "object-459",
        "category": "object",
        "kanji": "アイプチ",
        "kana": "あいぷち",
        "meaning": "eyelid glue"
    },
    {
        "id": "funny-460",
        "category": "funny",
        "kanji": "ちょりーす",
        "kana": "ちょりーす",
        "meaning": "super casual hey"
    },
    {
        "id": "concept-460",
        "category": "concept",
        "kanji": "キラキラ感",
        "kana": "きらきらかん",
        "meaning": "sparkly vibe"
    },
    {
        "id": "object-460",
        "category": "object",
        "kanji": "ヘアアイロン",
        "kana": "へああいろん",
        "meaning": "hair iron"
    }
];
