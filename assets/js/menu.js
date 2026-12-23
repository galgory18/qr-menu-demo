/* Salt & Wave Roastery — menu data. All texts exist in ko / en / ja / zh. */
window.LANGS = ["ko", "en", "ja", "zh"];
window.LANG_LABELS = { ko: "한국어", en: "EN", ja: "日本語", zh: "中文" };

window.CATEGORIES = [
  { id: "coffee", nameKey: "cat_coffee", subKey: "cat_coffee_sub" },
  { id: "noncoffee", nameKey: "cat_noncoffee", subKey: "cat_noncoffee_sub" },
  { id: "dessert", nameKey: "cat_dessert", subKey: "cat_dessert_sub" },
  { id: "goods", nameKey: "cat_goods", subKey: "cat_goods_sub" }
];

window.ALLERGENS = ["milk", "gluten", "nuts", "egg", "soy", "sesame"];
window.ALLERGEN_ICONS = {
  milk: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v3l2.2 3.3V19a1.5 1.5 0 0 1-1.5 1.5H8.3A1.5 1.5 0 0 1 6.8 19V9.3L9 6V3Z"/><path d="M9 6h6"/><path d="M7 12h10"/></svg>',
  gluten: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V7"/><path d="M12 7c0-2.2 1.3-3.8 3-4 0 2-1 3.6-3 4Z"/><path d="M12 10c-2.2 0-3.8-1.1-4.2-2.8 2-.4 3.6.6 4.2 2.8Z"/><path d="M12 10c2.2 0 3.8-1.1 4.2-2.8-2-.4-3.6.6-4.2 2.8Z"/><path d="M12 14c-2.2 0-3.8-1.1-4.2-2.8 2-.4 3.6.6 4.2 2.8Z"/><path d="M12 14c2.2 0 3.8-1.1 4.2-2.8-2-.4-3.6.6-4.2 2.8Z"/><path d="M12 18c-2.2 0-3.8-1.1-4.2-2.8 2-.4 3.6.6 4.2 2.8Z"/><path d="M12 18c2.2 0 3.8-1.1 4.2-2.8-2-.4-3.6.6-4.2 2.8Z"/></svg>',
  nuts: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3.2 0 5.5 2.8 5.5 6.3 0 2.4-1 4.2-2.2 5.9-1.3 1.9-2 3.6-2 5.8h-2.6c0-2.2-.7-3.9-2-5.8C7.5 13.5 6.5 11.7 6.5 9.3 6.5 5.8 8.8 3 12 3Z"/><path d="M8.4 8.8c2.2 1 4.9 1 7.2 0"/></svg>',
  egg: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5c3.9 0 6.7 5.3 6.7 9.6 0 4.2-2.9 7.4-6.7 7.4s-6.7-3.2-6.7-7.4c0-4.3 2.8-9.6 6.7-9.6Z"/></svg>',
  soy: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 15.5c3.5-6.5 9.5-8 15-5.5-2 5.5-8.5 8.5-15 5.5Z"/><circle cx="9" cy="13.6" r="1.3"/><circle cx="13" cy="12.2" r="1.3"/><circle cx="16" cy="11.6" r="1.1"/></svg>',
  sesame: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="8" cy="8.5" rx="2.2" ry="3.4" transform="rotate(-28 8 8.5)"/><ellipse cx="16" cy="9" rx="2.2" ry="3.4" transform="rotate(24 16 9)"/><ellipse cx="10" cy="16" rx="2.2" ry="3.4" transform="rotate(18 10 16)"/><ellipse cx="16.5" cy="16.5" rx="2.2" ry="3.4" transform="rotate(-22 16.5 16.5)"/></svg>'
};
window.CATEGORY_ICONS = {
  coffee: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h12v7.5A3.5 3.5 0 0 1 12.5 19h-5A3.5 3.5 0 0 1 4 15.5V8Z"/><path d="M16 9.5h1.8a2.7 2.7 0 0 1 0 5.4H16"/><path d="M7.5 3.5c0 1-.8 1.4-.8 2.4M11 3.5c0 1-.8 1.4-.8 2.4"/><path d="M3 21h14"/></svg>',
  noncoffee: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9h11v6.5A3.5 3.5 0 0 1 12.5 19h-4A3.5 3.5 0 0 1 5 15.5V9Z"/><path d="M16 10.5h1.6a2.5 2.5 0 0 1 0 5H16"/><path d="M12 3c2.2 1.2 3 2.4 2.2 4-.5.9-1.8 1-2.4.2"/><path d="M4 21h13"/></svg>',
  dessert: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15.5c2.5-5.2 7-7.5 12.5-6.2l-1 3.2c-1.6 4.8-6 6.8-10.3 4.6L4 15.5Z"/><path d="M9 9.5c1 1.6.9 3.2-.3 4.6M12.5 8.6c1.1 1.7 1 3.5-.3 5.1"/></svg>',
  goods: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l1.2 12H4.8L6 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/><path d="M9.5 12.5c1.7 1.2 3.3 1.2 5 0"/></svg>'
};

