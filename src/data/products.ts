export type ProductCategory = 'Women' | 'Men' | 'Unisex' | 'Gift Sets';

export interface Product {
  id: string;
  name: string;
  brand: string;
  size: string;
  concentration: string;
  category: ProductCategory;
  isNiche: boolean;
  isGiftSet: boolean;
  price: number;
  compareAtPrice: number | null;
  images: string[];
  description: string;
  sourceUrl: string;
}

export const PRODUCTS: Product[] = [
  {
    "id": "8223241699467",
    "name": "Givenchy L'Interdit Absolu EDP Intense 80ml",
    "brand": "Givenchy",
    "size": "80ml",
    "concentration": "Eau de Parfum",
    "category": "Women",
    "isNiche": false,
    "isGiftSet": false,
    "price": 260000,
    "compareAtPrice": 290000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/givenchy_l_interdit_absolu_intense_edp_80ml_a892f40a-140a-4439-b2af-43543207fdce.jpg?v=1778757672",
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/givenchy_l_interdit_absolu_intense_edp_80ml-4_f1ebf2bc-044a-4511-bb46-a04db3c7250b.jpg?v=1778757673"
    ],
    "description": "Givenchy L’Interdit Absolu Eau de Parfum 80ml is a bold and luxurious fragrance designed for lovers of deep, sensual, and sophisticated scents. This intense interpretation of the iconic L’Interdit combines elegant white floral notes with warm woody and tobacco accords, creating a rich and unforgettable signature fragrance.",
    "sourceUrl": "https://dscentsation.ng/products/givenchy-linterdit-absolu-intense-edp-80ml"
  },
  {
    "id": "8292468129931",
    "name": "Tom Ford Neroli Portofino EDP 50ml",
    "brand": "Tom Ford",
    "size": "50ml",
    "concentration": "Eau de Parfum",
    "category": "Unisex",
    "isNiche": true,
    "isGiftSet": false,
    "price": 425000,
    "compareAtPrice": 570000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/148_72639025_1.jpg?v=1780652779"
    ],
    "description": "This contemporary intercontinental take on a timeless fragrance evokes the cool breezes, crystalline waters, and verdant gardens of the Italian Riviera. Zesty citrus top notes and unexpected floral touches brighten the composition, while warm amber depths give it a lasting, tasteful presence.",
    "sourceUrl": "https://dscentsation.ng/products/tom-ford-neroli-portofino-edp-50ml-unisex-perfume"
  },
  {
    "id": "8223347409035",
    "name": "Emporio Armani Stronger With You Powerfully EDP 100ml",
    "brand": "Giorgio Armani",
    "size": "100ml",
    "concentration": "Eau de Parfum",
    "category": "Men",
    "isNiche": false,
    "isGiftSet": false,
    "price": 290000,
    "compareAtPrice": 340000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/emporio_armani_stronger_with_you_powerfully_edp_100ml.jpg-6.jpg?v=1778760195",
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/emporio_armani_stronger_with_you_powerfully_edp_100ml.jpg?v=1778760195"
    ],
    "description": "Armani Stronger With You Powerfully Parfum 100ml is a bold and addictive men’s fragrance that combines vibrant fruity freshness with warm smoky gourmand accords. Designed for the modern confident man, this powerful scent delivers intense longevity and a rich sensual signature that lasts all day.",
    "sourceUrl": "https://dscentsation.ng/products/emporio-armani-stronger-with-you-powerfully-edp-100ml"
  },
  {
    "id": "8179180011659",
    "name": "Gucci Flora Gorgeous Gardenia 3-Piece Gift Set",
    "brand": "Gucci",
    "size": "100ml",
    "concentration": "Eau de Parfum",
    "category": "Gift Sets",
    "isNiche": false,
    "isGiftSet": true,
    "price": 219500,
    "compareAtPrice": 265000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/2c6e3ddf-64f4-4e0e-afb3-205b2f99103c.png?v=1778242410"
    ],
    "description": "Inspired by joy, confidence, and youthful femininity, Gucci Flora Gorgeous Gardenia Eau de Parfum is a playful floral fragrance created for the modern woman who loves to stand out effortlessly. Sweet, radiant, and feminine, this scent captures the feeling of happiness in every spray.",
    "sourceUrl": "https://dscentsation.ng/products/gucci-flora-gorgeous-gardenia-eau-de-parfum-3-piece-gift-set-for-women"
  },
  {
    "id": "8315154497675",
    "name": "Yves Saint Laurent Libre Berry Crush EDP 90ml",
    "brand": "Yves Saint Laurent",
    "size": "90ml",
    "concentration": "Eau de Parfum",
    "category": "Women",
    "isNiche": false,
    "isGiftSet": false,
    "price": 298000,
    "compareAtPrice": 330000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/YvesSaintLaurentLibreBerryCrushEDP90ml.jpg?v=1781697021"
    ],
    "description": "Discover the playful side of luxury with Yves Saint Laurent Libre Berry Crush EDP. This vibrant reinterpretation of the iconic Libre signature bursts with juicy raspberry notes, delivering a tangy, fruity-floral experience that captivates the senses.",
    "sourceUrl": "https://dscentsation.ng/products/yves-saint-laurent-libre-berry-crush-edp-90ml"
  },
  {
    "id": "8175080964235",
    "name": "Van Cleef & Arpels Precious Oud EDP 75ml",
    "brand": "Van Cleef & Arpels",
    "size": "75ml",
    "concentration": "Eau de Parfum",
    "category": "Men",
    "isNiche": true,
    "isGiftSet": false,
    "price": 220000,
    "compareAtPrice": 254000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/van_cleef_arpels_precoius_oud_edp_75ml_for_men.jpg?v=1778082075"
    ],
    "description": "Van Cleef & Arpels Precious Oud is a refined and luxurious oud fragrance crafted for men who appreciate depth, elegance, and quiet sophistication. Part of the prestigious Collection Extraordinaire, this scent delivers a smooth, polished take on oud—rich without being overpowering, bold yet perfectly balanced.",
    "sourceUrl": "https://dscentsation.ng/products/van-cleef-arpels-precious-oud-edp-75ml-for-men"
  },
  {
    "id": "7645282959499",
    "name": "Maison Crivelli Oud Maracuja EDP 50ml",
    "brand": "Maison Crivelli",
    "size": "50ml",
    "concentration": "Eau de Parfum",
    "category": "Unisex",
    "isNiche": true,
    "isGiftSet": false,
    "price": 635000,
    "compareAtPrice": 714000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/oudmaracuja.jpg?v=1740476418"
    ],
    "description": "Oud Maracuja is a concentrated, vegan perfume extract developed with perfumer Jordi Fernandez. This fragrance captures the powerful and intense experience when Thibaud Crivelli first discovered Oud. The top notes feature bright and exotic accents of passion fruit and ebelia, with a touch of sensual saffron and Turkish rose absolute.",
    "sourceUrl": "https://dscentsation.ng/products/maison-crivelli-oud-maracuja-edp-50ml"
  },
  {
    "id": "7645304553611",
    "name": "Louis Vuitton Oud Pur EDP 100ml",
    "brand": "Louis Vuitton",
    "size": "100ml",
    "concentration": "Eau de Parfum",
    "category": "Unisex",
    "isNiche": true,
    "isGiftSet": false,
    "price": 2950000,
    "compareAtPrice": 3400000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/LouisVuittonOudPurEDP100ml.jpg?v=1740479813"
    ],
    "description": "Indulge in the rich, luxurious scent of Oud Pur EDP. Brimming with premium ingredients, this fragrance promises to elevate your senses and leave a lasting impression.",
    "sourceUrl": "https://dscentsation.ng/products/louis-vuitton-oud-pur-edp-100ml"
  },
  {
    "id": "8323265298571",
    "name": "Montale Soleil de Capri EDP 100ml",
    "brand": "Montale",
    "size": "100ml",
    "concentration": "Eau de Parfum",
    "category": "Unisex",
    "isNiche": true,
    "isGiftSet": false,
    "price": 125000,
    "compareAtPrice": 140000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/18068393-fe96-4650-8ddb-de2f9036b15f.png?v=1782295472"
    ],
    "description": "Soleil de Capri by Montale is a vibrant and refreshing unisex fragrance inspired by the sun-drenched beauty of the Mediterranean island of Capri. Created by renowned perfumer Pierre Montale and launched in 2007, this fragrance captures the essence of endless summer days, sparkling coastlines, and fresh citrus groves overlooking the sea.",
    "sourceUrl": "https://dscentsation.ng/products/montale-soleil-de-capri-eau-de-parfum-100ml"
  },
  {
    "id": "8287306121355",
    "name": "Valentino Uomo Born In Roma Extradose Parfum 100ml",
    "brand": "Valentino",
    "size": "100ml",
    "concentration": "Parfum",
    "category": "Men",
    "isNiche": false,
    "isGiftSet": false,
    "price": 280000,
    "compareAtPrice": 320000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/valentino_uomo_born_in_roma_extradose_parfum_100ml_1.jpg?v=1780404270",
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/valentino_uomo_born_in_roma_extradose_parfum_100ml-1.jpg?v=1780404269"
    ],
    "description": "Valentino Uomo Born In Roma Extradose Parfum , an intense and captivating fragrance inspired by the timeless spirit of Rome. Crafted for the modern man who embraces confidence, individuality, and elegance, this powerful scent delivers a lasting impression from the very first spray.",
    "sourceUrl": "https://dscentsation.ng/products/valentino-uomo-born-in-roma-extradose-parfum-100ml"
  },
  {
    "id": "8235613421707",
    "name": "Lacoste Touch of Pink EDT 90ml",
    "brand": "Lacoste",
    "size": "90ml",
    "concentration": "Eau de Toilette",
    "category": "Women",
    "isNiche": false,
    "isGiftSet": false,
    "price": 94500,
    "compareAtPrice": 130000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/148_43908690_1.jpg?v=1779116356"
    ],
    "description": "Launched in 2004, this is an intriguing fresh, fruity floral fragrance. It has top notes of coriander leaves, blood oranges and cardamon, middle notes of jasmine, violet leaves and carot seed and base notes of sandalwood, vanilla and musk.",
    "sourceUrl": "https://dscentsation.ng/products/lacoste-touch-of-pink-edt-90ml-for-women"
  },
  {
    "id": "8235587305611",
    "name": "Rosendo Mateu Nº 5 Floral, Amber, Sensual Musk EDP 100ml",
    "brand": "Rosendo Mateu",
    "size": "100ml",
    "concentration": "Eau de Parfum",
    "category": "Unisex",
    "isNiche": true,
    "isGiftSet": false,
    "price": 290000,
    "compareAtPrice": 310000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/rosendo_mateu_n_5_floral_amber_sensual_musk_edp_100ml_perfume.jpg?v=1779115751"
    ],
    "description": "Number 5 by Rosendo Mateu is an exotic and captivating unisex fragrance inspired by a dreamlike flower that exists only through scent and imagination.",
    "sourceUrl": "https://dscentsation.ng/products/rosendo-mateu-nº-5-floral-amber-sensual-musk-edp-100ml-perfume"
  },
  {
    "id": "8226940289163",
    "name": "Prada Paradoxe Intense EDP 90ml",
    "brand": "Prada",
    "size": "90ml",
    "concentration": "Eau de Parfum",
    "category": "Women",
    "isNiche": false,
    "isGiftSet": false,
    "price": 325000,
    "compareAtPrice": 360000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/prada_paradoxe_intense_edp_90ml.jpg?v=1778854663",
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/prada_paradoxe_intense_edp_90ml-1.jpg?v=1778854663"
    ],
    "description": "Prada Paradoxe Intense Eau de Parfum, the new feminine intensity by Prada. This feminine fragrance explores strength through the lens of delicacy. The result is the intense signature of a woman in perpetual self-reinvention, challenging conventions to explore a femininity that is both powerful and delicate.",
    "sourceUrl": "https://dscentsation.ng/products/prada-paradoxe-intense-edp-90ml"
  },
  {
    "id": "8226885075083",
    "name": "Bvlgari Le Gemme Tygar EDP 125ml",
    "brand": "Bvlgari",
    "size": "125ml",
    "concentration": "Eau de Parfum",
    "category": "Men",
    "isNiche": true,
    "isGiftSet": false,
    "price": 890000,
    "compareAtPrice": 1020000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/bvlgari_le_gemme_tygar_edp_125ml.jpg?v=1778852857",
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/bvlgari_le_gemme_tygar_edp_125ml-2.jpg?v=1778852857"
    ],
    "description": "A journey into Kerala, the legendary “Spice Garden of India” and the birthplace of the captivating Tiger’s Eye gemstone. Admired since ancient times for its golden and brown luminous stripes, Tiger’s Eye was believed to possess powerful energy and vision.",
    "sourceUrl": "https://dscentsation.ng/products/bvlgari-le-gemme-tygar-edp-100ml"
  },
  {
    "id": "8226823438475",
    "name": "Escada Show Me Love EDP 100ml",
    "brand": "Escada",
    "size": "100ml",
    "concentration": "Eau de Parfum",
    "category": "Women",
    "isNiche": false,
    "isGiftSet": false,
    "price": 95000,
    "compareAtPrice": 130000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/1093f901-19e3-4d98-89c3-651061e4a774.png?v=1778851387"
    ],
    "description": "Escada Show Me Love Eau de Parfum is a captivating fragrance introduced by Escada in 2022 and crafted by renowned perfumer Alexandra Carlin. Inspired by the glamour of Broadway, this scent blends sweetness and elegance into a truly irresistible composition.",
    "sourceUrl": "https://dscentsation.ng/products/escada-show-me-love-eau-de-parfum-100ml"
  },
  {
    "id": "8223705006219",
    "name": "Creed Queen of Silk EDP 75ml",
    "brand": "Creed",
    "size": "75ml",
    "concentration": "Eau de Parfum",
    "category": "Women",
    "isNiche": true,
    "isGiftSet": false,
    "price": 690000,
    "compareAtPrice": null,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/ed37feb2-bd28-45c0-8b1e-77acbcbcaf61.png?v=1778768624",
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/4a4787a9-a3b9-405a-8741-a95dd24f0ae6.png?v=1778768624"
    ],
    "description": "Queen of Silk emerges as a captivating new fragrance for women from The House of Creed embodying the opulent luster and ethereal softness of silk, a precious fabric treasured since time immemorial for its beauty and delicate touch.",
    "sourceUrl": "https://dscentsation.ng/products/creed-queen-of-silk-edp-100ml"
  },
  {
    "id": "8226891694219",
    "name": "Prada Paradoxe EDP 90ml",
    "brand": "Prada",
    "size": "90ml",
    "concentration": "Eau de Parfum",
    "category": "Women",
    "isNiche": false,
    "isGiftSet": false,
    "price": 285000,
    "compareAtPrice": 310000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/prada_paradoxe_edp_90ml-3.jpg?v=1778853414",
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/prada_paradoxe_edp_90ml_copy_2.jpg?v=1778853414"
    ],
    "description": "Prada Paradoxe Eau de Parfum is a modern feminine fragrance designed for women who embrace every side of their identity without limits. This refillable signature scent by Prada celebrates individuality and self-expression through a sophisticated blend of floral and ambery notes.",
    "sourceUrl": "https://dscentsation.ng/products/prada-paradoxe-edp-90ml"
  },
  {
    "id": "8223402721419",
    "name": "Emporio Armani Power of You EDP 90ml",
    "brand": "Giorgio Armani",
    "size": "90ml",
    "concentration": "Eau de Parfum",
    "category": "Women",
    "isNiche": false,
    "isGiftSet": false,
    "price": 295000,
    "compareAtPrice": 310000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/emporio_armani_power_of_you_edp_75ml_pour_femme-4.jpg?v=1778762256",
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/emporio_armani_power_of_you_edp_75ml_pour_femme-9.jpg?v=1778762256"
    ],
    "description": "Discover Power Of You Eau de Parfum for her, by Emporio Armani. Captured in a ruby-toned, jewel-like bottle, Power of You encapsulates your new gourmand obsession - a sensual concentrate created to be worn from day to night. The fragrance opens with a captivating passion fruit accord, evoking the fruit's purest essence.",
    "sourceUrl": "https://dscentsation.ng/products/emporio-armani-power-of-you-edp-90ml-pour-femme"
  },
  {
    "id": "8323268903051",
    "name": "Montale Fantastic Oud EDP 100ml",
    "brand": "Montale",
    "size": "100ml",
    "concentration": "Eau de Parfum",
    "category": "Unisex",
    "isNiche": true,
    "isGiftSet": false,
    "price": 125000,
    "compareAtPrice": 154000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/montale_fantastic_oud_edp_120ml_perfume.jpg?v=1782296491"
    ],
    "description": "F antastic Oud by Montale is a luxurious and captivating unisex fragrance that celebrates the richness of precious oud blended with warm spices, elegant florals, and creamy woods.",
    "sourceUrl": "https://dscentsation.ng/products/montale-fantastic-oud-edp-100ml-perfume"
  },
  {
    "id": "8223307137163",
    "name": "Tom Ford Lost Cherry EDP 100ml",
    "brand": "Tom Ford",
    "size": "100ml",
    "concentration": "Eau de Parfum",
    "category": "Unisex",
    "isNiche": true,
    "isGiftSet": false,
    "price": 720000,
    "compareAtPrice": 830000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/tom-ford-lost-cherry-edp-100ml.jpg?v=1778759299",
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/tom-ford-lost-cherry-100ml-perfume.jpg?v=1778759299"
    ],
    "description": "Tom Ford Lost Cherry Eau de Parfum 50ml is a bold and seductive unisex fragrance that blends luscious dark cherries with rich woods and warm gourmand notes. Inspired by temptation and indulgence, this luxurious scent delivers a playful sweetness balanced by deep sensuality and sophistication.",
    "sourceUrl": "https://dscentsation.ng/products/tom-ford-lost-cherry-edp-100ml-perfume-for-women"
  },
  {
    "id": "8223266209931",
    "name": "Givenchy L'Interdit Le Parfum 80ml",
    "brand": "Givenchy",
    "size": "80ml",
    "concentration": "Parfum",
    "category": "Women",
    "isNiche": false,
    "isGiftSet": false,
    "price": 255000,
    "compareAtPrice": 310000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/givenchy_l_interdit_le_parfum_80ml.jpg?v=1778758418",
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/givenchy_l_interdit_le_parfum_80ml-1.jpg?v=1778758417"
    ],
    "description": "Givenchy L’Interdit Parfum 80ml is a sensual and sophisticated fragrance crafted for women who embrace elegance, confidence, and mystery. This luxurious scent reinterprets the iconic L’Interdit signature with a richer floral, woody, and balsamic composition that feels both bold and irresistibly refined.",
    "sourceUrl": "https://dscentsation.ng/products/givenchy-linterdit-le-parfum-80ml"
  },
  {
    "id": "8346388791435",
    "name": "Lancome Idole Peach 'n Roses EDP Fruitee 100ml",
    "brand": "Lancome",
    "size": "100ml",
    "concentration": "Eau de Parfum",
    "category": "Women",
    "isNiche": false,
    "isGiftSet": false,
    "price": 249500,
    "compareAtPrice": null,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/lancome_idole_peach_n_roses_edp_100ml-3.jpg?v=1784144572",
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/lancome_idole_peach_n_roses_edp_100ml-1.jpg?v=1784144572"
    ],
    "description": "Lancôme Idôle Peach 'N Roses Eau de Parfum , a vibrant fruity-floral fragrance created for the confident, modern woman. Bursting with juicy sweetness and elegant floral notes, this captivating scent is perfect for everyday wear or special occasions, leaving a radiant, long-lasting impression wherever you go.",
    "sourceUrl": "https://dscentsation.ng/products/lancome-idole-peach-n-roses-edp-fruitee-100ml"
  },
  {
    "id": "8179115982987",
    "name": "Givenchy L'Interdit EDP 80ml 3-Piece Gift Set",
    "brand": "Givenchy",
    "size": "80ml",
    "concentration": "Eau de Parfum",
    "category": "Gift Sets",
    "isNiche": false,
    "isGiftSet": true,
    "price": 235000,
    "compareAtPrice": 290000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/HHy7XkyWMAEo23P.jpg?v=1778242131"
    ],
    "description": "Givenchy presents L’Interdit, a daring fragrance created for the bold, confident woman who lives without limits. A celebration of fearless femininity, this captivating scent invites you to break the rules, embrace your uniqueness, and step into the thrill of the forbidden.",
    "sourceUrl": "https://dscentsation.ng/products/givenchy-linterdit-edp-80ml-3-piece-gift-set-for-women"
  },
  {
    "id": "8175085355147",
    "name": "Van Cleef & Arpels Encens Précieux 75ml",
    "brand": "Van Cleef & Arpels",
    "size": "75ml",
    "concentration": "Eau de Parfum",
    "category": "Men",
    "isNiche": true,
    "isGiftSet": false,
    "price": 220000,
    "compareAtPrice": 275000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/HHpbRUVWAAc0CGD.jpg?v=1778082785"
    ],
    "description": "Encens Précieux, a bold and captivating fragrance from the prestigious Collection Extraordinaire. Inspired by the intense heat of the desert, this scent delivers a rich, smoky elegance that leaves a lasting impression.",
    "sourceUrl": "https://dscentsation.ng/products/van-cleef-arpels-encens-precieux-75-ml-eau-de-parfum-for-men"
  },
  {
    "id": "8323267592331",
    "name": "Montale Chocolate Greedy EDP 100ml",
    "brand": "Montale",
    "size": "100ml",
    "concentration": "Eau de Parfum",
    "category": "Unisex",
    "isNiche": true,
    "isGiftSet": false,
    "price": 125000,
    "compareAtPrice": null,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/f742ae43-a471-45d7-989c-5b386e69a015.png?v=1782296056"
    ],
    "description": "Chocolate Greedy by Montale is a rich, indulgent unisex fragrance that captures the irresistible aroma of a luxurious chocolate dessert.",
    "sourceUrl": "https://dscentsation.ng/products/chocolate-greedy-montale-100ml-edp-100ml-unisex"
  },
  {
    "id": "8175080145035",
    "name": "Van Cleef & Arpels Ambre Imperial EDP 75ml",
    "brand": "Van Cleef & Arpels",
    "size": "75ml",
    "concentration": "Eau de Parfum",
    "category": "Men",
    "isNiche": true,
    "isGiftSet": false,
    "price": 220000,
    "compareAtPrice": 270000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/van_cleef_arpels_ambre_imperial_edp_75ml_for_men1_1.jpg?v=1778081774"
    ],
    "description": "Van Cleef & Arpels Ambre Imperial is a bold and captivating fragrance designed for both men and women, radiating a rich aura of oriental warmth that lingers long after you’ve left the room. Launched in 2015 as part of the prestigious Collection Extraordinaire, it embodies timeless luxury with a modern edge.",
    "sourceUrl": "https://dscentsation.ng/products/van-cleef-arpels-ambre-imperial-edp-75ml-for-men"
  },
  {
    "id": "8175073558667",
    "name": "Van Cleef & Arpels Rêve d’Encens 125ml",
    "brand": "Van Cleef & Arpels",
    "size": "125ml",
    "concentration": "Eau de Parfum",
    "category": "Unisex",
    "isNiche": true,
    "isGiftSet": false,
    "price": 212000,
    "compareAtPrice": 305000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/o.68291_1.jpg?v=1778081039",
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/HHpTG2iW4AQauD5.jpg?v=1778081076"
    ],
    "description": "Van Cleef & Arpels Rêve d’Encens is a deep, mysterious fragrance that explores the darker, more sensual side of the Collection Extraordinaire. Built around the richness of incense, it delivers a smoky, resinous character that feels both spiritual and seductive.",
    "sourceUrl": "https://dscentsation.ng/products/van-cleef-arpels-reve-d-encens-125-ml-eau-de-parfum"
  },
  {
    "id": "8175065432203",
    "name": "Van Cleef & Arpels Rêve d’Ylang 125ml",
    "brand": "Van Cleef & Arpels",
    "size": "125ml",
    "concentration": "Eau de Parfum",
    "category": "Unisex",
    "isNiche": true,
    "isGiftSet": false,
    "price": 220500,
    "compareAtPrice": 310000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/o.68291_6d5d5e8a-6379-4d2b-9efa-6c4708352613.jpg?v=1778079474",
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/HHpPGPuWgAALKRi.jpg?v=1778079446"
    ],
    "description": "Van Cleef & Arpels Rêve d’Ylang is a radiant, elegant fragrance from the Collection Extraordinaire, designed to capture the beauty of sunlit tropical gardens. At its heart lies the luminous ylang-ylang note—creamy, slightly sweet, and softly exotic—creating a scent that feels both luxurious and effortlessly feminine.",
    "sourceUrl": "https://dscentsation.ng/products/van-cleef-arpels-reve-d-ylang-collection-extraordinaire-125-ml-eau-de-parfum"
  },
  {
    "id": "8174883340427",
    "name": "Montale Arabians Tonka EDP 100ml",
    "brand": "Montale",
    "size": "100ml",
    "concentration": "Eau de Parfum",
    "category": "Unisex",
    "isNiche": true,
    "isGiftSet": false,
    "price": 184500,
    "compareAtPrice": 210500,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/montale_arabians_tonka_edp_100ml_1.jpg?v=1778069196",
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/montale_arabians_tonka_edp_100ml-4.jpg?v=1778069196"
    ],
    "description": "Arabians Tonka by Montale is crafted for true lovers of rare and powerful fragrances—those who don’t just wear scents, but make statements with them. Serving as the perfect companion to the iconic Arabians line, this fragrance stands as a bold tribute to the elegance, strength, and mystique of the Arabian horse.",
    "sourceUrl": "https://dscentsation.ng/products/montale-arabians-tonka-edp-100ml"
  },
  {
    "id": "8083119276171",
    "name": "Chanel Chance Eau Fraîche EDP 100ml",
    "brand": "Chanel",
    "size": "100ml",
    "concentration": "Eau de Parfum",
    "category": "Women",
    "isNiche": false,
    "isGiftSet": false,
    "price": 365000,
    "compareAtPrice": null,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/51s7LfevNRL.jpg?v=1772190975"
    ],
    "description": "Experience a luminous twist on a modern classic. Chance Eau Fraîche Eau de Parfum is a vibrant and uplifting fragrance that captures the sparkling essence of life itself. With its 100 ml Eau de Parfum concentration, this scent lingers beautifully on the skin, offering both freshness and depth.",
    "sourceUrl": "https://dscentsation.ng/products/chance-chanel-eau-fraiche-edp-100ml"
  },
  {
    "id": "8061522378891",
    "name": "Amouage Purpose 50 Extrait de Parfum 100ml",
    "brand": "Amouage",
    "size": "100ml",
    "concentration": "Extrait de Parfum",
    "category": "Unisex",
    "isNiche": true,
    "isGiftSet": false,
    "price": 845000,
    "compareAtPrice": 899000,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/AmouagePurpose50ExtraitedeParfuma.jpg?v=1770029364"
    ],
    "description": "Amouage Purpose 50 Extrait de Parfum stands as a powerful olfactory statement, crafted by Quentin Bisch as an emblem of inner fortitude. This luxurious 50% oil concentration delivers an intoxicating composition that transcends gender boundaries.",
    "sourceUrl": "https://dscentsation.ng/products/amouage-purpose-50-extraite-de-parfuma"
  },
  {
    "id": "8052637958283",
    "name": "Salvatore Ferragamo Men's Acqua Essenziale Blu EDT 100ml",
    "brand": "Salvatore Ferragamo",
    "size": "100ml",
    "concentration": "Eau de Toilette",
    "category": "Men",
    "isNiche": true,
    "isGiftSet": false,
    "price": 98000,
    "compareAtPrice": null,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/5a72f17bec0c03110e45f59d7234b1d9.jpg?v=1769073087"
    ],
    "description": "Salvatore Ferragamo Acqua Essenziale Blu is a new men's fragrance Salvatore Ferragamo which arrives on the market in April 2014. The fragrance is inspired by sea water aromas, power of waves and nature. It was constructed as oriental fougere and offers a fine blend of citruses, aromatic herbs, hot resins and precious wood.",
    "sourceUrl": "https://dscentsation.ng/products/salvatore-ferragamo-mens-acqua-essenziale-blu-edt-spray-100ml"
  },
  {
    "id": "8028964487307",
    "name": "Lattafa Asad Elixir 100ml",
    "brand": "Lattafa",
    "size": "100ml",
    "concentration": "Eau de Parfum",
    "category": "Men",
    "isNiche": false,
    "isGiftSet": false,
    "price": 35500,
    "compareAtPrice": 46500,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/lattafa_asad_elixir_edp_100ml-1.jpg?v=1766414969"
    ],
    "description": "Asad Elixir by Lattafa is a bold woody perfume made for men. It has a deep, warm smell that feels rich and modern at the same time. The scent is strong, smells very good, and lasts for many hours, making it a great gift option for someone special or for personal use.",
    "sourceUrl": "https://dscentsation.ng/products/lattafa-asad-elixir-100ml"
  },
  {
    "id": "8028912910475",
    "name": "Atlantis Extrait French Avenue 100ml",
    "brand": "French Avenue",
    "size": "100ml",
    "concentration": "Extrait de Parfum",
    "category": "Unisex",
    "isNiche": false,
    "isGiftSet": false,
    "price": 55950,
    "compareAtPrice": null,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/1-5.webp?v=1766397932"
    ],
    "description": "Atlantis Extrait by French Avenue is a fresh, watery scent made for both women and men. It opens with bright orange, mandarin, and lemon that give a clean and juicy smell. After a while, sweet watermelon mixes with smooth coconut to create a cool tropical feel.",
    "sourceUrl": "https://dscentsation.ng/products/atlantis-extrait-french-avenue-for-women-and-men-100ml"
  },
  {
    "id": "8028908585099",
    "name": "Lattafa Angham EDP 100ml",
    "brand": "Lattafa",
    "size": "100ml",
    "concentration": "Eau de Parfum",
    "category": "Women",
    "isNiche": false,
    "isGiftSet": false,
    "price": 40000,
    "compareAtPrice": null,
    "images": [
      "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/lattafa_angham_edp_100ml-1.jpg?v=1766397033"
    ],
    "description": "Lattafa Angham is a warm and sweet perfume that feels calm and comfortable. It starts with fresh mandarin mixed with ginger and a small spicy touch from pink pepper. After some time, you smell soft lavender and jasmine with sweet praline and cacao. When it dries down, vanilla, amber, and musk come out and stay on the skin for long.",
    "sourceUrl": "https://dscentsation.ng/products/lattafa-angham-edp-100ml"
  }
];

export const CONTACT_PHONE_DISPLAY = '+234 708 049 4001';
export const CONTACT_PHONE_RAW = '2347080494001';
export const FREE_LAGOS_DELIVERY_THRESHOLD = 250000;

export const FEATURED_BRANDS = [
  'Creed',
  'Louis Vuitton',
  'Tom Ford',
  'Givenchy',
  'Chanel',
  'Prada',
  'Yves Saint Laurent',
  'Giorgio Armani',
  'Bvlgari',
  'Van Cleef & Arpels',
  'Amouage',
  'Maison Crivelli',
  'Montale',
  'Gucci',
  'Valentino',
  'Lattafa',
];

export function formatNaira(amount: number): string {
  return '₦' + amount.toLocaleString('en-NG');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}
