// Shared products list for the site
window.getProductDisplayPrice = function (product) {
  if (!product) return '';
  const saleOffer = product.saleOffer && product.saleOffer.trim();
  return saleOffer || product.price || '';
};

window.renderProductPrice = function (product) {
  const originalPrice = product && product.price ? product.price : '';
  const saleOffer = product && product.saleOffer && product.saleOffer.trim() ? product.saleOffer : '';

  if (!originalPrice) return '';
  if (!saleOffer) {
    return `<div class="product-price">${originalPrice}</div>`;
  }

  // Only show the sale badge and struck-through original price when saleOffer is present
  return `
    <div class="product-price-block">
      <span class="product-price-badge">Sale</span>
      <div class="product-price-stack">
        <span class="product-price-sale">${saleOffer}</span>
        <span class="product-price-original">${originalPrice}</span>
      </div>
    </div>`;
};

window.products = [
  {
    name: "HormoBalance Talbeena",
    badge: "Best Seller",
    icon: "./images/Product3.png",
    price: "PKR 1,199",
    // saleOffer: "PKR 999",
    rating: 5,
    shortDesc: "250g | Functional blend for hormonal balance, PCOS support, and women's wellness.",
    desc: "250g | Dietitian-formulated functional blend specially designed to support hormonal balance in women, particularly those managing PCOS.",
    intro: "NUTRIZERNO HORMOBALANCE TALBEENA is a specially formulated nutritious Talbeena designed to support women's hormonal health naturally. Made with wholesome ingredients, functional seeds, and nutrient-rich components, this blend is created to nourish females through every stage of life — from teenage years to fertility support, pregnancy wellness, hormonal imbalance, PCOS management, postpartum recovery, and menopause.",
    benefits: [
      "Supports Hormonal Balance",
      "Helpful for PCOS & Irregular Cycles",
      "Enhances Fertility Wellness",
      "Supports Menstrual Health",
      "Beneficial During Menopause",
      "Improves Digestive Health",
      "Promotes Healthy Skin & Hair",
      "Provides Sustained Energy",
      "Rich in Essential Nutrients",
      "Supports Emotional & Physical Wellness"
    ],
    suitableFor: [
      "Teen Girls",
      "Women with PCOS",
      "Women with hormonal imbalance",
      "Fertility support",
      "Pregnant & postpartum women",
      "Women with irregular periods",
      "Women during menopause",
      "Females of all age groups"
    ],
    reviews: [
      {
        name: "Ayesha K.",
        rating: 5,
        comment: "I've been using HormoBalance Talbeena for a few weeks now, and I'm seeing great results. My cycles are more regular, and I feel more energetic!"
      },
      {
        name: "Zain Ul Abideen",
        rating: 5,
        comment: "Alhamdulillah 3 haftay se HormoBalance Talbeena use kar rahi hun. Bloating kaafi kam hui hai aur subah energy bhi bohat achi feel hoti hai. Taste bhi natural aur bohat yummy hai. Definitely recommend"
      },
      {
        name: "Tabassum",
        rating: 5,
        comment: "Packaging bohat achi thi aur parcel time par receive hua. Talbeena ka taste bhi zabardast hai. Rozana breakfast mein use kar rahi hun aur bohat satisfying lagti hai."
      }
    ]
  },
    {
    name: "NutriZerno METORA — Herbal Metabolism Tea",
    badge: "Wellness",
    icon: "./images/Product9.jpeg",
    price: "PKR 799",
    // saleOffer: "PKR 599",
    rating: 5,
    shortDesc: "A refreshing herbal tea blend with cinnamon, black seeds, fenugreek, fennel, green tea, and selected herbs to support digestion, metabolism, and healthy weight-management goals.",
    desc: "NutriZerno METORA is a carefully crafted 100g herbal tea blend combining cinnamon, black seeds (kalonji), fenugreek seeds (methi), fennel seeds (saunf), green tea, and selected natural herbs. It is designed to complement a balanced diet and active lifestyle while supporting healthy metabolism, digestive comfort, weight-management goals, and overall wellness.",
    intro: "NUTRIZERNO METORA is a wholesome herbal metabolism tea made with carefully selected plant-based ingredients. The blend combines cinnamon, black seeds, fenugreek, fennel, green tea, and selected herbs to create a refreshing daily wellness drink. It can be enjoyed as part of a balanced lifestyle and may help support digestive comfort, occasional bloating, metabolic wellness, and healthy weight-management goals.",
    benefits: [
      "Supports a healthy metabolism",
      "Complements healthy weight-management goals",
      "Promotes digestive comfort",
      "May help reduce occasional bloating",
      "Supports overall metabolic wellness",
      "Made with carefully selected plant-based ingredients",
      "Refreshing alternative to sugary beverages",
      "Ideal for an active and balanced lifestyle"
    ],
    suitableFor: [
      "Adults working toward healthy weight-management goals",
      "People looking to support digestive health",
      "Those interested in metabolic wellness",
      "People experiencing occasional bloating",
      "Anyone looking for a healthier alternative to sugary beverages",
      "Individuals following an active and balanced lifestyle",
      "Adults who enjoy herbal and green tea blends",
      "Anyone looking to add herbal goodness to their daily routine"
    ],
    reviews: [
      {
        name: "Ayesha",
        rating: 5,
        comment: "METORA has a refreshing herbal taste and has become a pleasant part of my daily wellness routine. I especially enjoy it as an alternative to sugary drinks."
      }
    ]
  },
  {
    name: "Golden Age Talbeena",
    badge: "Premium",
    icon: "./images/Product2.png",
    price: "PKR 999",
    // saleOffer: "PKR 899",
    rating: 5,
    shortDesc: "250g | Nourishing Talbeena for elderly adults with gentle digestion and energy support.",
    desc: "250g | Nourishing Talbeena crafted to support gentle digestion, energy, and comfort for elderly adults.",
    intro: "Golden AGE TALBEENA is a specially designed nourishing Talbeena for elderly individuals and senior adults. It is created to provide gentle digestion, strength, energy, and comfort while supporting overall health in old age.",
    benefits: [
      "Easy to Digest",
      "Provides Natural Energy",
      "Supports Healthy Digestion",
      "Nourishes Weak Appetite",
      "Supports Bone & Muscle Health",
      "Comforting & Soothing Food",
      "Helps Maintain Overall Wellness",
      "Gentle on the Stomach",
      "Supports Immunity",
      "Ideal for Daily Nourishment"
    ],
    suitableFor: [
      "Elderly individuals",
      "Senior citizens",
      "Weak or recovering patients",
      "Individuals with poor digestion",
      "Adults needing soft nourishing meals",
      "People requiring energy-supportive foods"
    ],
    reviews: [
      {
        name: "Aliya",
        rating: 5,
        comment: "I've been using Golden Age Talbeena for a few weeks now, and I'm seeing great results. My digestion has improved, and I feel more energetic!"
      },
      {
        name: "Sadia",
        rating: 5,
        comment: "Maine apne parents ke liye Golden Age Talbeena order ki thi. Dono ko bohat pasand aayi. Light, nutritious aur breakfast ke liye perfect choice hai."
      },
      {
        name: "Hina",
        rating: 5,
        comment: "Mujhe Golden Age Talbeena ka taste aur texture bohat pasand aya. Rozana use karne se energy aur digestion dono improve hui hain. Highly recommend!"
      }
    ]
  },
  {
    name: "Luteal Phase Seed Mix",
    badge: "Featured",
    icon: "./images/Product8.jpeg",
    price: "PKR 899",
    // saleOffer: "PKR 599",
    rating: 5,
    shortDesc: "200g | Luteal phase seed blend for PMS relief, calm energy and hormone support.",
    desc: "200g | Sunflower Seeds + Sesame Seeds. Designed for your luteal phase (Day 15–28) with a nourishing blend to balance progesterone, reduce PMS symptoms, and promote calm, steady energy. Rich in selenium for liver detox, magnesium for mood support, and Vitamin E for glowing skin.",
    intro: "NUTRIZERNO LUTEAL PHASE SEED MIX is a targeted seed cycling blend formulated for the luteal phase (days 15–28) of the menstrual cycle. This unique combination of sunflower seeds and sesame seeds helps support progesterone production, eases PMS symptoms like bloating and mood swings, and promotes restful sleep. Packed with selenium, magnesium, and healthy fats, it assists liver detoxification and hormonal equilibrium.",
    // benefits: [
    //   "Balances Progesterone Naturally",
    //   "Reduces PMS symptoms (cramps, irritability, bloating)",
    //   "Promotes calm energy & better sleep",
    //   "Rich in Selenium for liver detox & thyroid support",
    //   "Magnesium helps reduce anxiety & water retention",
    //   "Vitamin E for glowing skin and hair",
    //   "Supports healthy menstrual cycle regularity",
    //   "Anti-inflammatory properties",
    //   "Boosts mood & emotional wellness",
    //   "Helps with breast tenderness"
    // ],
    // suitableFor: [
    //   "Women in luteal phase (Day 15–28)",
    //   "Those experiencing PMS symptoms",
    //   "Women with irregular cycles (seed cycling)",
    //   "PCOS warriors looking for cycle support",
    //   "Women wanting natural hormone balance",
    //   "Those with mood swings or fatigue before periods",
    //   "Anyone practicing seed cycling protocol"
    // ],
    reviews: [
      {
        name: "Abdullah",
        rating: 5,
        comment: "I've been using the Luteal Phase Seed Mix for a month now, and it has made a noticeable difference in my PMS symptoms. I feel less bloated and more balanced throughout my cycle!"
      }
    ]
  },
  {
    name: "Follicular Phase Seed Mix",
    badge: "Popular",
    icon: "./images/Product7.jpeg",
    price: "PKR 749",
    // saleOffer: "PKR 599",
    rating: 5,
    shortDesc: "200g | Follicular phase mix to support estrogen balance, energy and metabolism.",
    desc: "200g | Pumpkin Seeds + Flaxseeds. Support your body naturally during the follicular phase (Day 1–14) with a powerful blend rich in lignans and zinc. Helps balance estrogen levels, supports PCOS & cycle health, boosts energy & metabolism.",
    intro: "NUTRIZERNO FOLLICULAR PHASE SEED MIX is expertly crafted for the first half of your cycle (days 1–14). This synergistic blend of pumpkin seeds and flaxseeds provides zinc and lignans that support healthy estrogen metabolism, promote follicle development, and boost energy levels. Ideal for women practicing seed cycling to regulate periods, improve ovulation, and restore hormonal harmony.",
    // benefits: [
    //   "Supports Healthy Estrogen Levels",
    //   "Encourages Regular Ovulation",
    //   "Rich in Lignans for Estrogen Metabolism",
    //   "Zinc Supports Egg Health & Immunity",
    //   "Boosts Energy & Metabolism",
    //   "Helps Regulate Menstrual Cycle",
    //   "Reduces Estrogen Dominance Symptoms",
    //   "Promotes Healthy Skin & Hormonal Acne Reduction",
    //   "Supports Fertility & Conception Efforts",
    //   "Omega-3 & Fiber for Digestive Wellness"
    // ],
    // suitableFor: [
    //   "Women in follicular phase (Day 1–14)",
    //   "Those with irregular or absent periods",
    //   "Women with estrogen dominance",
    //   "PCOS and hormonal imbalance",
    //   "Women trying to conceive (fertility support)",
    //   "Seed cycling beginners",
    //   "Those experiencing fatigue or low energy"
    // ],
    reviews: [
      {
        name: "Fatima",
        rating: 5,
        comment: "I've been using the Follicular Phase Seed Mix for a month now, and it has made a noticeable difference in my energy levels and cycle regularity. I feel more balanced and vibrant during the first half of my cycle!"
      }
    ]
  },
  {
    name: "Almonds (Badam)",
    badge: "Natural",
    icon: "./images/Product1.jpeg",
    price: "PKR 449 - 1,120",
    // saleOffer: "PKR 599",
    rating: 5,
    shortDesc: "Premium almonds for energy, skin glow, hair strength and heart support.",
    desc: "Premium quality King of Nuts. 100g = PKR 449 | 250g = PKR 1,120. Boosts brain function and memory, improves skin glow and hair strength, supports heart health. Rich in Vitamin E and healthy fats for maintaining energy levels.",
    intro: "NUTRIZERNO PREMIUM ALMONDS (Badam) are carefully selected, high-quality almonds packed with essential nutrients. Known as the 'King of Nuts,' almonds provide a perfect balance of healthy monounsaturated fats, protein, fiber, Vitamin E, magnesium, and antioxidants. Whether eaten raw, soaked overnight, or added to smoothies and desserts, these almonds support cognitive function, cardiovascular health, radiant skin, and sustained energy throughout the day.",
    // benefits: [
    //   "Boosts Brain Power & Memory Retention",
    //   "Rich in Vitamin E for Glowing Skin & Strong Hair",
    //   "Supports Heart Health by Lowering Bad Cholesterol",
    //   "Provides Sustained Energy & Reduces Cravings",
    //   "Helps Regulate Blood Sugar Levels",
    //   "Strengthens Bones with Calcium & Magnesium",
    //   "Aids in Weight Management (promotes fullness)",
    //   "Antioxidants Fight Oxidative Stress",
    //   "Improves Digestion (fiber-rich)",
    //   "Supports Healthy Pregnancy & Fetal Development"
    // ],
    // suitableFor: [
    //   "Students & professionals needing brain boost",
    //   "Fitness enthusiasts & active individuals",
    //   "People with high cholesterol or heart concerns",
    //   "Diabetics (low GI snack)",
    //   "Women seeking skin & hair radiance",
    //   "Elderly for bone & cognitive health",
    //   "Pregnant & lactating mothers",
    //   "Anyone looking for healthy everyday snacking"
    // ],
    reviews: [
      {
        name: "Zohaib",
        rating: 5,
        comment: "I've been using the Follicular Phase Seed Mix for a month now, and it has made a noticeable difference in my energy levels and cycle regularity. I feel more balanced and vibrant during the first half of my cycle!"
      }
    ]
  },
  {
    name: "Foxnuts (Makhana)",
    badge: "Wellness",
    icon: "./images/Product4.jpeg",
    price: "PKR 400 - 749",
    // saleOffer: "PKR 599",
    rating: 5,
    shortDesc: "Light antioxidant-rich foxnuts for healthy snacking, digestion, and energy.",
    desc: "Low-calorie superfood. 50g = PKR 400 | 100g = PKR 749. High in antioxidants, supports weight loss and fat control. Helps regulate blood sugar levels, supports heart and thyroid health. Perfect for healthy snacking and detox diets.",
    intro: "NUTRIZERNO FOXNUTS (Makhana) are premium roasted lotus seeds, a traditional superfood known for being light, crunchy, and incredibly nutritious. Low in calories yet rich in protein, fiber, calcium, magnesium, and antioxidants, foxnuts are ideal for weight management, detoxification, and anti-aging. They have a low glycemic index, making them diabetes-friendly, and their astringent properties support kidney health and hormonal balance. Enjoy them as a guilt-free snack or in kheer, curries, and trail mixes.",
    // benefits: [
    //   "Low-Calorie & Supports Weight Loss",
    //   "High in Antioxidants (Anti-Aging)",
    //   "Regulates Blood Sugar (Diabetic Friendly)",
    //   "Supports Heart Health & Reduces Inflammation",
    //   "Rich in Calcium for Strong Bones & Joints",
    //   "Gluten-Free & Easily Digestible",
    //   "Promotes Healthy Skin & Prevents Acne",
    //   "Natural Cooling Effect ( balances Pitta)",
    //   "Helps in Detoxification & Kidney Health",
    //   "Provides Steady Energy Without Crash"
    // ],
    // suitableFor: [
    //   "Weight watchers & calorie-conscious individuals",
    //   "Diabetics & pre-diabetics",
    //   "People with gluten sensitivity or celiac",
    //   "Those following detox or anti-inflammatory diets",
    //   "Women with PCOS (low glycemic snack)",
    //   "Elderly needing easy-to-digest nourishment",
    //   "Kids as healthy evening snack",
    //   "Anyone replacing processed chips & fried snacks"
    // ],
    reviews: [
      {
        name: "Sara",
        rating: 5,
        comment: "I've been using the Follicular Phase Seed Mix for a month now, and it has made a noticeable difference in my energy levels and cycle regularity. I feel more balanced and vibrant during the first half of my cycle!"
      }
    ]
  }

];