window.MENU = [
  {
    id: "sea-salt-latte", cat: "coffee", price: 6500, img: "sea-salt-latte",
    badges: ["signature"], allergens: ["milk"], options: { temp: true, decaf: true, shot: true },
    name: { ko: "바다 소금 라떼", en: "Sea Salt Wave Latte", ja: "海塩ラテ", zh: "海盐波浪拿铁" },
    desc: {
      ko: "에스프레소와 부드러운 우유, 해운대 바다 소금 크림의 단짠 조화",
      en: "Espresso and silky milk topped with Haeundae sea salt cream — a sweet-savory signature",
      ja: "エスプレッソとまろやかなミルクに海雲台の海塩クリームを重ねた甘じょっぱい看板メニュー",
      zh: "浓缩咖啡与绵密牛奶，加上海云台海盐奶盖，甜咸交织的招牌"
    }
  },
  {
    id: "cold-brew", cat: "coffee", price: 5500, img: "cold-brew",
    badges: [], allergens: [], options: { tempFixed: "iced" },
    name: { ko: "해운대 콜드브루", en: "Haeundae Cold Brew", ja: "海雲台コールドブリュー", zh: "海云台冷萃" },
    desc: {
      ko: "12시간 저온 추출한 싱글 오리진, 깔끔한 산미와 긴 여운 (아이스 전용)",
      en: "Single-origin coffee slow-steeped for 12 hours — crisp acidity and a long finish (iced only)",
      ja: "12時間かけて低温抽出したシングルオリジン。澄んだ酸味と長い余韻（アイス限定）",
      zh: "12小时低温慢萃的单品咖啡，酸质清爽、余韵悠长（仅冷饮）"
    }
  },
  {
    id: "black-sesame-latte", cat: "coffee", price: 6800, img: "black-sesame-latte",
    badges: [], allergens: ["milk", "sesame"], options: { temp: true, decaf: true, shot: true },
    name: { ko: "흑임자 크림 라떼", en: "Black Sesame Cream Latte", ja: "黒ごまクリームラテ", zh: "黑芝麻奶油拿铁" },
    desc: {
      ko: "고소한 국산 흑임자 크림을 듬뿍 올린 달콤 고소한 라떼",
      en: "Silky latte crowned with nutty Korean black sesame cream",
      ja: "香ばしい国産黒ごまクリームをたっぷりのせたコクのあるラテ",
      zh: "绵密拿铁上覆满香浓的韩国黑芝麻奶油"
    }
  },
  {
    id: "flat-white", cat: "coffee", price: 5800, img: "flat-white",
    badges: [], allergens: ["milk"], options: { temp: true, decaf: true, shot: true },
    name: { ko: "플랫 화이트", en: "Flat White", ja: "フラットホワイト", zh: "澳白" },
    desc: {
      ko: "진한 리스트레토와 결이 고운 우유 거품의 균형",
      en: "Rich ristretto balanced with velvety microfoam",
      ja: "濃厚なリストレットときめ細かなミルクフォームのバランス",
      zh: "浓郁精萃与细腻奶泡的平衡"
    }
  },
  {
    id: "pumpkin-spice-latte", cat: "coffee", price: 6800, img: "pumpkin-spice-latte",
    badges: ["seasonal"], allergens: ["milk"], options: { temp: true, decaf: true, shot: true },
    name: { ko: "단호박 스파이스 라떼", en: "Sweet Pumpkin Spice Latte", ja: "かぼちゃスパイスラテ", zh: "南瓜香料拿铁" },
    desc: {
      ko: "제주 단호박과 시나몬·생강을 블렌딩한 겨울 한정 라떼",
      en: "Winter-only latte with Jeju sweet pumpkin, cinnamon and ginger",
      ja: "済州産かぼちゃにシナモンと生姜を合わせた冬季限定ラテ",
      zh: "济州甜南瓜融合肉桂与生姜的冬季限定拿铁"
    }
  },
  {
    id: "yuja-honey-tea", cat: "noncoffee", price: 6000, img: "yuja-tea",
    badges: [], allergens: [], options: { temp: true },
    name: { ko: "햇귤 유자차", en: "Fresh Yuja Citrus Tea", ja: "ゆず茶", zh: "鲜柚茶" },
    desc: {
      ko: "직접 담근 유자청에 햇귤을 더한 따뜻한·시원한 차",
      en: "House-made yuja marmalade with fresh citrus — hot or iced",
      ja: "自家製ゆず茶にフレッシュかんきつを添えて。ホット・アイス",
      zh: "自制柚子酱加入新鲜柑橘，可做热饮或冷饮"
    }
  },
  {
    id: "strawberry-cream-milk", cat: "noncoffee", price: 6800, img: "strawberry-milk",
    badges: ["seasonal"], allergens: ["milk"], options: { tempFixed: "iced" },
    name: { ko: "딸기 크림 밀크", en: "Strawberry Cream Milk", ja: "いちごクリームミルク", zh: "草莓奶油牛奶" },
    desc: {
      ko: "제철 딸기와 수제 우유 크림을 층층이 담은 시즌 음료 (아이스)",
      en: "Seasonal layers of fresh strawberries and house-made milk cream (iced)",
      ja: "旬のいちごと自家製ミルククリームを重ねた季節限定ドリンク（アイス）",
      zh: "当季草莓与自制奶油层层叠加的季节饮品（冷饮）"
    }
  },
  {
    id: "matcha-oat-latte", cat: "noncoffee", price: 6800, img: "matcha-oat-latte",
    badges: ["vegan"], allergens: ["gluten"], options: { temp: true },
    name: { ko: "말차 오트 라떼", en: "Matcha Oat Latte", ja: "抹茶オーツラテ", zh: "抹茶燕麦拿铁" },
    desc: {
      ko: "우지 말차와 고소한 오트 밀크의 비건 라떼",
      en: "Vegan latte with Uji matcha and creamy oat milk",
      ja: "宇治抹茶と香ばしいオーツミルクのヴィーガンラテ",
      zh: "宇治抹茶搭配香浓燕麦奶的纯素拿铁"
    }
  },
  {
    id: "lemon-ade", cat: "noncoffee", price: 6000, img: "lemon-ade",
    badges: [], allergens: [], options: { tempFixed: "iced" },
    name: { ko: "수제 레몬 에이드", en: "House Lemon Ade", ja: "自家製レモネード", zh: "自制柠檬气泡水" },
    desc: {
      ko: "생레몬을 직접 짜 넣은 톡 쏘는 수제 에이드 (아이스)",
      en: "Sparkling ade made with freshly squeezed lemons (iced)",
      ja: "生レモンを搾った爽快な自家製スパークリングレモネード（アイス）",
      zh: "现榨鲜柠檬调制的爽口气泡饮（冷饮）"
    }
  },
  {
    id: "sea-salt-bread", cat: "dessert", price: 4000, img: "salt-bread",
    badges: ["signature"], allergens: ["gluten", "milk", "egg"], options: {},
    name: { ko: "소금빵", en: "Sea Salt Butter Roll", ja: "塩パン", zh: "海盐黄油面包" },
    desc: {
      ko: "겉은 바삭, 속은 촉촉한 버터 풍미 가득한 시그니처 소금빵",
      en: "Crisp outside, pillowy inside — a buttery signature roll",
      ja: "外はサクッと中はしっとり、バター香る看板塩パン",
      zh: "外脆内软、黄油香气十足的招牌海盐卷"
    }
  },
  {
    id: "fig-campagne", cat: "dessert", price: 5500, img: "fig-campagne",
    badges: [], allergens: ["gluten"], options: {},
    name: { ko: "무화과 깜파뉴", en: "Fig Campagne", ja: "いちじくカンパーニュ", zh: "无花果乡村面包" },
    desc: {
      ko: "통밀 깜파뉴 반죽에 달콤한 무화과를 올린 유러피안 빵",
      en: "Country-style whole wheat bread topped with sweet figs",
      ja: "全粒粉のカンパーニュ生地に甘いいちじくをのせた欧風パン",
      zh: "全麦乡村面包上铺满清甜无花果"
    }
  },
  {
    id: "matcha-terrine", cat: "dessert", price: 6500, img: "matcha-terrine",
    badges: [], allergens: ["milk", "soy"], options: {},
    name: { ko: "제주 말차 테린느", en: "Jeju Matcha Terrine", ja: "済州抹茶テリーヌ", zh: "济州抹茶生巧" },
    desc: {
      ko: "진한 말차 가나슈와 화이트 초콜릿의 쫀득한 테린느",
      en: "Rich matcha ganache and white chocolate in a fudgy terrine",
      ja: "濃厚な抹茶ガナッシュとホワイトチョコのねっとりテリーヌ",
      zh: "浓郁抹茶甘纳许与白巧克力的绵密生巧"
    }
  },
  {
    id: "basque-cheesecake", cat: "dessert", price: 7000, img: "basque-cheesecake",
    badges: [], allergens: ["milk", "egg", "gluten"], options: {},
    name: { ko: "바스크 치즈케이크", en: "Basque Cheesecake", ja: "バスクチーズケーキ", zh: "巴斯克芝士蛋糕" },
    desc: {
      ko: "고온에 구워 진한 크림치즈 풍미를 살린 케이크",
      en: "Baked hot for a deep caramelized cream cheese flavor",
      ja: "高温で焼き上げ、クリームチーズのコクを引き出したケーキ",
      zh: "高温烘烤，浓郁奶油奶酪焦香四溢"
    }
  },
  {
    id: "focaccia", cat: "dessert", price: 5500, img: "focaccia",
    badges: ["vegan"], allergens: ["gluten"], options: {},
    name: { ko: "토마토 바질 포카치아", en: "Tomato Basil Focaccia", ja: "トマトバジルフォカッチャ", zh: "番茄罗勒佛卡恰" },
    desc: {
      ko: "방울토마토와 생바질을 올린 촉촉한 비건 포카치아",
      en: "Vegan focaccia topped with cherry tomatoes and fresh basil",
      ja: "ミニトマトとフレッシュバジルをのせたしっとりヴィーガンフォカッチャ",
      zh: "小番茄与新鲜罗勒点缀的松软纯素佛卡恰"
    }
  },
  {
    id: "signature-blend-beans", cat: "goods", price: 16000, img: "beans-bag",
    badges: ["signature"], allergens: [], options: { grind: true },
    name: {
      ko: '시그니처 블렌드 "소금과 파도" 200g',
      en: 'Signature Blend "Salt & Wave" 200g',
      ja: 'シグネチャーブレンド「塩と波」200g',
      zh: '招牌拼配「盐与浪」200g'
    },
    desc: {
      ko: "캐러멜·다크초콜릿·바다 소금 같은 긴 여운의 블렌드",
      en: "A lingering blend of caramel, dark chocolate and a hint of sea salt",
      ja: "キャラメル、ダークチョコ、海塩のような長い余韻のブレンド",
      zh: "焦糖、黑巧克力与一丝海盐余韵的拼配"
    }
  },
  {
    id: "wave-drip-bag", cat: "goods", price: 9000, img: "drip-bag",
    badges: [], allergens: [], options: {},
    name: { ko: "파도 드립백 5개입", en: "Wave Drip Bag Set (5 packs)", ja: "波ドリップバッグ 5個入", zh: "波浪挂耳包 5入" },
    desc: {
      ko: "집에서도 즐기는 에코 드립백 세트",
      en: "Easy eco drip bags to brew café-quality coffee at home",
      ja: "おうちで楽しむエコドリップバッグセット",
      zh: "在家也能享用的环保挂耳咖啡套装"
    }
  }
];

/* Option surcharges (KRW) */
window.OPTION_PRICES = { decaf: 500, shot: 500 };
