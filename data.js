// Site data: fridge ingredients, recipes, lessons, tips, UI strings.
// Loaded as a plain script in the browser (window.FRIDGE_DATA) and
// require()-able in Node for tests.
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) {
    module.exports = factory();
  } else {
    root.FRIDGE_DATA = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var IMG = "https://images.unsplash.com/";
  var PARAMS = "?auto=format&fit=crop&w=900&q=80";
  function img(id) { return IMG + id + PARAMS; }

  var HERO_IMAGE = img("photo-1556910103-1c02745aae4d");

  // ---- Fridge picker: 33 ingredients in 3 groups ----
  var INGREDIENT_GROUPS = [
    { id: "veg", ar: "خضار وفاكهة", en: "Vegetables & Fruit", fr: "Légumes et fruits" },
    { id: "protein", ar: "بروتين وألبان", en: "Protein & Dairy", fr: "Protéines et laitages" },
    { id: "pantry", ar: "مخزن وبهارات", en: "Pantry & Spices", fr: "Épicerie et épices" }
  ];

  var INGREDIENTS = [
    // خضار وفاكهة (12)
    { key: "tomato", group: "veg", emoji: "🍅", ar: "طماطم", en: "Tomato", fr: "Tomate" },
    { key: "onion", group: "veg", emoji: "🧅", ar: "بصل", en: "Onion", fr: "Oignon" },
    { key: "garlic", group: "veg", emoji: "🧄", ar: "ثوم", en: "Garlic", fr: "Ail" },
    { key: "potato", group: "veg", emoji: "🥔", ar: "بطاطس", en: "Potato", fr: "Pomme de terre" },
    { key: "bellpepper", group: "veg", emoji: "🫑", ar: "فلفل رومي", en: "Bell pepper", fr: "Poivron" },
    { key: "cucumber", group: "veg", emoji: "🥒", ar: "خيار", en: "Cucumber", fr: "Concombre" },
    { key: "carrot", group: "veg", emoji: "🥕", ar: "جزر", en: "Carrot", fr: "Carotte" },
    { key: "eggplant", group: "veg", emoji: "🍆", ar: "باذنجان", en: "Eggplant", fr: "Aubergine" },
    { key: "zucchini", group: "veg", emoji: "🥒", ar: "كوسة", en: "Zucchini", fr: "Courgette" },
    { key: "okra", group: "veg", emoji: "🌿", ar: "بامية", en: "Okra", fr: "Gombo" },
    { key: "spinach", group: "veg", emoji: "🥬", ar: "سبانخ", en: "Spinach", fr: "Épinards" },
    { key: "lemon", group: "veg", emoji: "🍋", ar: "ليمون", en: "Lemon", fr: "Citron" },
    // بروتين وألبان (10)
    { key: "egg", group: "protein", emoji: "🥚", ar: "بيض", en: "Eggs", fr: "Œufs" },
    { key: "chicken", group: "protein", emoji: "🍗", ar: "فراخ", en: "Chicken", fr: "Poulet" },
    { key: "mincedmeat", group: "protein", emoji: "🥩", ar: "لحمة مفرومة", en: "Minced meat", fr: "Viande hachée" },
    { key: "liver", group: "protein", emoji: "🍖", ar: "كبدة", en: "Liver", fr: "Foie" },
    { key: "fish", group: "protein", emoji: "🐟", ar: "سمك", en: "Fish", fr: "Poisson" },
    { key: "cheese", group: "protein", emoji: "🧀", ar: "جبنة", en: "Cheese", fr: "Fromage" },
    { key: "milk", group: "protein", emoji: "🥛", ar: "لبن", en: "Milk", fr: "Lait" },
    { key: "yogurt", group: "protein", emoji: "🍶", ar: "زبادي", en: "Yogurt", fr: "Yaourt" },
    { key: "cream", group: "protein", emoji: "🍦", ar: "قشطة / كريمة", en: "Cream", fr: "Crème" },
    { key: "butter", group: "protein", emoji: "🧈", ar: "زبدة", en: "Butter", fr: "Beurre" },
    // مخزن وبهارات (11)
    { key: "rice", group: "pantry", emoji: "🍚", ar: "رز", en: "Rice", fr: "Riz" },
    { key: "pasta", group: "pantry", emoji: "🍝", ar: "مكرونة", en: "Pasta", fr: "Pâtes" },
    { key: "flour", group: "pantry", emoji: "🌾", ar: "دقيق", en: "Flour", fr: "Farine" },
    { key: "lentils", group: "pantry", emoji: "🫘", ar: "عدس", en: "Lentils", fr: "Lentilles" },
    { key: "beans", group: "pantry", emoji: "🫘", ar: "فول / بقوليات", en: "Beans / Legumes", fr: "Haricots / Légumineuses" },
    { key: "sugar", group: "pantry", emoji: "🍬", ar: "سكر", en: "Sugar", fr: "Sucre" },
    { key: "honey", group: "pantry", emoji: "🍯", ar: "عسل", en: "Honey", fr: "Miel" },
    { key: "oil", group: "pantry", emoji: "🫒", ar: "زيت", en: "Oil", fr: "Huile" },
    { key: "ghee", group: "pantry", emoji: "🧈", ar: "سمنة", en: "Ghee", fr: "Ghee" },
    { key: "spices", group: "pantry", emoji: "🧂", ar: "بهارات وملح", en: "Spices & salt", fr: "Épices et sel" },
    { key: "nuts", group: "pantry", emoji: "🥜", ar: "مكسرات", en: "Nuts", fr: "Noix" }
  ];

  var CATEGORIES = [
    { id: "all", ar: "الكل", en: "All", fr: "Tout" },
    { id: "main", ar: "أطباق رئيسية", en: "Main Dishes", fr: "Plats principaux" },
    { id: "dessert", ar: "حلويات", en: "Desserts", fr: "Desserts" },
    { id: "soup", ar: "شوربات وسلطات", en: "Soups & Salads", fr: "Soupes et salades" },
    { id: "baked", ar: "مخبوزات", en: "Baked Goods", fr: "Boulangerie" },
    { id: "drink", ar: "مشروبات", en: "Drinks", fr: "Boissons" }
  ];

  // ---- Cooking basics lessons (8) ----
  var LESSONS = [
    {
      id: "rice", emoji: "🍚",
      title_ar: "سلق الرز المفلفل", title_en: "Fluffy Rice, Every Time",
      intro_ar: "الرز المفلفل سرّه في نسبة المية وعدم التقليب. اتعلمي الطريقة دي وهتنجح معاكي كل مرة.",
      intro_en: "Fluffy rice is all about the water ratio and not stirring. Learn this method and it works every time.",
      steps_ar: [
        "اغسلي الرز مرتين تلاتة لحد ما المية تبقى شبه صافية، وبعدين صفيه كويس.",
        "في حلة على نار متوسطة سخّني معلقة سمنة أو زيت، وحمّري شوية شعرية لو حابة رز بالشعرية.",
        "ضيفي الرز وقلّبيه دقيقة لحد ما كل حبة تتغطى بالدهن وتبقى شفافة شوية.",
        "ضيفي مية سخنة بنسبة كوباية وربع مية لكل كوباية رز مصري (وكوباية ونص للرز البسمتي).",
        "ضيفي الملح، وسيبيه يغلي على نار عالية لحد ما المية تتشرب وتبان ثقوب صغيرة على الوش.",
        "وطّي النار على أقل حاجة، غطّي الحلة، وسيبيه 15 دقيقة من غير ما تفتحي الغطا.",
        "اطفي النار وسيبيه يرتاح 5 دقايق، وبعدين فلفليه بشوكة مش بمعلقة عشان ما يتعجنش."
      ],
      steps_en: [
        "Rinse the rice 2–3 times until the water is almost clear, then drain well.",
        "Heat a spoon of ghee or oil; toast a handful of vermicelli if you like it that way.",
        "Add the rice and stir 1 minute until every grain is coated and slightly translucent.",
        "Add hot water: 1¼ cups per cup of Egyptian rice (1½ for basmati).",
        "Add salt; boil on high until the water is absorbed and tiny holes appear on top.",
        "Lower heat to minimum, cover, and leave 15 minutes without lifting the lid.",
        "Rest 5 minutes off the heat, then fluff with a fork, not a spoon."
      ]
    },
    {
      id: "onion", emoji: "🧅",
      title_ar: "تحمير البصل الذهبي", title_en: "Golden Fried Onions",
      intro_ar: "البصل المحمّر هو أساس الكشري والفتة والرز بالخلطة. السر في التقطيع الرفيع والنار الهادية.",
      intro_en: "Crispy onions are the soul of koshari, fatta and festive rice. Thin slices and gentle heat are the secret.",
      steps_ar: [
        "قطّعي البصل جوانح رفيعة جداً ومتساوية عشان يتحمّر كله في نفس الوقت.",
        "رشّي عليه رشة ملح ومعلقة دقيق صغيرة وقلّبيه؛ الدقيق بيساعد على القرمشة.",
        "سخّني زيت غزير على نار متوسطة، وجرّبي بشريحة بصل: لو عملت فقاعات هادية يبقى جاهز.",
        "نزّلي البصل على دفعات صغيرة عشان حرارة الزيت ما تنزلش ويشرب زيت.",
        "قلّبي على فترات وسيبيه لحد ما يبقى دهبي غامق شوية، لأنه بيكمل تحمير بعد ما يطلع.",
        "طلّعيه على مناديل مطبخ ورشّي رشة ملح وهو سخن، وسيبيه يبرد هيقرمش أكتر."
      ],
      steps_en: [
        "Slice onions into very thin, even half-rings so they brown together.",
        "Toss with a pinch of salt and a teaspoon of flour for extra crispness.",
        "Heat plenty of oil over medium; test with one slice — gentle bubbles mean ready.",
        "Fry in small batches so the oil stays hot and the onions don't soak it up.",
        "Stir occasionally; remove when deep golden — they darken more as they cool.",
        "Drain on paper towels, salt while hot, and let cool to crisp up."
      ]
    },
    {
      id: "marinade", emoji: "🍗",
      title_ar: "تتبيلة الفراخ الصح", title_en: "The Perfect Chicken Marinade",
      intro_ar: "تتبيلة مظبوطة تخلي الفراخ طرية ومتبلة من جوه مش من بره بس.",
      intro_en: "A proper marinade keeps chicken juicy and seasoned all the way through.",
      steps_ar: [
        "اغسلي الفراخ بالمية والليمون أو الخل، وصفّيها كويس جداً قبل التتبيلة.",
        "اعملي شقوق صغيرة في الصدر والورك عشان التتبيلة توصل لجوه.",
        "التتبيلة الأساسية: بصلة مبشورة، معلقتين زبادي، عصير ليمونة، معلقة خل، ثوم مفروم، ملح، فلفل أسود، بابريكا، وبهارات فراخ.",
        "الزبادي والليمون بيطرّوا اللحم، بس ما تزوّديش الخل عشان ما ينشّفش الفراخ.",
        "سيبي الفراخ في التتبيلة ساعة على الأقل، والأحسن ليلة كاملة في التلاجة.",
        "قبل الشوي أو التحمير، صفّي التتبيلة الزيادة وامسحي الفراخ خفيف عشان تاخد لون حلو."
      ],
      steps_en: [
        "Wash chicken with water and lemon or vinegar; drain very well.",
        "Make small slits in breast and thigh so the marinade reaches inside.",
        "Base marinade: grated onion, 2 tbsp yogurt, juice of 1 lemon, 1 tbsp vinegar, crushed garlic, salt, black pepper, paprika, chicken spices.",
        "Yogurt and lemon tenderize; don't overdo the vinegar or the meat dries out.",
        "Marinate at least 1 hour, ideally overnight in the fridge.",
        "Before grilling or frying, drain excess marinade and pat lightly for good browning."
      ]
    },
    {
      id: "dough", emoji: "🍞",
      title_ar: "عجن العجينة وتخميرها", title_en: "Kneading & Proofing Dough",
      intro_ar: "العجينة الناجحة محتاجة خميرة صاحية وعجن كفاية ووقت تخمير. دي أساسيات أي مخبوزات.",
      intro_en: "Great dough needs active yeast, enough kneading, and patient proofing — the base of all baking.",
      steps_ar: [
        "اختبري الخميرة: دوبيها في مية دافية (مش سخنة) مع رشة سكر، لو عملت رغوة بعد 10 دقايق تبقى صاحية.",
        "اخلطي الدقيق مع الملح، وبعدين ضيفي الخميرة والمية بالتدريج وانتِ بتعجني.",
        "اعجني 8-10 دقايق لحد ما العجينة تبقى ناعمة ومطاطية وما بتلزقش في الإيد.",
        "ادهني العجينة زيت خفيف، غطّيها، وسيبيها تخمر في مكان دافي ساعة أو لحد ما تتضاعف.",
        "اختبري التخمير بصوبعك: لو العلامة فضلت مكانها يبقى خمرت كفاية.",
        "شكّلي العجينة وسيبيها ترتاح 15 دقيقة تانية قبل الخبز عشان تطلع هشة."
      ],
      steps_en: [
        "Test the yeast: dissolve in warm (not hot) water with a pinch of sugar; foam after 10 minutes means it's alive.",
        "Mix flour with salt, then add yeast and water gradually while kneading.",
        "Knead 8–10 minutes until smooth, elastic, and no longer sticky.",
        "Oil lightly, cover, and proof in a warm place about 1 hour, until doubled.",
        "Poke test: if the dent stays, it's proofed enough.",
        "Shape, then rest 15 more minutes before baking for a light crumb."
      ]
    },
    {
      id: "seasoning", emoji: "🧂",
      title_ar: "ضبط الملح والبهارات", title_en: "Seasoning Like a Pro",
      intro_ar: "أكبر غلطة للمبتدئات: تتبيل مرة واحدة في الآخر. التتبيل الصح على مراحل.",
      intro_en: "The biggest beginner mistake: seasoning once at the end. Season in layers instead.",
      steps_ar: [
        "تبّلي على مراحل: ملح خفيف في الأول، وضبط نهائي في الآخر بعد ما الأكل يستوي.",
        "ذوقي دايماً قبل التقديم، لأن الطعم بيتركز مع الغليان والملح بيزيد إحساسه.",
        "البهارات المطحونة بتتحط بدري عشان تندمج، أما الأعشاب الطازة والليمون ففي الآخر.",
        "لو الأكل مالح زيادة: ضيفي بطاطس نية تمتص الملح، أو شوية مية وسكر بسيط يوازن الطعم.",
        "لو الأكل باهت: غالباً ناقصه ملح أو حموضة؛ جربي عصرة ليمون أو رشة ملح صغيرة.",
        "اكتبي مقاديرك الناجحة في نوتة، عشان تكرري نفس الطعم كل مرة."
      ],
      steps_en: [
        "Season in layers: a little salt early, final adjustment after cooking.",
        "Always taste before serving — flavors concentrate as liquids reduce.",
        "Ground spices go in early to meld; fresh herbs and lemon go in at the end.",
        "Too salty? Add a raw potato to absorb salt, or a splash of water and a pinch of sugar.",
        "Bland food usually needs salt or acidity — try a squeeze of lemon.",
        "Write down your successful amounts so you can repeat them exactly."
      ]
    },
    {
      id: "fish", emoji: "🐟",
      title_ar: "قلي السمك المقرمش", title_en: "Crispy Fried Fish",
      intro_ar: "سمك مقلي دهبي ومقرمش من بره وطري من جوه، من غير ما يلزق في الطاسة.",
      intro_en: "Golden, crispy fried fish that's tender inside and never sticks to the pan.",
      steps_ar: [
        "نضّفي السمك واعملي شقوق في الجنبين، وبعدين تبّليه بثوم وليمون وكمون وملح وشطة.",
        "سيبيه في التتبيلة نص ساعة على الأقل، وبعدين صفّيه كويس من أي سوائل.",
        "غلّفيه بدقيق متبل بملح وكمون وبابريكا، ونفّضي الدقيق الزيادة.",
        "سخّني الزيت كويس على نار متوسطة عالية؛ السمك لو نزل على زيت بارد هيلزق ويشرب زيت.",
        "اقلي كل جنب 4-5 دقايق من غير ما تحركيه في الأول، وقلّبي مرة واحدة بس.",
        "طلّعيه على شبكة أو مناديل، وقدّميه فوراً مع ليمون وطحينة."
      ],
      steps_en: [
        "Clean the fish, score both sides, and season with garlic, lemon, cumin, salt and chili.",
        "Marinate at least 30 minutes, then drain off all liquid.",
        "Coat in flour seasoned with salt, cumin and paprika; shake off excess.",
        "Heat oil well over medium-high; cold oil makes fish stick and soak up grease.",
        "Fry 4–5 minutes per side without moving it at first; flip only once.",
        "Drain on a rack or paper and serve immediately with lemon and tahini."
      ]
    },
    {
      id: "whitesauce", emoji: "🥛",
      title_ar: "الصوص الأبيض (البشاميل)", title_en: "White Sauce (Béchamel)",
      intro_ar: "بشاميل ناعم من غير كتل هو سر المكرونة البشاميل والألفريدو. السر في التقليب المستمر.",
      intro_en: "Lump-free béchamel is the secret of pasta bake and Alfredo. Constant whisking is key.",
      steps_ar: [
        "دوّبي 3 معالق زبدة في حلة على نار هادية، وضيفي 3 معالق دقيق وقلّبي دقيقتين من غير ما يتحمّر.",
        "ضيفي اللبن الدافي بالتدريج، كبشة كبشة، وانتِ بتقلّبي بمضرب سلك باستمرار.",
        "كمّلي لحد ما توصلي للقوام المطلوب: خفيف للألفريدو، وأتقل شوية للبشاميل الفرن.",
        "تبّلي بملح وفلفل أبيض ورشة جوزة الطيب، وسيبيه يغلي غلوة واحدة بس.",
        "لو عمل كتل: صفّيه بمصفاة أو اضربيه بالهاند بلندر ثواني وهيبقى ناعم.",
        "لو هتستخدميه بعدين، غطّي وشه ببلاستيك ملاصق للصوص عشان ما يعملش قشرة."
      ],
      steps_en: [
        "Melt 3 tbsp butter on low heat, add 3 tbsp flour and stir 2 minutes without browning.",
        "Add warm milk gradually, ladle by ladle, whisking constantly.",
        "Stop at the thickness you need: thinner for Alfredo, thicker for baked pasta.",
        "Season with salt, white pepper and a pinch of nutmeg; bring to one gentle boil.",
        "Lumps? Strain it or blend a few seconds with a hand blender.",
        "If storing, press plastic wrap directly on the surface to prevent a skin."
      ]
    },
    {
      id: "storage", emoji: "🧊",
      title_ar: "تخزين الخضار والأكل صح", title_en: "Smart Food Storage",
      intro_ar: "تخزين صح يعني أكل يقعد أطول وفلوس أقل في الزبالة. قواعد بسيطة لكل ست بيت.",
      intro_en: "Smart storage means food lasts longer and less money goes to waste.",
      steps_ar: [
        "الخضرة الورقية: اغسليها ونشّفيها كويس، ولفيها في مناديل مطبخ جوه علبة مقفولة في التلاجة.",
        "الطماطم بره التلاجة لو لسه نية، ولو استوت أوي اعمليها صوص وجمّديها في أكياس مسطحة.",
        "اللحمة والفراخ النية على الرف اللي تحت خالص في التلاجة، بعيد عن الأكل الجاهز.",
        "الأكل المطبوخ يقعد 3-4 أيام في التلاجة في علب مقفولة، واكتبي التاريخ على العلبة.",
        "الخبز بيتجمد ممتاز: جمّديه طازة وطلّعيه على التسخين على طول.",
        "قاعدة ذهبية: اللي دخل التلاجة الأول يطلع الأول، وراجعي التلاجة قبل ما تشتري جديد."
      ],
      steps_en: [
        "Leafy greens: wash, dry well, wrap in paper towels inside a closed box in the fridge.",
        "Keep unripe tomatoes out of the fridge; overripe ones become sauce — freeze flat in bags.",
        "Raw meat and chicken go on the lowest fridge shelf, away from ready food.",
        "Cooked food keeps 3–4 days in closed containers; label with the date.",
        "Bread freezes beautifully: freeze fresh and reheat straight from frozen.",
        "Golden rule: first in, first out — check the fridge before buying more."
      ]
    }
  ];

  // ---- Daily tips (rotate by date) ----
  var TIPS = [
    { ar: "رشة سكر صغيرة على صلصة الطماطم بتوازن الحموضة وتخلي الطعم أغنى.", en: "A pinch of sugar in tomato sauce balances acidity and deepens flavor." },
    { ar: "سيبي اللحمة ترتاح 5 دقايق بعد الشوي قبل التقطيع عشان العصارة ما تهربش.", en: "Rest grilled meat 5 minutes before slicing so the juices stay in." },
    { ar: "مية سلق المكرونة كنز: ضيفي كبشة منها على الصوص هيربط ويبقى كريمي.", en: "Pasta water is gold: a ladle in the sauce makes it silky and clingy." },
    { ar: "عشان البصل ما يدمّعش عينك، حطيه في التلاجة 15 دقيقة قبل التقطيع.", en: "Chill onions 15 minutes before chopping to stop the tears." },
    { ar: "الليمون بيتحط في آخر الطبخة عشان طعمه ما يمرّرش مع الغليان.", en: "Add lemon at the end of cooking so it doesn't turn bitter." },
    { ar: "سخّني الطاسة كويس قبل ما تنزّلي اللحمة عشان تاخد قشرة دهبية حلوة.", en: "Preheat the pan well before adding meat for a golden crust." },
    { ar: "لو الصوص خفيف، معلقة نشا مدوّبة في مية باردة هتظبطه في ثواني.", en: "Thin sauce? A spoon of cornstarch in cold water fixes it in seconds." },
    { ar: "البيض بدرجة حرارة الغرفة بيطلع كيكة أهش من البيض الساقع.", en: "Room-temperature eggs make cakes fluffier than cold ones." },
    { ar: "ما تملّحيش الباذنجان وتنسيه: رشة ملح ونص ساعة هتطلع المرارة والمية الزيادة.", en: "Salt eggplant for 30 minutes to draw out bitterness and excess water." },
    { ar: "الثوم بيتحرق بسرعة: حطيه بعد البصل ما يدبل، وعلى نار هادية.", en: "Garlic burns fast: add it after the onion softens, on low heat." },
    { ar: "عشان الرز ما يعجنش، ما تقلّبيش بعد ما تضيفي المية وسيبيه يستوي على البخار.", en: "Don't stir rice after adding water; let steam do the work." },
    { ar: "رشة قرفة صغيرة على صلصة اللحمة المفرومة بتدي عمق طعم من غير ما تبان.", en: "A pinch of cinnamon in meat sauce adds depth without showing." },
    { ar: "الخضار المجمد بيتحط على الأكل وهو مجمد على طول، ما تسيحيهوش بره.", en: "Add frozen vegetables straight from the freezer; don't thaw them out." },
    { ar: "لو عايزة وش دهبي للبشاميل، رشة بقسماط وجبنة مبشورة قبل الفرن.", en: "For a golden béchamel top, sprinkle breadcrumbs and grated cheese before baking." }
  ];

  // ---- Recipes (33) ----
  // ingredient: { key (fridge key or null), ar, en, amount, unit }
  // units: g, kg, cup, tbsp, tsp, piece, ml, l, pinch, taste (amount null)
  var RECIPES = [
    {
      id: "koshari", category: "main", photo: img("photo-1512058564366-18510be2db19"),
      name_ar: "كشري", name_en: "Koshari", prep: 20, cook: 40, servings: 4, difficulty: "medium",
      ingredients: [
        { key: "rice", ar: "رز مصري", en: "Egyptian rice", amount: 2, unit: "cup" },
        { key: "lentils", ar: "عدس بجبة (بني)", en: "Brown lentils", amount: 1, unit: "cup" },
        { key: "pasta", ar: "مكرونة صغيرة وشعرية", en: "Small pasta & vermicelli", amount: 2, unit: "cup" },
        { key: "beans", ar: "حمص مسلوق", en: "Cooked chickpeas", amount: 1, unit: "cup" },
        { key: "onion", ar: "بصل جوانح", en: "Sliced onions", amount: 3, unit: "piece" },
        { key: "tomato", ar: "طماطم للصلصة", en: "Tomatoes for sauce", amount: 5, unit: "piece" },
        { key: "garlic", ar: "ثوم", en: "Garlic", amount: 6, unit: "piece" },
        { key: "oil", ar: "زيت", en: "Oil", amount: 0.5, unit: "cup" },
        { key: "spices", ar: "كمون وملح وشطة وخل", en: "Cumin, salt, chili, vinegar", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "اسلقي العدس البني في مية وملح وكمون لحد ما يستوي بس ما يتهريش، وصفّيه واحتفظي بمية السلق.",
        "اسلقي المكرونة في مية وملح وصفّيها، وقلّبيها مع معلقة زيت عشان ما تلزقش.",
        "حمّري البصل الجوانح في زيت غزير لحد ما يبقى دهبي مقرمش، وطلّعيه على مناديل واحتفظي بالزيت.",
        "اعملي الرز: حمّري الشعرية في معلقتين من زيت البصل، ضيفي الرز ومية سلق العدس وسيبيه يستوي على نار هادية.",
        "الصلصة: شوّحي الثوم في زيت البصل، ضيفي عصير الطماطم وملح وكمون وسيبيها تتسبك.",
        "الدقة: اخلطي ثوم مفروم وخل وكمون وملح ومية دافية، والشطة: حمّري شطة في زيت سخن وضيفي عليها صلصة.",
        "ركّبي الطبق طبقات: رز وعدس، مكرونة، حمص، صلصة، وبصل محمّر على الوش، وقدمي الدقة والشطة على جنب."
      ],
      steps_en: [
        "Boil brown lentils with salt and cumin until tender but not mushy; save the cooking water.",
        "Boil pasta in salted water, drain, and toss with a spoon of oil.",
        "Fry sliced onions in plenty of oil until deep golden and crispy; save the oil.",
        "Rice: toast vermicelli in 2 spoons of the onion oil, add rice and lentil water, cook on low.",
        "Sauce: sizzle garlic in onion oil, add tomato juice, salt and cumin; simmer until thick.",
        "Daqqa: mix crushed garlic, vinegar, cumin, salt and warm water. Chili oil: fry chili in hot oil with a little sauce.",
        "Layer: rice and lentils, pasta, chickpeas, sauce, crispy onions on top; serve daqqa and chili on the side."
      ],
      tip_ar: "زيت تحمير البصل هو سر طعم الكشري كله، استخدميه في الرز والصلصة وما ترميهوش.",
      tip_en: "The onion frying oil is the soul of koshari — use it for the rice and sauce, never throw it away.",
      subs_ar: "ممكن تستغني عن الحمص أو تبدليه بفول، والعدس الأصفر ينفع بس البني أطعم.",
      subs_en: "Chickpeas can be skipped or swapped with beans; yellow lentils work but brown taste better."
    },
    {
      id: "mahshi", category: "main", photo: img("photo-1546069901-ba9599a7e63c"),
      name_ar: "محشي كرنب", name_en: "Stuffed Cabbage Rolls", prep: 45, cook: 60, servings: 6, difficulty: "hard",
      ingredients: [
        { key: null, ar: "كرنبة متوسطة", en: "Medium cabbage", amount: 1, unit: "piece" },
        { key: "rice", ar: "رز مصري مغسول", en: "Washed Egyptian rice", amount: 2, unit: "cup" },
        { key: "tomato", ar: "طماطم مبشورة للخلطة", en: "Grated tomatoes", amount: 4, unit: "piece" },
        { key: "onion", ar: "بصل مفروم", en: "Chopped onions", amount: 2, unit: "piece" },
        { key: "garlic", ar: "ثوم مفروم", en: "Minced garlic", amount: 5, unit: "piece" },
        { key: "oil", ar: "زيت أو سمنة", en: "Oil or ghee", amount: 0.25, unit: "cup" },
        { key: "spices", ar: "بهارات محشي وكمون وملح ونعناع ناشف", en: "Mahshi spices, cumin, salt, dried mint", amount: null, unit: "taste" },
        { key: null, ar: "خضرة مشكلة (بقدونس وكزبرة وشبت)", en: "Mixed herbs (parsley, coriander, dill)", amount: 2, unit: "cup" }
      ],
      steps_ar: [
        "اسلقي ورق الكرنب في مية وملح وكمون دقيقتين لحد ما يطرى، وطلّعيه على مية باردة عشان لونه يفضل أخضر.",
        "قطّعي الورق قطع متوسطة وشيلي العرق التخين من النص.",
        "الخلطة: شوّحي البصل في الزيت، ضيفي الطماطم والثوم والبهارات وسيبيها تتسبك، وبعدين اطفي وضيفي الرز والخضرة.",
        "احشي كل ورقة بمعلقة صغيرة خلطة ولفيها صوابع رفيعة ومشدودة، وما تمليش الورقة عشان الرز بيكبر.",
        "رصّي المحشي في حلة على شرايح بصل وطماطم عشان ما يلزقش، واعملي طبقات متراصة.",
        "ضيفي شوربة أو مية وملح ومعلقة صلصة لحد ما تغطي المحشي بالعافية، وحطي طبق تقيل فوقه.",
        "سيبيه يغلي، وبعدين وطّي النار وسيبيه 45-60 دقيقة لحد ما الرز يستوي والورق يطرى تماماً."
      ],
      steps_en: [
        "Blanch cabbage leaves in salted cumin water 2 minutes until pliable; shock in cold water to keep them green.",
        "Cut leaves into medium pieces and trim the thick rib.",
        "Filling: soften onion in oil, add tomatoes, garlic and spices; simmer, then off heat stir in rice and herbs.",
        "Fill each leaf with a teaspoon of filling and roll into slim, tight fingers — don't overfill, rice expands.",
        "Arrange rolls in a pot over onion and tomato slices so they don't stick.",
        "Add broth or salted water with a spoon of tomato paste just to cover; weigh down with a plate.",
        "Boil, then simmer on low 45–60 minutes until rice is tender and leaves are silky."
      ],
      tip_ar: "الطبق التقيل فوق المحشي بيمنع الصوابع تتفك والرز يطلع بره أثناء الغليان.",
      tip_en: "A heavy plate on top keeps the rolls from unraveling while they boil.",
      subs_ar: "نفس الخلطة تنفع لورق العنب والكوسة والباذنجان، بس ورق العنب بيحتاج ليمون أكتر.",
      subs_en: "The same filling works for vine leaves, zucchini and eggplant; vine leaves love extra lemon."
    },
    {
      id: "molokhia", category: "main", photo: img("photo-1547592180-85f173990554"),
      name_ar: "ملوخية بالفراخ", name_en: "Molokhia with Chicken", prep: 15, cook: 35, servings: 4, difficulty: "easy",
      ingredients: [
        { key: null, ar: "ملوخية خضرا مفرومة", en: "Chopped molokhia leaves", amount: 500, unit: "g" },
        { key: "chicken", ar: "فرخة مقطعة", en: "Chicken, cut up", amount: 1, unit: "piece" },
        { key: "garlic", ar: "ثوم مفروم للطشة", en: "Garlic for the tasha", amount: 8, unit: "piece" },
        { key: "ghee", ar: "سمنة بلدي", en: "Ghee", amount: 2, unit: "tbsp" },
        { key: "spices", ar: "كزبرة ناشفة وملح وفلفل", en: "Ground coriander, salt, pepper", amount: null, unit: "taste" },
        { key: "onion", ar: "بصلة للشوربة", en: "Onion for broth", amount: 1, unit: "piece" }
      ],
      steps_ar: [
        "اسلقي الفراخ في مية وبصل وملح وفلفل وحبهان لحد ما تستوي، واحتفظي بالشوربة.",
        "سخّني 3 كوبايات شوربة، وضيفي الملوخية المفرومة وقلّبي بمضرب سلك عشان ما تعملش كتل.",
        "سيبيها على نار هادية تغلي غلوة واحدة بس، وما تغطيهاش وما تغليهاش كتير عشان ما تسقطش.",
        "الطشة: حمّري الثوم في السمنة لحد ما يصفرّ، ضيفي الكزبرة الناشفة وقلّبي ثواني.",
        "نزّلي الطشة على الملوخية وهي بتغلي، واسمعي صوت الطشة الشهير، واطفي النار فوراً.",
        "قدميها مع رز أبيض أو عيش بلدي، والفراخ المحمّرة على جنب أو فوق الرز."
      ],
      steps_en: [
        "Boil the chicken with onion, salt, pepper and cardamom until cooked; keep the broth.",
        "Heat 3 cups of broth, whisk in the chopped molokhia so no lumps form.",
        "Simmer just to one gentle boil — never cover it or boil hard, or it will drop.",
        "Tasha: fry garlic in ghee until golden, add ground coriander for a few seconds.",
        "Pour the sizzling tasha over the molokhia and turn off the heat immediately.",
        "Serve with white rice or baladi bread, with the browned chicken alongside."
      ],
      tip_ar: "الملوخية ما تتغطاش أبداً وهي على النار، الغطا بيخليها تسقط وتفقد قوامها.",
      tip_en: "Never cover molokhia while it cooks — the lid makes it drop and lose its texture.",
      subs_ar: "تنفع بشوربة لحمة أو أرانب، والملوخية المجمدة بديل ممتاز لو الخضرا مش متوفرة.",
      subs_en: "Beef or rabbit broth works too; frozen molokhia is a fine substitute for fresh."
    },
    {
      id: "fatta", category: "main", photo: img("photo-1544025162-d76694265947"),
      name_ar: "فتة لحمة", name_en: "Fatta with Meat", prep: 20, cook: 70, servings: 5, difficulty: "medium",
      ingredients: [
        { key: null, ar: "لحمة مكعبات للسلق", en: "Beef cubes for boiling", amount: 750, unit: "g" },
        { key: "rice", ar: "رز أبيض", en: "White rice", amount: 2, unit: "cup" },
        { key: "flour", ar: "عيش بلدي محمّص (أو رغيفين)", en: "Toasted baladi bread", amount: 2, unit: "piece" },
        { key: "garlic", ar: "ثوم للدقة", en: "Garlic for daqqa", amount: 8, unit: "piece" },
        { key: "ghee", ar: "سمنة بلدي", en: "Ghee", amount: 3, unit: "tbsp" },
        { key: "spices", ar: "خل وملح وفلفل وحبهان", en: "Vinegar, salt, pepper, cardamom", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "اسلقي اللحمة في مية وبصل وحبهان وملح لحد ما تستوي تماماً، واحتفظي بالشوربة.",
        "حمّري اللحمة في سمنة بلدي لحد ما تاخد لون دهبي، وتبّليها بملح وفلفل.",
        "اعملي الرز الأبيض بشوربة اللحمة عشان يبقى طعمه غني.",
        "حمّصي العيش البلدي في الفرن أو في سمنة لحد ما يقرمش، وكسّريه قطع متوسطة.",
        "الدقة: حمّري الثوم في سمنة، ضيفي الخل وكبشة شوربة وسيبيها تغلي غلوة.",
        "ركّبي الفتة: عيش محمّص وبلّليه بشوربة ودقة، فوقه رز، وفوقه اللحمة والدقة على الوش."
      ],
      steps_en: [
        "Boil beef with onion, cardamom and salt until fully tender; keep the broth.",
        "Brown the meat in ghee until golden; season with salt and pepper.",
        "Cook the white rice in the meat broth for extra richness.",
        "Toast baladi bread until crisp and break into medium pieces.",
        "Daqqa: fry garlic in ghee, add vinegar and a ladle of broth; boil once.",
        "Assemble: bread moistened with broth and daqqa, rice on top, then meat and more daqqa."
      ],
      tip_ar: "بلّلي العيش بالشوربة والدقة قبل الرز مباشرة عشان يفضل فيه قرمشة خفيفة وما يبقاش عجين.",
      tip_en: "Moisten the bread right before adding rice so it keeps a little crunch.",
      subs_ar: "تنفع بالفراخ أو الكوارع، وفتة الموزة من أشهى البدائل في العزومات.",
      subs_en: "Chicken or trotters work too; shank fatta is a festive favorite."
    },
    {
      id: "hawawshi", category: "main", photo: img("photo-1565299624946-b28f40a0ae38"),
      name_ar: "حواوشي", name_en: "Hawawshi (Meat-Stuffed Bread)", prep: 20, cook: 25, servings: 4, difficulty: "easy",
      ingredients: [
        { key: "mincedmeat", ar: "لحمة مفرومة فيها دهن", en: "Minced meat with some fat", amount: 500, unit: "g" },
        { key: "onion", ar: "بصل مفروم ناعم", en: "Finely chopped onions", amount: 2, unit: "piece" },
        { key: "bellpepper", ar: "فلفل رومي مفروم", en: "Chopped bell pepper", amount: 1, unit: "piece" },
        { key: "flour", ar: "أرغفة عيش بلدي", en: "Baladi bread loaves", amount: 4, unit: "piece" },
        { key: "spices", ar: "بهارات حواوشي وملح وفلفل وشطة", en: "Hawawshi spices, salt, pepper, chili", amount: null, unit: "taste" },
        { key: "ghee", ar: "سمنة لدهن العيش", en: "Ghee for brushing", amount: 2, unit: "tbsp" }
      ],
      steps_ar: [
        "اخلطي اللحمة المفرومة مع البصل والفلفل والبهارات كويس، واعجنيها بإيدك لحد ما تتجانس.",
        "سيبي الخليط في التلاجة نص ساعة عشان الطعم يتبل واللحمة تمسك.",
        "افتحي رغيف العيش من جنب واحد بس، واحشيه طبقة لحمة متساوية مش تخينة أوي.",
        "ادهني العيش من بره بسمنة خفيفة، ولفيه في ورق فويل أو ورق زبدة.",
        "اخبزيه في فرن سخن على 200 درجة 20-25 دقيقة، وقلّبيه في النص عشان يتحمّر من الناحيتين.",
        "قدميه سخن مع طحينة ومخلل وبطاطس محمّرة."
      ],
      steps_en: [
        "Mix minced meat with onion, pepper and spices; knead by hand until uniform.",
        "Chill 30 minutes so flavors meld and the meat firms up.",
        "Open each loaf on one side and spread an even, not-too-thick layer of meat.",
        "Brush the outside with a little ghee and wrap in foil or parchment.",
        "Bake at 200°C for 20–25 minutes, flipping halfway for even browning.",
        "Serve hot with tahini, pickles and fries."
      ],
      tip_ar: "طبقة اللحمة الرفيعة بتستوي أسرع وتخلي العيش مقرمش، التخينة بتخلي العيش طري ومبلول.",
      tip_en: "A thin meat layer cooks faster and keeps the bread crisp; thick layers make it soggy.",
      subs_ar: "ينفع يتعمل في الطاسة على نار هادية مع الضغط عليه بغطا تقيل بدل الفرن.",
      subs_en: "You can pan-cook it on low heat, pressed with a heavy lid, instead of the oven."
    },
    {
      id: "mesaaka", category: "main", photo: img("photo-1565557623262-b51c2513a641"),
      name_ar: "مسقعة", name_en: "Mesaaka (Eggplant Bake)", prep: 25, cook: 40, servings: 5, difficulty: "medium",
      ingredients: [
        { key: "eggplant", ar: "باذنجان رومي", en: "Eggplants", amount: 3, unit: "piece" },
        { key: "potato", ar: "بطاطس شرايح", en: "Sliced potatoes", amount: 2, unit: "piece" },
        { key: "mincedmeat", ar: "لحمة مفرومة معصجة", en: "Seasoned minced meat", amount: 400, unit: "g" },
        { key: "tomato", ar: "طماطم للصلصة", en: "Tomatoes for sauce", amount: 4, unit: "piece" },
        { key: "bellpepper", ar: "فلفل رومي وحامي", en: "Bell & hot peppers", amount: 2, unit: "piece" },
        { key: "garlic", ar: "ثوم", en: "Garlic", amount: 4, unit: "piece" },
        { key: "oil", ar: "زيت للقلي", en: "Oil for frying", amount: 0.5, unit: "cup" },
        { key: "spices", ar: "ملح وكمون وفلفل أسود", en: "Salt, cumin, black pepper", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "قطّعي الباذنجان شرايح، رشّي ملح وسيبيه نص ساعة، وبعدين نشّفيه واقليه لحد ما يدهب.",
        "اقلي شرايح البطاطس والفلفل نص قلية، وصفّيهم على مناديل.",
        "عصّجي اللحمة المفرومة مع بصل وملح وفلفل وبهارات لحد ما تستوي وتتشرب ميتها.",
        "اعملي صلصة طماطم بالثوم والكمون وسيبيها تتسبك شوية.",
        "رصّي في صينية: بطاطس، باذنجان، لحمة، فلفل، وكرري الطبقات، واسقي بالصلصة.",
        "دخّليها فرن سخن 200 درجة 25-30 دقيقة لحد ما الوش يحمّر والصلصة تتقل."
      ],
      steps_en: [
        "Slice eggplant, salt for 30 minutes, pat dry and fry until golden.",
        "Half-fry potato slices and peppers; drain on paper.",
        "Cook minced meat with onion, salt, pepper and spices until its liquid evaporates.",
        "Make a tomato sauce with garlic and cumin; simmer until slightly thick.",
        "Layer in a tray: potato, eggplant, meat, peppers; repeat and pour sauce over.",
        "Bake at 200°C for 25–30 minutes until the top browns and sauce thickens."
      ],
      tip_ar: "تمليح الباذنجان قبل القلي بيطلع المية والمرارة وبيخليه ما يشربش زيت كتير.",
      tip_en: "Salting eggplant before frying removes bitterness and stops it soaking up oil.",
      subs_ar: "نسخة صيامي من غير لحمة بتتعمل بحمص أو عدس، وبرضه طعمها غني جداً.",
      subs_en: "A meatless version with chickpeas or lentils is just as rich."
    },
    {
      id: "shakshuka", category: "main", photo: img("photo-1590412200988-a436970781fa"),
      name_ar: "شكشوكة", name_en: "Shakshuka", prep: 10, cook: 20, servings: 3, difficulty: "easy",
      ingredients: [
        { key: "egg", ar: "بيض", en: "Eggs", amount: 5, unit: "piece" },
        { key: "tomato", ar: "طماطم مكعبات", en: "Diced tomatoes", amount: 4, unit: "piece" },
        { key: "onion", ar: "بصلة مفرومة", en: "Chopped onion", amount: 1, unit: "piece" },
        { key: "bellpepper", ar: "فلفلة رومي", en: "Bell pepper", amount: 1, unit: "piece" },
        { key: "garlic", ar: "ثوم مفروم", en: "Minced garlic", amount: 3, unit: "piece" },
        { key: "oil", ar: "زيت أو سمنة", en: "Oil or ghee", amount: 2, unit: "tbsp" },
        { key: "spices", ar: "ملح وفلفل وكمون وبابريكا", en: "Salt, pepper, cumin, paprika", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "شوّحي البصل في الزيت لحد ما يدبل، وضيفي الفلفل وقلّبي دقيقتين.",
        "ضيفي الثوم والطماطم والبهارات، وسيبي الخليط يتسبك 10 دقايق لحد ما يبقى صوص تقيل.",
        "اعملي حفر صغيرة في الصوص بمعلقة، واكسري بيضة في كل حفرة.",
        "غطّي الطاسة وسيبيها على نار هادية 5-7 دقايق لحد ما البياض يستوي والصفار يفضل سايل شوية.",
        "رشّي ملح وفلفل على البيض، وقدميها سخنة مع عيش بلدي للتغميس."
      ],
      steps_en: [
        "Soften onion in oil, add pepper and cook 2 minutes.",
        "Add garlic, tomatoes and spices; simmer 10 minutes into a thick sauce.",
        "Make small wells in the sauce and crack an egg into each.",
        "Cover and cook on low 5–7 minutes until whites set but yolks stay runny.",
        "Season the eggs and serve hot with baladi bread for dipping."
      ],
      tip_ar: "الصوص لازم يتسبك كويس قبل البيض، لو خفيف البيض هيسيح ومش هيمسك شكله.",
      tip_en: "The sauce must be thick before the eggs go in, or they will spread and lose shape.",
      subs_ar: "ضيفي جبنة قريش أو موتزاريلا على الوش، أو لحمة مفرومة معصجة لنسخة أغنى.",
      subs_en: "Top with crumbled cheese or mozzarella, or add seasoned minced meat for a richer version."
    },
    {
      id: "potatochicken", category: "main", photo: img("photo-1598103442097-8b74394b95c6"),
      name_ar: "بطاطس فرن بالفراخ", name_en: "Oven Potatoes with Chicken", prep: 20, cook: 60, servings: 5, difficulty: "easy",
      ingredients: [
        { key: "chicken", ar: "فرخة مقطعة 8", en: "Chicken cut into 8", amount: 1, unit: "piece" },
        { key: "potato", ar: "بطاطس شرايح تخينة", en: "Thick potato slices", amount: 5, unit: "piece" },
        { key: "onion", ar: "بصل شرايح", en: "Sliced onions", amount: 2, unit: "piece" },
        { key: "tomato", ar: "طماطم مبشورة", en: "Grated tomatoes", amount: 3, unit: "piece" },
        { key: "garlic", ar: "ثوم مفروم", en: "Minced garlic", amount: 4, unit: "piece" },
        { key: "ghee", ar: "سمنة أو زيت", en: "Ghee or oil", amount: 2, unit: "tbsp" },
        { key: "spices", ar: "ملح وفلفل وبابريكا وبهارات فراخ", en: "Salt, pepper, paprika, chicken spices", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "تبّلي الفراخ بملح وفلفل وبابريكا وثوم وبصل مبشور وسيبيها نص ساعة.",
        "اخلطي البطاطس والبصل الشرايح مع الطماطم المبشورة والثوم والبهارات والسمنة.",
        "رصّي البطاطس في صينية، وحطي قطع الفراخ فوقها والجلد لفوق.",
        "ضيفي كبشة مية أو شوربة، غطّي بفويل ودخّلي فرن سخن 200 درجة 40 دقيقة.",
        "شيلي الفويل وسيبيها 20 دقيقة كمان لحد ما الفراخ تحمّر والبطاطس تستوي وتشرب الصوص.",
        "قدميها مع رز أبيض وسلطة خضرا."
      ],
      steps_en: [
        "Season chicken with salt, pepper, paprika, garlic and grated onion; rest 30 minutes.",
        "Toss potatoes and onion slices with grated tomato, garlic, spices and ghee.",
        "Arrange potatoes in a tray and place chicken skin-side up on top.",
        "Add a ladle of water or broth, cover with foil, bake at 200°C for 40 minutes.",
        "Uncover and bake 20 more minutes until chicken browns and potatoes absorb the sauce.",
        "Serve with white rice and green salad."
      ],
      tip_ar: "شرايح البطاطس التخينة ما بتتهريش في الفرن وبتشرب طعم الفراخ والصلصة.",
      tip_en: "Thick potato slices hold their shape and soak up the chicken and sauce flavors.",
      subs_ar: "ضيفي جزر وكوسة مع البطاطس لنسخة خضار مشكلة، أو اعمليها بصدور فراخ لوقت أسرع.",
      subs_en: "Add carrots and zucchini for a mixed-veg version, or use chicken breasts for a faster cook."
    },
    {
      id: "rozkhalta", category: "main", photo: img("photo-1603133872878-684f208fb84b"),
      name_ar: "رز بالخلطة", name_en: "Festive Rice with Nuts (Roz Bel Khalta)", prep: 15, cook: 35, servings: 6, difficulty: "medium",
      ingredients: [
        { key: "rice", ar: "رز مصري أو بسمتي", en: "Egyptian or basmati rice", amount: 3, unit: "cup" },
        { key: "mincedmeat", ar: "لحمة مفرومة أو كبد وقوانص", en: "Minced meat or giblets", amount: 300, unit: "g" },
        { key: "nuts", ar: "مكسرات محمصة وزبيب", en: "Toasted nuts & raisins", amount: 1, unit: "cup" },
        { key: "onion", ar: "بصلة مفرومة", en: "Chopped onion", amount: 1, unit: "piece" },
        { key: "sugar", ar: "سكر للكراميل", en: "Sugar for caramel", amount: 2, unit: "tbsp" },
        { key: "ghee", ar: "سمنة بلدي", en: "Ghee", amount: 3, unit: "tbsp" },
        { key: "spices", ar: "قرفة وملح وفلفل وحبهان", en: "Cinnamon, salt, pepper, cardamom", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "حمّري المكسرات والزبيب في سمنة خفيف وطلّعيهم على جنب.",
        "عصّجي اللحمة المفرومة مع البصل والملح والفلفل والقرفة لحد ما تستوي.",
        "في حلة الرز، كراملي السكر على نار هادية لحد ما يبقى دهبي، وضيفي الشوربة بحذر.",
        "ضيفي الرز المغسول والملح والقرفة، وسيبيه يستوي على نار هادية زي الرز العادي.",
        "بعد ما الرز يستوي، قلّبي نص اللحمة والمكسرات جواه.",
        "قدميه في طبق واسع وزيّني الوش بباقي اللحمة والمكسرات والزبيب."
      ],
      steps_en: [
        "Toast nuts and raisins lightly in ghee; set aside.",
        "Cook minced meat with onion, salt, pepper and cinnamon until done.",
        "In the rice pot, caramelize sugar until golden, then carefully add broth.",
        "Add washed rice, salt and cinnamon; cook on low like regular rice.",
        "Fold half the meat and nuts through the cooked rice.",
        "Serve on a wide platter topped with the rest of the meat, nuts and raisins."
      ],
      tip_ar: "السكر المكرمل بيدي الرز لون دهبي وطعم غني، بس خلي بالك ما يتحرقش عشان ما يمرّرش.",
      tip_en: "Caramelized sugar gives the rice its golden color and depth — don't let it burn or it turns bitter.",
      subs_ar: "ينفع بالكبد والقوانص بدل اللحمة المفرومة، وهو الأصل في العزومات.",
      subs_en: "Chicken livers and gizzards are the classic festive swap for minced meat."
    },
    {
      id: "bamia", category: "main", photo: img("photo-1604908176997-125f25cc6f3d"),
      name_ar: "طاجن بامية باللحمة", name_en: "Okra Tagine with Meat", prep: 20, cook: 75, servings: 5, difficulty: "medium",
      ingredients: [
        { key: "okra", ar: "بامية صغيرة", en: "Small okra", amount: 500, unit: "g" },
        { key: null, ar: "لحمة مكعبات", en: "Beef cubes", amount: 500, unit: "g" },
        { key: "tomato", ar: "طماطم للصلصة", en: "Tomatoes for sauce", amount: 4, unit: "piece" },
        { key: "onion", ar: "بصلة مفرومة", en: "Chopped onion", amount: 1, unit: "piece" },
        { key: "garlic", ar: "ثوم", en: "Garlic", amount: 5, unit: "piece" },
        { key: "lemon", ar: "عصير ليمونة", en: "Lemon juice", amount: 1, unit: "piece" },
        { key: "spices", ar: "ملح وفلفل وكزبرة ناشفة", en: "Salt, pepper, ground coriander", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "شوّحي اللحمة في سمنة لحد ما تاخد لون، ضيفي البصل وقلّبي، وبعدين مية وسيبيها تستوي نص سوا.",
        "قمّعي البامية من غير ما تفتحيها، واغسليها ونشّفيها كويس.",
        "شوّحي البامية في معلقة سمنة مع ثوم وكزبرة دقيقتين عشان ما تعملش خيوط كتير.",
        "ضيفي البامية على اللحمة مع عصير الطماطم وعصير الليمون والملح والفلفل.",
        "انقلي الكل لطاجن فخار ودخّليه فرن سخن 200 درجة 30 دقيقة لحد ما يتسبك.",
        "قدميه سخن مع رز أبيض بالشعرية."
      ],
      steps_en: [
        "Brown the meat in ghee, add onion, then water and cook until half done.",
        "Trim okra tops without opening them; wash and dry well.",
        "Sauté okra 2 minutes in ghee with garlic and coriander to reduce sliminess.",
        "Add okra to the meat with tomato juice, lemon juice, salt and pepper.",
        "Transfer to a clay tagine and bake at 200°C for 30 minutes until rich and thick.",
        "Serve hot with vermicelli rice."
      ],
      tip_ar: "عصير الليمون وتشويح البامية قبل الصلصة بيقللوا الخيوط اللزجة وبيحافظوا على لونها الأخضر.",
      tip_en: "Lemon juice and pre-sautéing the okra reduce sliminess and keep its green color.",
      subs_ar: "تنفع بالفراخ بدل اللحمة، والبامية المجمدة بديل عملي طول السنة.",
      subs_en: "Chicken works instead of beef, and frozen okra is a practical year-round option."
    },
    {
      id: "kebda", category: "main", photo: img("photo-1600891964092-4316c288032e"),
      name_ar: "كبدة إسكندراني", name_en: "Alexandrian Liver", prep: 15, cook: 15, servings: 3, difficulty: "easy",
      ingredients: [
        { key: "liver", ar: "كبدة شرايح رفيعة", en: "Thinly sliced liver", amount: 500, unit: "g" },
        { key: "bellpepper", ar: "فلفل رومي وحامي شرايح", en: "Sliced bell & hot peppers", amount: 3, unit: "piece" },
        { key: "garlic", ar: "ثوم مفروم كتير", en: "Plenty of minced garlic", amount: 8, unit: "piece" },
        { key: "lemon", ar: "عصير ليمون", en: "Lemon juice", amount: 2, unit: "piece" },
        { key: "oil", ar: "زيت", en: "Oil", amount: 3, unit: "tbsp" },
        { key: "spices", ar: "كمون وملح وشطة وخل", en: "Cumin, salt, chili, vinegar", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "تبّلي الكبدة بثوم وكمون وخل وليمون وملح وشطة، وسيبيها 15 دقيقة بس (أكتر من كده بتنشّف).",
        "سخّني الزيت في طاسة واسعة على نار عالية جداً لحد ما يبقى سخن أوي.",
        "نزّلي الكبدة على دفعات وقلّبي بسرعة دقيقتين تلاتة لحد ما لونها يتغير وتاخد تحميرة خفيفة.",
        "ضيفي الفلفل الشرايح وقلّبي دقيقتين كمان لحد ما يدبل بس يفضل مقرمش شوية.",
        "اطفي النار وضيفي عصير الليمون، وقدميها فوراً في عيش فينو مع طحينة."
      ],
      steps_en: [
        "Marinate liver with garlic, cumin, vinegar, lemon, salt and chili for just 15 minutes (longer toughens it).",
        "Heat oil in a wide pan over very high heat until smoking hot.",
        "Add liver in batches, tossing 2–3 minutes until it changes color with light browning.",
        "Add sliced peppers and toss 2 more minutes until softened but still crisp.",
        "Off heat, add lemon juice and serve immediately in fino bread with tahini."
      ],
      tip_ar: "النار العالية والوقت القصير هما سر الكبدة الطرية؛ لو قعدت على النار هتنشّف وتبقى مطاطية.",
      tip_en: "High heat and short cooking keep liver tender; overcooking makes it rubbery.",
      subs_ar: "نفس الطريقة تنفع للسجق والقلوب، بس السجق بيحتاج وقت أطول شوية.",
      subs_en: "The same method works for sausage and hearts; sausage needs a little longer."
    },
    {
      id: "fish", category: "main", photo: img("photo-1519708227418-c8fd9a32b7a2"),
      name_ar: "سمك مقلي", name_en: "Fried Fish", prep: 20, cook: 20, servings: 4, difficulty: "easy",
      ingredients: [
        { key: "fish", ar: "سمك بلطي أو بوري", en: "Tilapia or mullet", amount: 4, unit: "piece" },
        { key: "flour", ar: "دقيق للتغليف", en: "Flour for coating", amount: 1, unit: "cup" },
        { key: "garlic", ar: "ثوم مفروم", en: "Minced garlic", amount: 6, unit: "piece" },
        { key: "lemon", ar: "ليمون", en: "Lemons", amount: 2, unit: "piece" },
        { key: "oil", ar: "زيت للقلي", en: "Oil for frying", amount: 1, unit: "cup" },
        { key: "spices", ar: "كمون وملح وشطة وكزبرة", en: "Cumin, salt, chili, coriander", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "نضّفي السمك واعملي شقوق في الجنبين، وتبّليه بثوم وليمون وكمون وملح وشطة من جوه وبره.",
        "سيبيه في التتبيلة نص ساعة، وبعدين صفّيه كويس من أي سوائل.",
        "غلّفي كل سمكة بدقيق متبل بملح وكمون وبابريكا، ونفّضي الدقيق الزيادة.",
        "سخّني الزيت على نار متوسطة عالية، واقلي السمك 5 دقايق لكل جنب من غير ما تحركيه في الأول.",
        "طلّعيه على شبكة أو مناديل، ورشّي عصير ليمون وهو سخن.",
        "قدميه مع رز صيادية وسلطة طحينة وبابا غنوج."
      ],
      steps_en: [
        "Clean the fish, score both sides, and season inside and out with garlic, lemon, cumin, salt and chili.",
        "Marinate 30 minutes, then drain all liquid well.",
        "Coat each fish in flour seasoned with salt, cumin and paprika; shake off excess.",
        "Heat oil over medium-high and fry 5 minutes per side without moving it at first.",
        "Drain on a rack or paper and squeeze lemon over while hot.",
        "Serve with sayadiya rice, tahini salad and baba ghanoug."
      ],
      tip_ar: "تنشيف السمك كويس قبل الدقيق بيخلي القشرة مقرمشة وما تقعش في الزيت.",
      tip_en: "Drying the fish well before flouring keeps the crust crisp and attached.",
      subs_ar: "ينفع يتعمل في الفرن بمعلقة زيت واحدة لنسخة أخف، بس القلي أطعم.",
      subs_en: "It can be oven-baked with a spoon of oil for a lighter version, but frying tastes best."
    },
    {
      id: "grilledchicken", category: "main", photo: img("photo-1532550907401-a500c9a57435"),
      name_ar: "فراخ مشوية", name_en: "Grilled Chicken", prep: 20, cook: 45, servings: 4, difficulty: "medium",
      ingredients: [
        { key: "chicken", ar: "فرخة كاملة مفتوحة", en: "Whole chicken, butterflied", amount: 1, unit: "piece" },
        { key: "yogurt", ar: "زبادي", en: "Yogurt", amount: 0.5, unit: "cup" },
        { key: "onion", ar: "بصلة مبشورة", en: "Grated onion", amount: 1, unit: "piece" },
        { key: "garlic", ar: "ثوم مفروم", en: "Minced garlic", amount: 5, unit: "piece" },
        { key: "lemon", ar: "عصير ليمونة", en: "Lemon juice", amount: 1, unit: "piece" },
        { key: "oil", ar: "زيت", en: "Oil", amount: 2, unit: "tbsp" },
        { key: "spices", ar: "بابريكا وبهارات فراخ وملح وفلفل", en: "Paprika, chicken spices, salt, pepper", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "افتحي الفرخة من الضهر وافرديها، واعملي شقوق في الصدر والورك.",
        "اخلطي الزبادي والبصل المبشور والثوم والليمون والزيت والبهارات، وادهني الفرخة كويس من كل ناحية.",
        "سيبيها في التتبيلة ساعتين على الأقل، والأحسن ليلة كاملة.",
        "اشويها على شبكة فرن سخن 200 درجة أو على الفحم، وقلّبيها كل ربع ساعة وادهنيها من التتبيلة.",
        "اتأكدي من السوا: العصارة اللي طالعة من الورك لازم تبقى صافية مش وردية.",
        "سيبيها ترتاح 10 دقايق قبل التقطيع، وقدميها مع رز وسلطة وطحينة."
      ],
      steps_en: [
        "Butterfly the chicken and make slits in the breast and thighs.",
        "Mix yogurt, grated onion, garlic, lemon, oil and spices; coat the chicken all over.",
        "Marinate at least 2 hours, ideally overnight.",
        "Grill on a rack at 200°C or over charcoal, turning every 15 minutes and basting.",
        "Check doneness: juices from the thigh should run clear, not pink.",
        "Rest 10 minutes before carving; serve with rice, salad and tahini."
      ],
      tip_ar: "الزبادي في التتبيلة بيطرّي الفراخ وبيحميها من النشفان على الشواية.",
      tip_en: "Yogurt in the marinade tenderizes the chicken and protects it from drying on the grill.",
      subs_ar: "نفس التتبيلة ممتازة لصدور الفراخ والشيش طاووق، بس وقت الشوي بيقل.",
      subs_en: "The same marinade is great for breasts and shish tawook, with shorter grilling time."
    },
    {
      id: "bashamel", category: "main", photo: img("photo-1621996346565-e3dbc646d9a9"),
      name_ar: "مكرونة بشاميل", name_en: "Pasta Béchamel Bake", prep: 25, cook: 45, servings: 6, difficulty: "medium",
      ingredients: [
        { key: "pasta", ar: "مكرونة قلم", en: "Penne pasta", amount: 500, unit: "g" },
        { key: "mincedmeat", ar: "لحمة مفرومة معصجة", en: "Seasoned minced meat", amount: 400, unit: "g" },
        { key: "milk", ar: "لبن للبشاميل", en: "Milk for béchamel", amount: 1, unit: "l" },
        { key: "flour", ar: "دقيق", en: "Flour", amount: 4, unit: "tbsp" },
        { key: "butter", ar: "زبدة", en: "Butter", amount: 4, unit: "tbsp" },
        { key: "egg", ar: "بيضة لوش البشاميل", en: "Egg for the top", amount: 1, unit: "piece" },
        { key: "spices", ar: "ملح وفلفل وجوزة الطيب", en: "Salt, pepper, nutmeg", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "اسلقي المكرونة نص سوا بس (أقل من وقت العلبة بدقيقتين) عشان هتكمل في الفرن.",
        "عصّجي اللحمة المفرومة مع بصل وملح وفلفل وبهارات لحد ما تستوي وتتشرب ميتها.",
        "البشاميل: دوّبي الزبدة، ضيفي الدقيق وقلّبي دقيقتين، وبعدين اللبن بالتدريج مع التقليب المستمر لحد ما يتقل.",
        "تبّلي البشاميل بملح وفلفل وجوزة الطيب، واخلطي نصه مع المكرونة.",
        "رصّي في صينية: نص المكرونة، اللحمة، باقي المكرونة، وباقي البشاميل على الوش مع البيضة المخفوقة.",
        "اخبزي في فرن 200 درجة 30-35 دقيقة لحد ما الوش يبقى دهبي، وسيبيها ترتاح 10 دقايق قبل التقطيع."
      ],
      steps_en: [
        "Boil pasta 2 minutes less than the packet time — it finishes in the oven.",
        "Cook minced meat with onion, salt, pepper and spices until its liquid evaporates.",
        "Béchamel: melt butter, stir in flour 2 minutes, then add milk gradually, whisking until thick.",
        "Season with salt, pepper and nutmeg; mix half through the pasta.",
        "Layer: half the pasta, meat, rest of pasta, remaining béchamel with beaten egg on top.",
        "Bake at 200°C for 30–35 minutes until golden; rest 10 minutes before slicing."
      ],
      tip_ar: "راحة الصينية بعد الفرن بتخلي القطع متماسكة وما تتفككش وهي بتتقدم.",
      tip_en: "Resting the tray after baking keeps slices neat and firm when serving.",
      subs_ar: "ممكن تضيفي جبنة موتزاريلا على الوش، أو تعمليها بالفراخ بدل اللحمة.",
      subs_en: "Add mozzarella on top, or swap the meat for chicken."
    },
    {
      id: "alfredo", category: "main", photo: img("photo-1551183053-bf91a1d81141"),
      name_ar: "مكرونة ألفريدو", name_en: "Chicken Alfredo Pasta", prep: 15, cook: 20, servings: 4, difficulty: "easy",
      ingredients: [
        { key: "pasta", ar: "مكرونة فيتوتشيني أو قلم", en: "Fettuccine or penne", amount: 400, unit: "g" },
        { key: "chicken", ar: "صدور فراخ مكعبات", en: "Chicken breast cubes", amount: 400, unit: "g" },
        { key: "cream", ar: "كريمة طبخ", en: "Cooking cream", amount: 1, unit: "cup" },
        { key: "cheese", ar: "جبنة بارميزان مبشورة", en: "Grated parmesan", amount: 0.5, unit: "cup" },
        { key: "garlic", ar: "ثوم مفروم", en: "Minced garlic", amount: 3, unit: "piece" },
        { key: "butter", ar: "زبدة", en: "Butter", amount: 2, unit: "tbsp" },
        { key: "spices", ar: "ملح وفلفل أسود وأوريجانو", en: "Salt, black pepper, oregano", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "اسلقي المكرونة في مية وملح، واحتفظي بكوباية من مية السلق قبل ما تصفيها.",
        "تبّلي الفراخ بملح وفلفل وبابريكا، وشوّحيها في زبدة لحد ما تستوي وتاخد لون، وطلّعيها على جنب.",
        "في نفس الطاسة شوّحي الثوم ثواني، ضيفي الكريمة وسيبيها تغلي غلوة هادية.",
        "ضيفي البارميزان وقلّبي لحد ما يدوب، وظبطي القوام بمية سلق المكرونة.",
        "رجّعي الفراخ والمكرونة على الصوص وقلّبي دقيقتين لحد ما كله يتغلف.",
        "قدميها فوراً مع رشة بارميزان وفلفل أسود على الوش."
      ],
      steps_en: [
        "Boil pasta in salted water; save a cup of the cooking water before draining.",
        "Season chicken with salt, pepper and paprika; sauté in butter until cooked and golden, then set aside.",
        "In the same pan, sizzle garlic briefly, add cream and bring to a gentle simmer.",
        "Stir in parmesan until melted; adjust thickness with pasta water.",
        "Return chicken and pasta to the sauce and toss 2 minutes until coated.",
        "Serve immediately with extra parmesan and black pepper."
      ],
      tip_ar: "مية سلق المكرونة فيها نشا بيربط الصوص وبيخليه كريمي ويلزق في المكرونة.",
      tip_en: "Starchy pasta water binds the sauce and makes it cling to the pasta.",
      subs_ar: "بديل الكريمة: لبن مع معلقة دقيق أو قشطة، وينفع تضيفي مشروم أو بروكلي.",
      subs_en: "Cream substitute: milk thickened with a spoon of flour, or clotted cream. Mushrooms or broccoli fit well."
    },
    {
      id: "pizza", category: "main", photo: img("photo-1513104890138-7c749659a591"),
      name_ar: "بيتزا مارجريتا", name_en: "Margherita Pizza", prep: 25, cook: 15, servings: 4, difficulty: "medium",
      ingredients: [
        { key: "flour", ar: "دقيق", en: "Flour", amount: 3, unit: "cup" },
        { key: null, ar: "خميرة فورية", en: "Instant yeast", amount: 1, unit: "tbsp" },
        { key: "tomato", ar: "طماطم للصلصة", en: "Tomatoes for sauce", amount: 3, unit: "piece" },
        { key: "cheese", ar: "جبنة موتزاريلا", en: "Mozzarella", amount: 2, unit: "cup" },
        { key: "oil", ar: "زيت زيتون", en: "Olive oil", amount: 2, unit: "tbsp" },
        { key: "sugar", ar: "سكر", en: "Sugar", amount: 1, unit: "tsp" },
        { key: "spices", ar: "ملح وأوريجانو وريحان", en: "Salt, oregano, basil", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "دوّبي الخميرة والسكر في كوباية مية دافية وسيبيها 10 دقايق لحد ما ترغى.",
        "اعجني الدقيق مع الملح والزيت والخميرة 8 دقايق لحد ما العجينة تبقى ناعمة ومطاطية.",
        "غطّي العجينة وسيبيها تخمر ساعة لحد ما تتضاعف.",
        "الصلصة: اطبخي الطماطم مع ثوم وملح وأوريجانو لحد ما تتقل، وسيبيها تبرد.",
        "افردي العجينة على صينية مدهونة، حطي الصلصة والموتزاريلا وريحان.",
        "اخبزي في أعلى حرارة فرن (240-250) 10-12 دقيقة لحد ما الجبنة تسيح والأطراف تحمّر."
      ],
      steps_en: [
        "Dissolve yeast and sugar in a cup of warm water; rest 10 minutes until foamy.",
        "Knead flour with salt, oil and yeast 8 minutes until smooth and elastic.",
        "Cover and proof 1 hour until doubled.",
        "Sauce: cook tomatoes with garlic, salt and oregano until thick; let cool.",
        "Stretch dough on an oiled tray; top with sauce, mozzarella and basil.",
        "Bake at your oven's hottest (240–250°C) 10–12 minutes until cheese melts and edges brown."
      ],
      tip_ar: "الفرن السخن أوي هو سر قاعدة البيتزا المقرمشة؛ سخّني الصينية مع الفرن قبل ما تحطي العجينة.",
      tip_en: "A very hot oven is the secret to a crisp base — preheat the tray with the oven.",
      subs_ar: "ضيفي أي إضافات تحبيها: فراخ، لحمة مفرومة، خضار، أو جبن مشكلة.",
      subs_en: "Add any toppings you like: chicken, minced meat, vegetables, or mixed cheeses."
    },
    {
      id: "omali", category: "dessert", photo: img("photo-1488477181946-6428a0291777"),
      name_ar: "أم علي", name_en: "Om Ali (Bread Pudding)", prep: 15, cook: 25, servings: 6, difficulty: "easy",
      ingredients: [
        { key: null, ar: "جلاش أو عيش فينو محمّص", en: "Toasted phyllo or bread", amount: 250, unit: "g" },
        { key: "milk", ar: "لبن", en: "Milk", amount: 1, unit: "l" },
        { key: "cream", ar: "قشطة بلدي", en: "Clotted cream", amount: 0.5, unit: "cup" },
        { key: "sugar", ar: "سكر", en: "Sugar", amount: 0.75, unit: "cup" },
        { key: "nuts", ar: "مكسرات وزبيب وجوز هند", en: "Nuts, raisins, coconut", amount: 1, unit: "cup" },
        { key: "butter", ar: "زبدة أو سمنة", en: "Butter or ghee", amount: 2, unit: "tbsp" }
      ],
      steps_ar: [
        "كسّري الجلاش أو العيش المحمّص قطع متوسطة وحطيه في طاجن فرن.",
        "رشّي المكسرات والزبيب وجوز الهند بين طبقات الجلاش.",
        "اغلي اللبن مع السكر والزبدة، واسقي بيه الجلاش لحد ما يغطيه.",
        "وزّعي القشطة على الوش بمعلقة عشان تعمل طبقة دهبية.",
        "دخّلي الطاجن فرن سخن 200 درجة 20-25 دقيقة لحد ما الوش يحمّر ويبقبق.",
        "قدميها سخنة، وممكن ترشّي مكسرات إضافية على الوش."
      ],
      steps_en: [
        "Break toasted phyllo or bread into medium pieces in an oven dish.",
        "Scatter nuts, raisins and coconut between the layers.",
        "Boil milk with sugar and butter; pour over until covered.",
        "Dot the top with clotted cream for a golden crust.",
        "Bake at 200°C for 20–25 minutes until bubbling and golden.",
        "Serve hot, with extra nuts on top if you like."
      ],
      tip_ar: "اللبن لازم يكون سخن وهو بيتحط على الجلاش عشان يتشرب كويس وما يبقاش ناشف من النص.",
      tip_en: "Pour the milk on hot so the pastry absorbs it evenly and stays moist in the middle.",
      subs_ar: "ينفع بكرواسون بايت أو رقاق، ولو مفيش قشطة استخدمي كريمة خفق.",
      subs_en: "Stale croissants or roqaq work; whipped cream can replace clotted cream."
    },
    {
      id: "kunafa", category: "dessert", photo: img("photo-1558961363-fa8fdf82db35"),
      name_ar: "كنافة بالقشطة", name_en: "Kunafa with Cream", prep: 25, cook: 30, servings: 8, difficulty: "medium",
      ingredients: [
        { key: null, ar: "كنافة شعر", en: "Shredded kunafa pastry", amount: 500, unit: "g" },
        { key: "ghee", ar: "سمنة بلدي سايحة", en: "Melted ghee", amount: 1, unit: "cup" },
        { key: "milk", ar: "لبن للحشو", en: "Milk for filling", amount: 2, unit: "cup" },
        { key: null, ar: "نشا", en: "Cornstarch", amount: 3, unit: "tbsp" },
        { key: "sugar", ar: "سكر للشربات", en: "Sugar for syrup", amount: 2, unit: "cup" },
        { key: "cream", ar: "قشطة", en: "Clotted cream", amount: 0.5, unit: "cup" },
        { key: "nuts", ar: "فستق للتزيين", en: "Pistachios to garnish", amount: 0.25, unit: "cup" }
      ],
      steps_ar: [
        "الشربات: اغلي السكر مع كوباية مية وعصرة ليمون 8 دقايق، وسيبيه يبرد تماماً.",
        "الحشو: دوبي النشا في اللبن البارد، واغليه مع التقليب لحد ما يتقل، وضيفي القشطة وسيبيه يبرد.",
        "فتتي الكنافة بإيدك وقلّبيها مع السمنة السايحة لحد ما كل شعرها يتغطى.",
        "افردي نص الكنافة في صينية مدهونة واضغطي كويس، وبعدين الحشو، وبعدين باقي الكنافة.",
        "اخبزي في فرن 180 درجة 25-30 دقيقة لحد ما تبقى دهبية، واقلبيها على صينية تانية لو حابة الوشين دهبي.",
        "اسقيها بالشربات البارد وهي سخنة، وزيّني بالفستق وقدميها دافية."
      ],
      steps_en: [
        "Syrup: boil sugar with 1 cup water and a squeeze of lemon 8 minutes; cool completely.",
        "Filling: dissolve cornstarch in cold milk, boil while stirring until thick, add cream and cool.",
        "Shred the kunafa by hand and toss with melted ghee until every strand is coated.",
        "Press half into a greased tray, spread filling, then the rest of the kunafa.",
        "Bake at 180°C for 25–30 minutes until golden; flip for two golden sides if you like.",
        "Pour cold syrup over the hot kunafa, garnish with pistachios and serve warm."
      ],
      tip_ar: "الشربات البارد على الكنافة السخنة بيخليها مقرمشة ومتشربة من غير ما تعجّن.",
      tip_en: "Cold syrup on hot kunafa keeps it crisp while it soaks up the sweetness.",
      subs_ar: "الحشو ينفع جبنة عكاوي منقوعة أو مكسرات، وكلها أطعم من بعض.",
      subs_en: "Soaked akkawi cheese or a nut filling are equally delicious alternatives."
    },
    {
      id: "basbousa", category: "dessert", photo: img("photo-1565958011703-44f9829ba187"),
      name_ar: "بسبوسة", name_en: "Basbousa (Semolina Cake)", prep: 15, cook: 35, servings: 8, difficulty: "easy",
      ingredients: [
        { key: null, ar: "سميد بسبوسة", en: "Semolina", amount: 2, unit: "cup" },
        { key: "sugar", ar: "سكر", en: "Sugar", amount: 1, unit: "cup" },
        { key: "yogurt", ar: "زبادي", en: "Yogurt", amount: 1, unit: "cup" },
        { key: "ghee", ar: "سمنة سايحة", en: "Melted ghee", amount: 0.5, unit: "cup" },
        { key: null, ar: "جوز هند مبشور", en: "Shredded coconut", amount: 0.5, unit: "cup" },
        { key: "nuts", ar: "لوز أو بندق للتزيين", en: "Almonds to garnish", amount: 0.25, unit: "cup" }
      ],
      steps_ar: [
        "الشربات: اغلي كوباية سكر مع كوباية مية وعصرة ليمون 8 دقايق وسيبيه يبرد.",
        "اخلطي السميد والسكر وجوز الهند، وضيفي السمنة وقلّبي لحد ما السميد يتشربها.",
        "ضيفي الزبادي وقلّبي خفيف من غير عجن كتير عشان ما تنشّفش.",
        "افردي الخليط في صينية مدهونة، قطّعيها مربعات وحطي لوزة على كل مربع.",
        "اخبزي في فرن 180 درجة 30-35 دقيقة لحد ما تبقى دهبية.",
        "اسقيها بالشربات البارد وهي سخنة، وسيبيها تتشرب ربع ساعة قبل التقديم."
      ],
      steps_en: [
        "Syrup: boil 1 cup sugar with 1 cup water and lemon 8 minutes; let cool.",
        "Mix semolina, sugar and coconut; stir in ghee until absorbed.",
        "Add yogurt and mix gently — overmixing makes it dense.",
        "Spread in a greased tray, score into squares and top each with an almond.",
        "Bake at 180°C for 30–35 minutes until golden.",
        "Pour cold syrup over the hot cake; rest 15 minutes before serving."
      ],
      tip_ar: "ما تعجنيش البسبوسة كتير؛ التقليب الخفيف بيخليها طرية وبتدوب في البق.",
      tip_en: "Don't overmix basbousa — gentle stirring keeps it tender and melt-in-the-mouth.",
      subs_ar: "ممكن تحشيها قشطة في النص، أو تضيفي معلقة عسل على الشربات لطعم أغنى.",
      subs_en: "Fill the middle with cream, or add a spoon of honey to the syrup for richness."
    },
    {
      id: "mahalabia", category: "dessert", photo: img("photo-1551024506-0bccd828d307"),
      name_ar: "مهلبية", name_en: "Mahalabia (Milk Pudding)", prep: 5, cook: 15, servings: 6, difficulty: "easy",
      ingredients: [
        { key: "milk", ar: "لبن", en: "Milk", amount: 1, unit: "l" },
        { key: null, ar: "نشا", en: "Cornstarch", amount: 4, unit: "tbsp" },
        { key: "sugar", ar: "سكر", en: "Sugar", amount: 0.5, unit: "cup" },
        { key: "cream", ar: "قشطة أو كريمة", en: "Cream", amount: 0.25, unit: "cup" },
        { key: "nuts", ar: "فستق وجوز هند للتزيين", en: "Pistachios & coconut", amount: 0.25, unit: "cup" },
        { key: "spices", ar: "فانيليا أو ماء ورد", en: "Vanilla or rose water", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "دوبي النشا في كوباية لبن باردة لحد ما يختفي تماماً من غير كتل.",
        "سخّني باقي اللبن مع السكر على نار متوسطة لحد ما يقرب يغلي.",
        "ضيفي خليط النشا بالتدريج وانتِ بتقلّبي بمضرب سلك باستمرار.",
        "سيبيها تغلي غلوة واحدة مع التقليب لحد ما تتقل وتبقى كريمية.",
        "اطفي النار وضيفي الفانيليا أو ماء الورد والقشطة وقلّبي.",
        "صبيها في كاسات وسيبيها تبرد، وبعدين في التلاجة ساعتين وزيّني بالمكسرات."
      ],
      steps_en: [
        "Dissolve cornstarch in a cup of cold milk until completely smooth.",
        "Heat the rest of the milk with sugar until almost boiling.",
        "Whisk in the cornstarch mixture gradually, stirring constantly.",
        "Bring to one boil, stirring, until thick and creamy.",
        "Off heat, stir in vanilla or rose water and the cream.",
        "Pour into cups, cool, chill 2 hours, and garnish with nuts."
      ],
      tip_ar: "تدويب النشا في لبن بارد قبل ما يتحط على النار بيمنع الكتل نهائياً.",
      tip_en: "Dissolving cornstarch in cold milk first prevents lumps completely.",
      subs_ar: "ضيفي كاكاو لمهلبية شوكولاتة، أو طبقة جيلي أو فواكه على الوش.",
      subs_en: "Add cocoa for chocolate mahalabia, or top with jelly or fruit."
    },
    {
      id: "rozbelaban", category: "dessert", photo: img("photo-1488900128323-21503983a07e"),
      name_ar: "رز بلبن", name_en: "Rice Pudding (Roz Belaban)", prep: 5, cook: 40, servings: 6, difficulty: "easy",
      ingredients: [
        { key: "rice", ar: "رز مصري", en: "Egyptian rice", amount: 0.5, unit: "cup" },
        { key: "milk", ar: "لبن كامل الدسم", en: "Whole milk", amount: 1, unit: "l" },
        { key: "sugar", ar: "سكر", en: "Sugar", amount: 0.5, unit: "cup" },
        { key: "cream", ar: "قشطة بلدي", en: "Clotted cream", amount: 0.25, unit: "cup" },
        { key: "nuts", ar: "مكسرات وقرفة للتزيين", en: "Nuts & cinnamon", amount: 0.25, unit: "cup" },
        { key: "spices", ar: "فانيليا", en: "Vanilla", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "اغسلي الرز واسلقيه في كوبايتين مية لحد ما يستوي ويشرب المية.",
        "ضيفي اللبن على الرز وسيبيه على نار هادية مع التقليب كل شوية عشان ما يلزقش.",
        "سيبيه 25-30 دقيقة لحد ما الرز يطرى جداً واللبن يتقل من نشا الرز.",
        "ضيفي السكر والفانيليا والقشطة وقلّبي، واغلي غلوة واحدة بس.",
        "صبيه في كاسات أو طواجن صغيرة، ولو عايزاه فرن دخليه تحت الشواية ياخد وش دهبي.",
        "قدميه ساقع أو دافي مع مكسرات وقرفة على الوش."
      ],
      steps_en: [
        "Wash rice and boil in 2 cups of water until tender and water is absorbed.",
        "Add milk and cook on low, stirring often so it doesn't stick.",
        "Simmer 25–30 minutes until rice is very soft and milk thickens from its starch.",
        "Stir in sugar, vanilla and cream; bring to one boil.",
        "Pour into cups or small tagines; broil briefly for a golden top if you like.",
        "Serve cold or warm with nuts and cinnamon."
      ],
      tip_ar: "نشا الرز الطبيعي هو اللي بيتقّل الرز بلبن، فما تحتاجيش نشا إضافي لو اديتيه وقته.",
      tip_en: "The rice's own starch thickens the pudding — no extra cornstarch needed if you give it time.",
      subs_ar: "نسخة الفرن بالوش الدهبي أشهر، وممكن تضيفي آيس كريم على الوش وهو سخن.",
      subs_en: "The oven version with a golden top is famous; a scoop of ice cream on top is lovely."
    },
    {
      id: "qatayef", category: "dessert", photo: img("photo-1567620905732-2d1ec7ab7445"),
      name_ar: "قطايف", name_en: "Qatayef", prep: 30, cook: 20, servings: 6, difficulty: "medium",
      ingredients: [
        { key: "flour", ar: "دقيق", en: "Flour", amount: 2, unit: "cup" },
        { key: null, ar: "سميد ناعم", en: "Fine semolina", amount: 0.5, unit: "cup" },
        { key: "sugar", ar: "سكر (للعجينة والشربات)", en: "Sugar (batter & syrup)", amount: 1.5, unit: "cup" },
        { key: "nuts", ar: "مكسرات وزبيب وجوز هند للحشو", en: "Nuts, raisins, coconut filling", amount: 1, unit: "cup" },
        { key: null, ar: "خميرة فورية وبيكنج بودر", en: "Instant yeast & baking powder", amount: 1, unit: "tbsp" },
        { key: "oil", ar: "زيت للقلي", en: "Oil for frying", amount: 1, unit: "cup" }
      ],
      steps_ar: [
        "اخلطي الدقيق والسميد والسكر والخميرة والبيكنج بودر مع مية دافية لحد ما تبقى عجينة سايلة زي البان كيك.",
        "سيبي العجينة ترتاح نص ساعة لحد ما تعمل فقاعات على الوش.",
        "صبي كبشات صغيرة على طاسة سخنة من غير زيت، وسيبيها لحد ما الوش ينشف ويعمل ثقوب، من غير ما تقلبيها.",
        "طلّعي القطايف على فوطة وغطّيها عشان تفضل طرية وقابلة للقفل.",
        "احشي كل واحدة بمكسرات وزبيب وجوز هند وقرفة، واقفلي الأطراف كويس بصباعك.",
        "اقليها في زيت سخن لحد ما تبقى دهبية، واسقيها بشربات بارد تقيل وقدميها."
      ],
      steps_en: [
        "Whisk flour, semolina, sugar, yeast and baking powder with warm water into a pancake-like batter.",
        "Rest 30 minutes until bubbles appear on the surface.",
        "Pour small ladles onto a hot dry pan; cook until the top dries with holes — don't flip.",
        "Place on a towel and cover so they stay soft and sealable.",
        "Fill with nuts, raisins, coconut and cinnamon; pinch edges shut firmly.",
        "Fry in hot oil until golden, soak in cold thick syrup and serve."
      ],
      tip_ar: "القطايف بتتقلي من ناحية واحدة على الطاسة، والوش اللي فيه ثقوب هو اللي بيقفل على الحشو.",
      tip_en: "Qatayef cook on one side only; the bubbly side is the one that seals around the filling.",
      subs_ar: "حشو القشطة أو الجبنة العكاوي بدائل مشهورة، وممكن تتاكل نية بالقشطة والعسل.",
      subs_en: "Cream or akkawi cheese fillings are classics; they can also be eaten raw with cream and honey."
    },
    {
      id: "chococake", category: "dessert", photo: img("photo-1606313564200-e75d5e30476c"),
      name_ar: "كيكة شوكولاتة", name_en: "Chocolate Cake", prep: 20, cook: 35, servings: 8, difficulty: "easy",
      ingredients: [
        { key: "flour", ar: "دقيق", en: "Flour", amount: 2, unit: "cup" },
        { key: "sugar", ar: "سكر", en: "Sugar", amount: 1.5, unit: "cup" },
        { key: null, ar: "كاكاو خام", en: "Cocoa powder", amount: 0.75, unit: "cup" },
        { key: "egg", ar: "بيض", en: "Eggs", amount: 3, unit: "piece" },
        { key: "milk", ar: "لبن", en: "Milk", amount: 1, unit: "cup" },
        { key: "oil", ar: "زيت", en: "Oil", amount: 0.5, unit: "cup" },
        { key: null, ar: "بيكنج بودر وفانيليا", en: "Baking powder & vanilla", amount: 1, unit: "tbsp" }
      ],
      steps_ar: [
        "سخّني الفرن على 180 درجة وادهني صينية كيك زيت ورشّي دقيق.",
        "اخلطي المكونات الجافة: الدقيق والسكر والكاكاو والبيكنج بودر ورشة ملح.",
        "ضيفي البيض واللبن والزيت والفانيليا واضربي لحد ما الخليط يتجانس من غير كتل.",
        "ضيفي نص كوباية مية سخنة وقلّبي؛ الخليط هيبقى خفيف وده طبيعي وبيخلي الكيكة طرية.",
        "صبي في الصينية واخبزي 30-35 دقيقة، واختبري بعود خشب يطلع نضيف.",
        "سيبيها تبرد 10 دقايق قبل ما تقلبيها، وزيّني بصوص شوكولاتة أو سكر بودرة."
      ],
      steps_en: [
        "Heat oven to 180°C; grease and flour a cake pan.",
        "Mix dry ingredients: flour, sugar, cocoa, baking powder and a pinch of salt.",
        "Add eggs, milk, oil and vanilla; beat until smooth.",
        "Stir in half a cup of hot water — the batter will be thin, which keeps the cake moist.",
        "Pour into the pan and bake 30–35 minutes; a skewer should come out clean.",
        "Cool 10 minutes before turning out; top with chocolate sauce or powdered sugar."
      ],
      tip_ar: "المية السخنة في الآخر بتفعّل الكاكاو وتخلي طعم الشوكولاتة أعمق والكيكة أطرى.",
      tip_en: "Hot water at the end blooms the cocoa, deepening flavor and keeping the cake moist.",
      subs_ar: "بديل الزيت زبدة سايحة لطعم أغنى، وضيفي قطع شوكولاتة في الخليط لمفاجأة حلوة.",
      subs_en: "Melted butter can replace oil for richness; chocolate chips inside are a sweet surprise."
    },
    {
      id: "lentilsoup", category: "soup", photo: img("photo-1547592166-23ac45744acd"),
      name_ar: "شوربة عدس", name_en: "Lentil Soup", prep: 10, cook: 35, servings: 5, difficulty: "easy",
      ingredients: [
        { key: "lentils", ar: "عدس أصفر", en: "Yellow lentils", amount: 2, unit: "cup" },
        { key: "carrot", ar: "جزرة", en: "Carrot", amount: 1, unit: "piece" },
        { key: "potato", ar: "بطاطساية صغيرة", en: "Small potato", amount: 1, unit: "piece" },
        { key: "onion", ar: "بصلة", en: "Onion", amount: 1, unit: "piece" },
        { key: "garlic", ar: "ثوم", en: "Garlic", amount: 4, unit: "piece" },
        { key: "ghee", ar: "سمنة للطشة", en: "Ghee for the tasha", amount: 1, unit: "tbsp" },
        { key: "spices", ar: "كمون وملح وكركم", en: "Cumin, salt, turmeric", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "اغسلي العدس وحطيه في حلة مع الجزر والبطاطس والبصل والثوم ومية تغطيهم.",
        "سيبيه يغلي على نار متوسطة 25-30 دقيقة لحد ما العدس يدوب والخضار يستوي.",
        "اضربي الشوربة بالهاند بلندر لحد ما تبقى ناعمة وكريمية.",
        "تبّلي بملح وكمون وكركم، ولو تقيلة خففيها بمية سخنة.",
        "اعملي طشة ثوم في سمنة ونزّليها على الشوربة، وقدميها مع عيش محمّص وليمون وبصل أخضر."
      ],
      steps_en: [
        "Wash lentils and put in a pot with carrot, potato, onion, garlic and water to cover.",
        "Boil over medium 25–30 minutes until lentils dissolve and vegetables are tender.",
        "Blend with a hand blender until smooth and creamy.",
        "Season with salt, cumin and turmeric; thin with hot water if needed.",
        "Finish with a garlic-ghee tasha; serve with toasted bread, lemon and green onions."
      ],
      tip_ar: "الكركم بيدي الشوربة لونها الدهبي المشهور وطعم دافي، بس ما تزوّديش عشان ما يمرّرش.",
      tip_en: "Turmeric gives the soup its famous golden color; too much turns it bitter.",
      subs_ar: "ضيفي شعرية محمّرة في الآخر لنسخة أتقل، أو كريمة لطعم أغنى.",
      subs_en: "Add toasted vermicelli at the end for a heartier version, or cream for richness."
    },
    {
      id: "salad", category: "soup", photo: img("photo-1512621776951-a57141f2eefd"),
      name_ar: "سلطة بلدي", name_en: "Baladi Salad", prep: 15, cook: 0, servings: 4, difficulty: "easy",
      ingredients: [
        { key: "tomato", ar: "طماطم مكعبات", en: "Diced tomatoes", amount: 3, unit: "piece" },
        { key: "cucumber", ar: "خيار مكعبات", en: "Diced cucumbers", amount: 2, unit: "piece" },
        { key: "onion", ar: "بصلة صغيرة مفرومة", en: "Small chopped onion", amount: 1, unit: "piece" },
        { key: "bellpepper", ar: "فلفل رومي", en: "Bell pepper", amount: 1, unit: "piece" },
        { key: "lemon", ar: "عصير ليمونة", en: "Lemon juice", amount: 1, unit: "piece" },
        { key: "oil", ar: "زيت زيتون", en: "Olive oil", amount: 2, unit: "tbsp" },
        { key: "spices", ar: "ملح وكمون ونعناع ناشف", en: "Salt, cumin, dried mint", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "قطّعي الطماطم والخيار والفلفل مكعبات صغيرة متساوية.",
        "افرمي البصل ناعم وافركيه برشة ملح عشان حدّته تخف.",
        "اخلطي الخضار في طبق واسع وضيفي بقدونس مفروم لو متوفر.",
        "الدريسنج: عصير ليمون وزيت زيتون وملح وكمون ونعناع ناشف، وقلّبيه كويس.",
        "ضيفي الدريسنج قبل التقديم مباشرة عشان الخضار يفضل مقرمش، وقدميها ساقعة."
      ],
      steps_en: [
        "Dice tomatoes, cucumbers and pepper into small even cubes.",
        "Chop onion finely and rub with a pinch of salt to mellow it.",
        "Mix vegetables in a wide bowl; add chopped parsley if available.",
        "Dressing: lemon juice, olive oil, salt, cumin and dried mint, whisked well.",
        "Dress just before serving so vegetables stay crisp; serve cold."
      ],
      tip_ar: "تتبيل السلطة قبل التقديم على طول بيحافظ على قرمشة الخضار وما بيخليهاش تدبل.",
      tip_en: "Dressing the salad at the last minute keeps the vegetables crisp.",
      subs_ar: "ضيفي جبنة قريش أو زيتون أسود أو جزر مبشور لتغيير الطعم كل مرة.",
      subs_en: "Add cottage cheese, black olives or grated carrot to vary it each time."
    },
    {
      id: "babaghanoug", category: "soup", photo: img("photo-1540420773420-3366772f4999"),
      name_ar: "بابا غنوج", name_en: "Baba Ghanoug", prep: 10, cook: 25, servings: 4, difficulty: "easy",
      ingredients: [
        { key: "eggplant", ar: "باذنجان رومي كبير", en: "Large eggplants", amount: 2, unit: "piece" },
        { key: null, ar: "طحينة", en: "Tahini", amount: 0.5, unit: "cup" },
        { key: "garlic", ar: "ثوم مفروم", en: "Minced garlic", amount: 3, unit: "piece" },
        { key: "lemon", ar: "عصير ليمون", en: "Lemon juice", amount: 2, unit: "piece" },
        { key: "yogurt", ar: "زبادي (اختياري)", en: "Yogurt (optional)", amount: 0.25, unit: "cup" },
        { key: "oil", ar: "زيت زيتون للوش", en: "Olive oil to finish", amount: 1, unit: "tbsp" },
        { key: "spices", ar: "ملح وكمون وبابريكا", en: "Salt, cumin, paprika", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "اشوي الباذنجان على النار مباشرة أو في الفرن لحد ما القشرة تسودّ واللحم يطرى تماماً.",
        "حطيه في كيس مقفول 10 دقايق عشان البخار يسهّل تقشيره، وبعدين قشّريه وصفّي ميتّه.",
        "اهرسي اللحم بشوكة هرس خشن، ما تستخدميش الخلاط عشان القوام ما يبقاش سايل.",
        "ضيفي الطحينة والثوم والليمون والزبادي والملح والكمون وقلّبي لحد ما يتجانس.",
        "قدميه في طبق مع زيت زيتون وبابريكا وبقدونس على الوش، ومعاه عيش بلدي سخن."
      ],
      steps_en: [
        "Char eggplants over open flame or in the oven until skin blackens and flesh is soft.",
        "Seal in a bag 10 minutes so steam loosens the skin; peel and drain.",
        "Mash coarsely with a fork — a blender makes it watery.",
        "Stir in tahini, garlic, lemon, yogurt, salt and cumin until combined.",
        "Serve topped with olive oil, paprika and parsley, with warm baladi bread."
      ],
      tip_ar: "الشوي على النار المباشرة بيدي طعم مدخّن أصيل ما بيجيش من الفرن.",
      tip_en: "Charring over open flame gives an authentic smoky flavor the oven can't match.",
      subs_ar: "ضيفي فلفل حامي مشوي لنسخة سبايسي، أو رمان على الوش لطعم حلو وحامض.",
      subs_en: "Add charred hot pepper for heat, or pomegranate seeds for sweet-tart contrast."
    },
    {
      id: "taameya", category: "soup", photo: img("photo-1610192244261-3f33de3f55e4"),
      name_ar: "طعمية", name_en: "Taameya (Falafel)", prep: 30, cook: 20, servings: 5, difficulty: "medium",
      ingredients: [
        { key: "beans", ar: "فول مدشوش منقوع", en: "Soaked split fava beans", amount: 2, unit: "cup" },
        { key: "onion", ar: "بصلة", en: "Onion", amount: 1, unit: "piece" },
        { key: "garlic", ar: "ثوم", en: "Garlic", amount: 5, unit: "piece" },
        { key: null, ar: "خضرة (بقدونس وكزبرة وكرات)", en: "Herbs (parsley, coriander, leek)", amount: 2, unit: "cup" },
        { key: null, ar: "سمسم وكزبرة ناشفة للوش", en: "Sesame & coriander seeds", amount: 2, unit: "tbsp" },
        { key: "oil", ar: "زيت للقلي", en: "Oil for frying", amount: 1, unit: "cup" },
        { key: "spices", ar: "ملح وكمون وبيكنج صودا", en: "Salt, cumin, baking soda", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "انقعي الفول المدشوش ليلة كاملة، وصفّيه واغسليه كويس.",
        "افرمي الفول مع البصل والثوم والخضرة في الكبة لحد ما يبقى عجينة ناعمة بس مش سايلة.",
        "ضيفي الملح والكمون ورشة بيكنج صودا، وسيبي العجينة ترتاح نص ساعة في التلاجة.",
        "شكّلي أقراص صغيرة بمعلقة مبلولة، وغلّفي وشها بسمسم وكزبرة ناشفة.",
        "اقلي في زيت سخن غزير لحد ما تبقى دهبية ومقرمشة من بره وهشة من جوه.",
        "قدميها سخنة في عيش بلدي مع طحينة وطماطم ومخلل."
      ],
      steps_en: [
        "Soak split fava beans overnight; drain and rinse well.",
        "Process beans with onion, garlic and herbs into a smooth but not wet paste.",
        "Add salt, cumin and a pinch of baking soda; rest 30 minutes in the fridge.",
        "Shape small patties with a wet spoon; coat tops with sesame and coriander seeds.",
        "Deep-fry in hot oil until golden and crisp outside, fluffy inside.",
        "Serve hot in baladi bread with tahini, tomato and pickles."
      ],
      tip_ar: "رشة البيكنج صودا قبل القلي مباشرة بتخلي الطعمية هشة ومنفوشة من جوه.",
      tip_en: "A pinch of baking soda right before frying makes taameya light and fluffy inside.",
      subs_ar: "ممكن تتحشي جبنة أو بصل وطماطم (طعمية محشية) لطعم أغنى.",
      subs_en: "Stuff them with cheese or onion-tomato filling for a richer bite."
    },
    {
      id: "foul", category: "soup", photo: img("photo-1603105037880-880cd4edfb0d"),
      name_ar: "فول مدمس", name_en: "Foul Medames", prep: 10, cook: 50, servings: 4, difficulty: "easy",
      ingredients: [
        { key: "beans", ar: "فول مدمس مسلوق", en: "Cooked fava beans", amount: 3, unit: "cup" },
        { key: "tomato", ar: "طماطم مكعبات", en: "Diced tomatoes", amount: 2, unit: "piece" },
        { key: "onion", ar: "بصلة مفرومة", en: "Chopped onion", amount: 1, unit: "piece" },
        { key: "lemon", ar: "عصير ليمون", en: "Lemon juice", amount: 1, unit: "piece" },
        { key: "oil", ar: "زيت زيتون أو زيت حار", en: "Olive or spicy oil", amount: 3, unit: "tbsp" },
        { key: "spices", ar: "ملح وكمون وشطة", en: "Salt, cumin, chili", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "سخّني الفول المسلوق في حلة مع شوية من مية سلقه على نار هادية.",
        "اهرسي جزء من الفول بشوكة وسيبي الباقي حبّات كاملة عشان القوام يبقى مظبوط.",
        "ضيفي الملح والكمون والليمون وقلّبي، وسيبيه يغلي غلوة واحدة.",
        "قدميه في طبق غويط مع طماطم وبصل على الوش وزيت زيتون أو زيت حار.",
        "يتاكل مع عيش بلدي وبيض مسلوق وبطاطس محمّرة لفطار مصري أصيل."
      ],
      steps_en: [
        "Heat cooked fava beans with a little of their cooking liquid on low heat.",
        "Mash part of the beans with a fork, leaving the rest whole for texture.",
        "Season with salt, cumin and lemon; bring to one boil.",
        "Serve in a deep plate topped with tomato, onion and olive or spicy oil.",
        "Pair with baladi bread, boiled eggs and fries for a classic Egyptian breakfast."
      ],
      tip_ar: "هرس جزء من الفول بس بيخلي القوام كريمي والحبّات باينة، وده سر فول العربيات.",
      tip_en: "Mashing only part of the beans keeps it creamy with whole beans — the street-cart secret.",
      subs_ar: "فول بالطحينة أو بالسمنة البلدي أو بالبيض، كل نسخة أطعم من التانية.",
      subs_en: "Try it with tahini, ghee, or topped with eggs — each version is delicious."
    },
    {
      id: "bread", category: "baked", photo: img("photo-1509440159596-0249088772ff"),
      name_ar: "عيش بلدي", name_en: "Baladi Bread", prep: 20, cook: 15, servings: 8, difficulty: "medium",
      ingredients: [
        { key: "flour", ar: "دقيق بلدي أو أبيض", en: "Whole wheat or white flour", amount: 4, unit: "cup" },
        { key: null, ar: "خميرة فورية", en: "Instant yeast", amount: 1, unit: "tbsp" },
        { key: "sugar", ar: "سكر", en: "Sugar", amount: 1, unit: "tsp" },
        { key: "spices", ar: "ملح", en: "Salt", amount: 1, unit: "tsp" },
        { key: null, ar: "ردة للفرد", en: "Bran for rolling", amount: 0.5, unit: "cup" }
      ],
      steps_ar: [
        "دوّبي الخميرة والسكر في كوباية ونص مية دافية وسيبيها 10 دقايق ترغى.",
        "اعجني الدقيق مع الملح والخميرة 8 دقايق لحد ما العجينة تبقى طرية ومطاطية.",
        "غطّيها وسيبيها تخمر ساعة لحد ما تتضاعف.",
        "قسّميها كور متساوية وسيبيها ترتاح 15 دقيقة، وبعدين افردي كل كورة على ردة لقرص رفيع.",
        "سيبي الأقراص ترتاح 10 دقايق، وبعدين اخبزيها على صاج سخن أو في فرن أعلى حرارة لحد ما تنفخ وتحمر خفيف.",
        "طلّعي العيش وغطّيه بفوطة عشان يفضل طري."
      ],
      steps_en: [
        "Dissolve yeast and sugar in 1½ cups warm water; rest 10 minutes until foamy.",
        "Knead flour with salt and yeast 8 minutes until soft and elastic.",
        "Cover and proof 1 hour until doubled.",
        "Divide into balls, rest 15 minutes, then roll each thin on bran.",
        "Rest discs 10 minutes, then bake on a hot griddle or hottest oven until puffed and lightly browned.",
        "Cover baked bread with a towel to keep it soft."
      ],
      tip_ar: "الصاج أو الفرن لازم يكون سخن جداً عشان الرغيف ينفخ ويعمل جيب من جوه.",
      tip_en: "The griddle or oven must be very hot so the loaf puffs and forms its pocket.",
      subs_ar: "اخلطي دقيق أبيض مع بلدي بنسبة النص لنتيجة أقرب لعيش الفرن البلدي.",
      subs_en: "Mixing white and whole wheat flour half-and-half mimics bakery baladi bread."
    },
    {
      id: "feteer", category: "baked", photo: img("photo-1555507036-ab1f4038808a"),
      name_ar: "فطير مشلتت", name_en: "Feteer Meshaltet", prep: 30, cook: 20, servings: 6, difficulty: "hard",
      ingredients: [
        { key: "flour", ar: "دقيق", en: "Flour", amount: 4, unit: "cup" },
        { key: "ghee", ar: "سمنة بلدي سايحة", en: "Melted ghee", amount: 1, unit: "cup" },
        { key: "spices", ar: "ملح", en: "Salt", amount: 1, unit: "tsp" },
        { key: "sugar", ar: "سكر", en: "Sugar", amount: 1, unit: "tbsp" },
        { key: "honey", ar: "عسل للتقديم", en: "Honey to serve", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "اعجني الدقيق مع الملح والسكر ومية دافية لحد ما تبقى عجينة طرية ومطاطية جداً.",
        "سيبي العجينة ترتاح نص ساعة مغطاة عشان الجلوتين يريح وتتفرد من غير ما تتقطع.",
        "قسّميها كور صغيرة وادهني كل كورة سمنة وسيبيها ترتاح 10 دقايق.",
        "افردي كل كورة على سطح مدهون سمنة لحد ما تبقى رقيقة وشفافة تقريباً، وادهنيها سمنة.",
        "طبّقي الطبقات فوق بعض واعملي قرص، وسيبيه يرتاح، وبعدين افرديه في صينية مدهونة.",
        "اخبزي في فرن سخن 220 درجة 15-20 دقيقة لحد ما يبقى دهبي ومنفوش الطبقات، وقدميه مع عسل وجبنة قديمة."
      ],
      steps_en: [
        "Knead flour with salt, sugar and warm water into a very soft, elastic dough.",
        "Rest covered 30 minutes so gluten relaxes and it stretches without tearing.",
        "Divide into small balls, coat each with ghee, rest 10 minutes.",
        "Stretch each ball on a ghee-coated surface until almost translucent; brush with ghee.",
        "Layer and fold into a disc, rest, then spread in a greased tray.",
        "Bake at 220°C for 15–20 minutes until golden and flaky; serve with honey and aged cheese."
      ],
      tip_ar: "راحة العجينة بين كل خطوة هي سر الفطير؛ العجينة المستعجلة بتتقطع ومش بتتفرد رفيع.",
      tip_en: "Resting between steps is the secret — rushed dough tears and won't stretch thin.",
      subs_ar: "ممكن يتحشي جبنة أو لحمة مفرومة أو كاسترد، وكل حشو بيغير شخصيته تماماً.",
      subs_en: "Fill it with cheese, minced meat or custard — each filling changes its character."
    },
    {
      id: "mango", category: "drink", photo: img("photo-1613478223719-2ab802602423"),
      name_ar: "عصير مانجو", name_en: "Mango Juice", prep: 10, cook: 0, servings: 4, difficulty: "easy",
      ingredients: [
        { key: null, ar: "مانجو ناضجة", en: "Ripe mangoes", amount: 3, unit: "piece" },
        { key: "sugar", ar: "سكر حسب الرغبة", en: "Sugar to taste", amount: 2, unit: "tbsp" },
        { key: "milk", ar: "لبن أو مية ساقعة", en: "Milk or cold water", amount: 1, unit: "cup" },
        { key: null, ar: "تلج", en: "Ice", amount: 1, unit: "cup" }
      ],
      steps_ar: [
        "قشّري المانجو وقطّعي اللحم بعيد عن البذرة.",
        "حطي المانجو في الخلاط مع السكر واللبن أو المية والتلج.",
        "اضربي لحد ما يبقى ناعم وكريمي، وظبطي السكر والقوام حسب ذوقك.",
        "قدميه فوراً في كاسات ساقعة، وممكن تزينيه بقطع مانجو على الوش."
      ],
      steps_en: [
        "Peel mangoes and cut the flesh away from the pit.",
        "Blend mango with sugar, milk or water, and ice.",
        "Blend until smooth and creamy; adjust sugar and thickness to taste.",
        "Serve immediately in cold glasses, topped with mango pieces if you like."
      ],
      tip_ar: "المانجو العويس أو الفص بتدي أطعم عصير، ولو المانجو حلوة أوي قللي السكر.",
      tip_en: "Eweis or Fuss mangoes make the tastiest juice; reduce sugar if the fruit is very sweet.",
      subs_ar: "ضيفي زبادي لسموذي مانجو، أو عصرة ليمون لطعم منعش أكتر.",
      subs_en: "Add yogurt for a mango smoothie, or a squeeze of lemon for freshness."
    },
    {
      id: "sahlab", category: "drink", photo: img("photo-1544787219-7f47ccb76574"),
      name_ar: "سحلب", name_en: "Sahlab", prep: 5, cook: 10, servings: 4, difficulty: "easy",
      ingredients: [
        { key: "milk", ar: "لبن", en: "Milk", amount: 1, unit: "l" },
        { key: null, ar: "بودرة سحلب أو نشا", en: "Sahlab powder or cornstarch", amount: 3, unit: "tbsp" },
        { key: "sugar", ar: "سكر", en: "Sugar", amount: 4, unit: "tbsp" },
        { key: "nuts", ar: "مكسرات وقرفة وجوز هند", en: "Nuts, cinnamon, coconut", amount: 0.25, unit: "cup" },
        { key: "spices", ar: "فانيليا أو ماء ورد", en: "Vanilla or rose water", amount: null, unit: "taste" }
      ],
      steps_ar: [
        "دوبي بودرة السحلب أو النشا في كوباية لبن باردة لحد ما تختفي الكتل.",
        "سخّني باقي اللبن مع السكر على نار متوسطة.",
        "ضيفي خليط السحلب بالتدريج وانتِ بتقلّبي باستمرار لحد ما يتقل ويبقى كريمي.",
        "سيبيه يغلي غلوة واحدة، وضيفي الفانيليا أو ماء الورد.",
        "صبيه في كاسات وزيّنيه بمكسرات وقرفة وجوز هند، وقدميه سخن في ليالي الشتا."
      ],
      steps_en: [
        "Dissolve sahlab powder or cornstarch in a cup of cold milk until smooth.",
        "Heat the rest of the milk with sugar over medium heat.",
        "Whisk in the sahlab mixture gradually, stirring constantly until thick and creamy.",
        "Bring to one boil and add vanilla or rose water.",
        "Pour into cups, top with nuts, cinnamon and coconut, and serve hot on winter nights."
      ],
      tip_ar: "التقليب المستمر وانتِ بتضيفي السحلب بيمنع الكتل وبيخلي القوام حريري.",
      tip_en: "Constant stirring while adding the sahlab prevents lumps and keeps it silky.",
      subs_ar: "بودرة السحلب الجاهزة فيها نكهات، ولو استخدمتي نشا ضيفي مستكة مطحونة لطعم أصيل.",
      subs_en: "Ready sahlab powder is flavored; with cornstarch, add ground mastic for authentic taste."
    },
    {
      id: "karak", category: "drink", photo: img("photo-1564890369478-c89ca6d9cde9"),
      name_ar: "شاي كرك", name_en: "Karak Tea", prep: 5, cook: 15, servings: 4, difficulty: "easy",
      ingredients: [
        { key: "milk", ar: "لبن مبخر أو كامل الدسم", en: "Evaporated or whole milk", amount: 2, unit: "cup" },
        { key: null, ar: "شاي أسود", en: "Black tea", amount: 3, unit: "tbsp" },
        { key: "sugar", ar: "سكر", en: "Sugar", amount: 4, unit: "tbsp" },
        { key: "spices", ar: "حبهان وقرفة وزنجبيل وقرنفل", en: "Cardamom, cinnamon, ginger, cloves", amount: null, unit: "taste" },
        { key: null, ar: "مية", en: "Water", amount: 2, unit: "cup" }
      ],
      steps_ar: [
        "اغلي المية مع الحبهان والقرفة والزنجبيل والقرنفل 5 دقايق عشان النكهات تطلع.",
        "ضيفي الشاي والسكر وسيبيه يغلي دقيقتين على نار هادية.",
        "ضيفي اللبن وسيبي الكرك يغلي على نار هادية 5-7 دقايق لحد ما لونه يبقى كراميلي.",
        "ارفعي الحلة وصبّي الشاي من ارتفاع شوية وارجعي صبيه تاني كام مرة عشان يعمل رغوة.",
        "صفّيه وقدميه سخن في كاسات صغيرة."
      ],
      steps_en: [
        "Boil water with cardamom, cinnamon, ginger and cloves 5 minutes to release flavors.",
        "Add tea and sugar; simmer 2 minutes on low.",
        "Add milk and simmer 5–7 minutes until it turns caramel-colored.",
        "Pour the tea back and forth from a height a few times to make it frothy.",
        "Strain and serve hot in small glasses."
      ],
      tip_ar: "الصب من ارتفاع (التنفيض) بيعمل رغوة وبيخلط النكهات، وهو سر كرك المحلات.",
      tip_en: "Pouring from a height froths the tea and blends flavors — the café secret.",
      subs_ar: "اللبن المبخر بيدي طعم أغنى، وممكن تزودي زعفران لنسخة فاخرة.",
      subs_en: "Evaporated milk tastes richer; a pinch of saffron makes a luxurious version."
    }
  ];

  // ---- UI strings (ar / en / fr) ----
  // Recipe content is Arabic + English; French shows English recipe text.
  var I18N = {
    ar: {
      dir: "rtl", siteName: "إيه في التلاجة", tagline: "وصفات مصرية ودروس طبخ وشيف ذكية تساعدك تطبخي من اللي عندك",
      navHome: "الرئيسية", navLessons: "تعليم الطبخ", navRecipes: "الوصفات", navFridge: "تلاجتي", navTools: "أدوات المطبخ",
      heroTitle: "عندك إيه في التلاجة؟", heroSub: "اختاري المكونات اللي عندك، وإحنا نقولك تطبخي إيه النهارده — وصفات مشروحة بالتفصيل ودروس للمبتدئات وشيف ذكية تجاوبك على طول.",
      heroCta: "افتحي التلاجة", heroCta2: "اتفرجي على الوصفات",
      statRecipes: "وصفة مشروحة", statLessons: "دروس أساسيات", statIngredients: "مكوّن في التلاجة",
      lessonsTitle: "تعليم الطبخ للمبتدئات", lessonsSub: "أساسيات خطوة بخطوة تخليكي واثقة في المطبخ",
      recipesTitle: "الوصفات", recipesSub: "أشهر الأكلات والحلويات بمقادير دقيقة وخطوات واضحة",
      searchPlaceholder: "دوّري على وصفة...", favoritesOnly: "المفضلة بس",
      fridgeTitle: "إيه في تلاجتك؟", fridgeSub: "علّمي على المكونات اللي عندك وهنرتب الوصفات حسب نسبة التطابق",
      haveAllToggle: "عندي كل حاجة بس", clearSelection: "امسحي الاختيار",
      fridgeEmpty: "اختاري مكوّن واحد على الأقل عشان نظهرلك الوصفات المناسبة",
      matchLabel: "تطابق", missingLabel: "ناقصك", extrasLabel: "هتحتاجي كمان",
      toolsTitle: "أدوات المطبخ", converterTitle: "محوّل المقادير", timerTitle: "مؤقّت الطبخ", tipTitle: "نصيحة اليوم",
      converterHint: "اختاري المكوّن والكمية وهنحوّلها بين الجرام والكوباية والمعلقة",
      amountLabel: "الكمية", fromLabel: "من", itemLabel: "المكوّن",
      gram: "جرام", cup: "كوباية", tbsp: "معلقة كبيرة", tsp: "معلقة صغيرة",
      timerStart: "ابدأ", timerPause: "إيقاف مؤقت", timerReset: "تصفير", timerDone: "الوقت خلص! ⏰",
      minutesLabel: "دقايق", secondsLabel: "ثواني",
      prepLabel: "تحضير", cookLabel: "طهي", servingsLabel: "أفراد", difficultyLabel: "الصعوبة",
      easy: "سهلة", medium: "متوسطة", hard: "محتاجة خبرة",
      ingredientsLabel: "المقادير", stepsLabel: "الخطوات", tipLabel: "سر النجاح", subsLabel: "بدائل ذكية",
      minute: "دقيقة", addFavorite: "ضيفي للمفضلة", removeFavorite: "شيلي من المفضلة",
      closeLabel: "اقفلي", servingsAdjust: "عدد الأفراد",
      chatTitle: "الشيف سُكّرة", chatSub: "مساعدة طبخ ذكية — اسأليها عن أي وصفة أو بديل",
      chatPlaceholder: "اسألي الشيف سُكّرة عن الطبخ...",
      chatSend: "ابعت", chatWelcome: "أهلاً بيكي في مطبخي! أنا الشيف سُكّرة. قوليلي عندك إيه في التلاجة أو اسأليني عن أي وصفة أو بديل مكوّن.",
      chatNotConfigured: "الشات هيشتغل بعد إضافة مفتاح الذكاء الاصطناعي من إعدادات الموقع. لحد ما ده يحصل، جرّبي قسم «تلاجتي» وهتلاقي وصفات مناسبة لمكوناتك.",
      chatError: "حصلت مشكلة في الاتصال بالشيف. جرّبي تاني بعد شوية.",
      chatThinking: "الشيف بتفكر...",
      quick1: "عندي بيض وطماطم وفلفل، أعمل إيه؟", quick2: "بديل الكريمة إيه؟", quick3: "إزاي أخلي الرز مفلفل؟", quick4: "اقترحي حلو سريع",
      footerText: "إيه في التلاجة — موقع طبخ لستات البيوت والبنات اللي بتتعلم الطبخ. بالهنا والشفا!",
      units: { g: "جم", kg: "كجم", cup: "كوباية", tbsp: "معلقة كبيرة", tsp: "معلقة صغيرة", piece: "حبة", ml: "مل", l: "لتر", pinch: "رشة", taste: "حسب الرغبة" },
      converterItems: { flour: "دقيق", sugar: "سكر", rice: "رز", butter: "زبدة", cocoa: "كاكاو", milk: "لبن" }
    },
    en: {
      dir: "ltr", siteName: "What's in the Fridge", tagline: "Egyptian recipes, cooking lessons, and a smart chef who cooks from what you have",
      navHome: "Home", navLessons: "Cooking Lessons", navRecipes: "Recipes", navFridge: "My Fridge", navTools: "Kitchen Tools",
      heroTitle: "What's in your fridge?", heroSub: "Pick the ingredients you have and we will tell you what to cook today — detailed recipes, beginner lessons, and a smart chef who answers instantly.",
      heroCta: "Open the Fridge", heroCta2: "Browse Recipes",
      statRecipes: "detailed recipes", statLessons: "basics lessons", statIngredients: "fridge ingredients",
      lessonsTitle: "Cooking Lessons for Beginners", lessonsSub: "Step-by-step basics that make you confident in the kitchen",
      recipesTitle: "Recipes", recipesSub: "Famous dishes and desserts with exact amounts and clear steps",
      searchPlaceholder: "Search for a recipe...", favoritesOnly: "Favorites only",
      fridgeTitle: "What's in your fridge?", fridgeSub: "Tick the ingredients you have and we rank recipes by match percentage",
      haveAllToggle: "Only recipes I can fully make", clearSelection: "Clear selection",
      fridgeEmpty: "Pick at least one ingredient to see matching recipes",
      matchLabel: "match", missingLabel: "Missing", extrasLabel: "You will also need",
      toolsTitle: "Kitchen Tools", converterTitle: "Quantity Converter", timerTitle: "Cooking Timer", tipTitle: "Tip of the Day",
      converterHint: "Pick an ingredient and amount; we convert between grams, cups and spoons",
      amountLabel: "Amount", fromLabel: "From", itemLabel: "Ingredient",
      gram: "grams", cup: "cups", tbsp: "tablespoons", tsp: "teaspoons",
      timerStart: "Start", timerPause: "Pause", timerReset: "Reset", timerDone: "Time is up! ⏰",
      minutesLabel: "Minutes", secondsLabel: "Seconds",
      prepLabel: "Prep", cookLabel: "Cook", servingsLabel: "servings", difficultyLabel: "Difficulty",
      easy: "Easy", medium: "Medium", hard: "Needs experience",
      ingredientsLabel: "Ingredients", stepsLabel: "Steps", tipLabel: "Secret to success", subsLabel: "Smart substitutions",
      minute: "min", addFavorite: "Add to favorites", removeFavorite: "Remove from favorites",
      closeLabel: "Close", servingsAdjust: "Servings",
      chatTitle: "Chef Sukkara", chatSub: "Smart cooking assistant — ask about any recipe or substitute",
      chatPlaceholder: "Ask Chef Sukkara about cooking...",
      chatSend: "Send", chatWelcome: "Welcome to my kitchen! I am Chef Sukkara. Tell me what is in your fridge, or ask me about any recipe or ingredient substitute.",
      chatNotConfigured: "Chat will work once the AI key is added in the site settings. Meanwhile, try the My Fridge section to find recipes for your ingredients.",
      chatError: "Something went wrong reaching the chef. Please try again in a moment.",
      chatThinking: "The chef is thinking...",
      quick1: "I have eggs, tomatoes and peppers — what can I make?", quick2: "What can replace cream?", quick3: "How do I make fluffy rice?", quick4: "Suggest a quick dessert",
      footerText: "What's in the Fridge — a cooking site for homemakers and girls learning to cook. Enjoy your meal!",
      units: { g: "g", kg: "kg", cup: "cup", tbsp: "tbsp", tsp: "tsp", piece: "pcs", ml: "ml", l: "L", pinch: "pinch", taste: "to taste" },
      converterItems: { flour: "Flour", sugar: "Sugar", rice: "Rice", butter: "Butter", cocoa: "Cocoa", milk: "Milk" }
    },
    fr: {
      dir: "ltr", siteName: "Qu'y a-t-il dans le frigo ?", tagline: "Recettes égyptiennes, cours de cuisine et une cheffe intelligente qui cuisine avec ce que vous avez",
      navHome: "Accueil", navLessons: "Cours de cuisine", navRecipes: "Recettes", navFridge: "Mon frigo", navTools: "Outils de cuisine",
      heroTitle: "Qu'y a-t-il dans votre frigo ?", heroSub: "Choisissez vos ingrédients et nous vous dirons quoi cuisiner aujourd'hui — recettes détaillées, cours pour débutantes et une cheffe intelligente qui répond tout de suite.",
      heroCta: "Ouvrir le frigo", heroCta2: "Voir les recettes",
      statRecipes: "recettes détaillées", statLessons: "cours de base", statIngredients: "ingrédients du frigo",
      lessonsTitle: "Cours de cuisine pour débutantes", lessonsSub: "Les bases étape par étape pour cuisiner en confiance",
      recipesTitle: "Recettes", recipesSub: "Plats et desserts célèbres avec quantités exactes et étapes claires",
      searchPlaceholder: "Chercher une recette...", favoritesOnly: "Favoris uniquement",
      fridgeTitle: "Qu'y a-t-il dans votre frigo ?", fridgeSub: "Cochez vos ingrédients et nous classons les recettes par pourcentage de correspondance",
      haveAllToggle: "Uniquement les recettes complètes", clearSelection: "Effacer la sélection",
      fridgeEmpty: "Choisissez au moins un ingrédient pour voir les recettes correspondantes",
      matchLabel: "correspondance", missingLabel: "Il manque", extrasLabel: "Il vous faudra aussi",
      toolsTitle: "Outils de cuisine", converterTitle: "Convertisseur de quantités", timerTitle: "Minuteur de cuisine", tipTitle: "Astuce du jour",
      converterHint: "Choisissez un ingrédient et une quantité ; nous convertissons entre grammes, tasses et cuillères",
      amountLabel: "Quantité", fromLabel: "De", itemLabel: "Ingrédient",
      gram: "grammes", cup: "tasses", tbsp: "cuillères à soupe", tsp: "cuillères à café",
      timerStart: "Démarrer", timerPause: "Pause", timerReset: "Réinitialiser", timerDone: "C'est prêt ! ⏰",
      minutesLabel: "Minutes", secondsLabel: "Secondes",
      prepLabel: "Préparation", cookLabel: "Cuisson", servingsLabel: "personnes", difficultyLabel: "Difficulté",
      easy: "Facile", medium: "Moyenne", hard: "Demande de l'expérience",
      ingredientsLabel: "Ingrédients", stepsLabel: "Étapes", tipLabel: "Secret de réussite", subsLabel: "Substitutions malines",
      minute: "min", addFavorite: "Ajouter aux favoris", removeFavorite: "Retirer des favoris",
      closeLabel: "Fermer", servingsAdjust: "Personnes",
      chatTitle: "Cheffe Sukkara", chatSub: "Assistante cuisine intelligente — demandez une recette ou un substitut",
      chatPlaceholder: "Demandez à la cheffe Sukkara...",
      chatSend: "Envoyer", chatWelcome: "Bienvenue dans ma cuisine ! Je suis la cheffe Sukkara. Dites-moi ce qu'il y a dans votre frigo, ou demandez-moi une recette ou un substitut d'ingrédient.",
      chatNotConfigured: "Le chat fonctionnera une fois la clé IA ajoutée dans les réglages du site. En attendant, essayez la section Mon frigo pour trouver des recettes avec vos ingrédients.",
      chatError: "Un problème est survenu pour joindre la cheffe. Réessayez dans un instant.",
      chatThinking: "La cheffe réfléchit...",
      quick1: "J'ai des œufs, des tomates et des poivrons — que faire ?", quick2: "Par quoi remplacer la crème ?", quick3: "Comment faire un riz moelleux ?", quick4: "Propose un dessert rapide",
      footerText: "Qu'y a-t-il dans le frigo ? — un site de cuisine pour les femmes au foyer et les filles qui apprennent à cuisiner. Bon appétit !",
      units: { g: "g", kg: "kg", cup: "tasse", tbsp: "c. à soupe", tsp: "c. à café", piece: "pièces", ml: "ml", l: "L", pinch: "pincée", taste: "au goût" },
      converterItems: { flour: "Farine", sugar: "Sucre", rice: "Riz", butter: "Beurre", cocoa: "Cacao", milk: "Lait" }
    }
  };

  return {
    HERO_IMAGE: HERO_IMAGE,
    INGREDIENT_GROUPS: INGREDIENT_GROUPS,
    INGREDIENTS: INGREDIENTS,
    CATEGORIES: CATEGORIES,
    LESSONS: LESSONS,
    TIPS: TIPS,
    RECIPES: RECIPES,
    I18N: I18N
  };
});
