export type BlogPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  credit: { author: string; source: string; license: string; licenseUrl: string };
};

export type BlogSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  points?: { label: string; text: string }[];
  table?: { caption: string; rows: { label: string; href: string; amount: string; energy: string }[] };
  image?: BlogPhoto;
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  dateLabel: string;
  dateModified: string;
  readTime: string;
  image: BlogPhoto;
  intro: string[];
  sections: BlogSection[];
  sources: { title: string; href: string }[];
};

export const SITE_URL = "https://alviva.app";

export const posts: BlogPost[] = [
  {
    "slug": "croissant-calories",
    "title": "Croissant Calories: Butter, Chocolate & Almond Nutrition",
    "description": "How many calories are in a croissant? Compare plain butter, chocolate and almond croissants from US and UK nutrition labels, and learn why size and fillings matter.",
    "category": "Food & Nutrition",
    "date": "2026-12-29",
    "dateLabel": "December 29, 2026",
    "readTime": "6 min read",
    "image": {
      "src": "/images/blog/photographs/croissant-hero.webp",
      "alt": "Golden crescent-shaped croissants and other pastries on a bakery tray",
      "width": 1440,
      "height": 810,
      "caption": "An assortment of baked pastries; the photograph does not represent a particular nutrition-label serving.",
      "credit": {
        "author": "Dr. Manavpreet Kaur",
        "source": "https://commons.wikimedia.org/wiki/File:Croissants_1.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
      }
    },
    "intro": [
      "How many calories are in a croissant? Starbucks in the US lists 250 calories for its butter croissant. Tesco Finest in the UK lists 253 kcal for a 61 g all-butter croissant. Chocolate and almond pastries have their own nutrition labels.",
      "The name of a pastry alone does not tell you its nutritional value. The recipe, weight and filling all matter. The examples in this guide come from published US and UK product information."
    ],
    "sections": [
      {
        "id": "serving-examples",
        "heading": "How many calories are in one croissant?",
        "paragraphs": [
          "The nutrition labels below show why it is useful to distinguish a plain croissant from one filled with chocolate or almonds. Each number is for the declared serving of that specific product; these pastries differ in weight, recipe and ingredients.",
          "The figures reflect the published labels at the time of writing. Bakery recipes and menu items may change, so the current product information is the best reference."
        ],
        "table": {
          "caption": "Published US and UK croissant nutrition examples",
          "rows": [
            {
              "label": "Starbucks butter croissant (US)",
              "href": "https://www.starbucks.com/menu/product/1033/single",
              "amount": "One pastry",
              "energy": "250 kcal"
            },
            {
              "label": "Tesco Finest all butter croissant (UK)",
              "href": "https://www.tesco.com/shop/en-GB/products/257005808",
              "amount": "One 61 g pastry",
              "energy": "253 kcal"
            },
            {
              "label": "Starbucks chocolate croissant (US)",
              "href": "https://www.starbucks.com/menu/product/1028/single",
              "amount": "One pastry",
              "energy": "300 kcal"
            },
            {
              "label": "Pret chocolate croissant (UK)",
              "href": "https://www.pret.co.uk/en-GB/pret-delivers/products/UK005671/chocolate-croissant",
              "amount": "One serving",
              "energy": "350 kcal"
            },
            {
              "label": "Pret almond croissant (UK)",
              "href": "https://www.pret.co.uk/en-GB/products/UK005667/almond-croissant",
              "amount": "One serving",
              "energy": "382 kcal"
            }
          ]
        }
      },
      {
        "id": "types",
        "heading": "Butter vs chocolate vs almond croissant",
        "image": {
          "src": "/images/blog/photographs/croissant-chocolate.webp",
          "alt": "Chocolate-drizzled pain au chocolat with a baked layered crust",
          "width": 1440,
          "height": 1080,
          "caption": "Pain au chocolat is a chocolate-filled laminated pastry. This is not a photograph of any branded product in the table.",
          "credit": {
            "author": "Kiwima",
            "source": "https://commons.wikimedia.org/wiki/File:Pain_Au_Chocolat.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
          }
        },
        "paragraphs": [
          "A plain butter croissant gets its character from the dough and layers of butter. Chocolate pastries, often called pain au chocolat in France, include chocolate inside laminated pastry; the name and shape vary by bakery. Almond croissants may contain almond paste or cream, sugar and sliced almonds.",
          "The filling changes the nutrient composition, but it is not possible to rank every pastry simply by its type. A larger plain croissant may contain more energy than a smaller filled pastry. The published examples above are useful comparisons, not standardised samples."
        ]
      },
      {
        "id": "almond",
        "heading": "What is in an almond croissant?",
        "paragraphs": [
          "An almond croissant may be topped with sliced almonds and powdered sugar, and can contain an almond-based filling. Pret UK lists 382 kcal and 7.8 g protein per serving of its almond croissant. The values apply only to that specific product."
        ],
        "image": {
          "src": "/images/blog/photographs/croissant-almond.webp",
          "alt": "Almond croissant topped with sliced almonds and powdered sugar on a white plate",
          "width": 1440,
          "height": 1080,
          "caption": "An almond croissant photographed at Bread & Milk, not the Pret product in the nutrition table.",
          "credit": {
            "author": "Andy Li",
            "source": "https://commons.wikimedia.org/wiki/File:Almond_croissant_-_Bread_%26_Milk_2024-06-27.jpg",
            "license": "CC0 1.0",
            "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
          }
        }
      },
      {
        "id": "nutrition",
        "heading": "Croissant nutrition: carbs, fat and protein",
        "image": {
          "src": "/images/blog/photographs/croissant-cross-section.webp",
          "alt": "Cut croissant showing the airy layered interior",
          "width": 1440,
          "height": 1080,
          "caption": "A real croissant cross-section showing layers created by laminated dough.",
          "credit": {
            "author": "SKopp",
            "source": "https://commons.wikimedia.org/wiki/File:Croissant%2C_cross_section.jpg",
            "license": "CC BY-SA 3.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
          }
        },
        "paragraphs": [
          "Wheat flour contributes carbohydrates, and butter contributes fat. Croissants also contain some protein from flour and other ingredients. Added chocolate or almond filling changes the composition.",
          "For instance, the Tesco Finest 61 g plain croissant declares 26.8 g carbohydrate, 13.6 g fat and 4.9 g protein. Its label lists 8.4 g saturates, 5.4 g sugars and 1.7 g fibre. These numbers represent that product, rather than every homemade or bakery croissant.",
          "Ingredients and allergens vary too. Typical butter croissants contain wheat and milk; some recipes also contain eggs, and almond varieties contain tree nuts. Check the current ingredient and allergen information of the exact item."
        ]
      },
      {
        "id": "size",
        "heading": "Croissant calories per 100 grams and different sizes",
        "paragraphs": [
          "Croissants sold as mini, regular or large do not have universal weights. A per-100-gram declaration allows comparison between products without relying on the names of their sizes. Tesco Finest lists 415 kcal per 100 g for its all butter croissant, as well as 253 kcal for a 61 g pastry.",
          "A café pastry, a frozen ready-to-bake product and a homemade croissant can have different weights, moisture levels and ingredients. For packaged products, pay attention to whether the nutrition label refers to the food as sold or after baking. A serving on the packaging is a reference quantity, not a recommendation."
        ]
      },
      {
        "id": "photo-estimates",
        "heading": "Can you identify a croissant from a food photo?",
        "paragraphs": [
          "A food photo can help identify visible features such as the croissant's shape, crust and almond topping. It cannot reliably reveal how much butter is in the dough, the weight of the pastry or the amount of filling hidden inside. Lighting, scale and camera angle also affect photo-based estimates.",
          "Alviva is developing a photo-based food diary that helps people identify foods, review estimates and record meals. It is currently in testing. When a manufacturer's nutrition label is available, that product-specific information is more informative than a generic photo estimate."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "points": [
          {
            "label": "How many calories are in a plain croissant?",
            "text": "Published examples include Starbucks US butter croissant at 250 kcal and Tesco Finest at 253 kcal per 61 g pastry. The recipe and quantity determine the value."
          },
          {
            "label": "Are all chocolate croissants the same?",
            "text": "No. Starbucks US lists 300 kcal per chocolate croissant, while Pret UK lists 350 kcal per serving. Their formulations and serving quantities may differ."
          },
          {
            "label": "Does an almond croissant contain protein?",
            "text": "Yes. Pret UK lists 7.8 g protein per serving of its almond croissant. This is specific to that product."
          },
          {
            "label": "Can a photo determine exact croissant calories?",
            "text": "No. A food photo is an estimate, not a measurement of ingredients or weight. Use product-specific information where available."
          }
        ]
      }
    ],
    "sources": [
      {
        "title": "Starbucks US — Butter Croissant",
        "href": "https://www.starbucks.com/menu/product/1033/single"
      },
      {
        "title": "Tesco UK — Finest All Butter Croissants",
        "href": "https://www.tesco.com/shop/en-GB/products/257005808"
      },
      {
        "title": "Starbucks US — Chocolate Croissant",
        "href": "https://www.starbucks.com/menu/product/1028/single"
      },
      {
        "title": "Pret UK — Chocolate Croissant",
        "href": "https://www.pret.co.uk/en-GB/pret-delivers/products/UK005671/chocolate-croissant"
      },
      {
        "title": "Pret UK — Almond Croissant",
        "href": "https://www.pret.co.uk/en-GB/products/UK005667/almond-croissant"
      }
    ],
    "dateModified": "2026-12-29"
  },
  {
    slug: "chicken-biryani-calories",
    title: "Chicken Biryani Calories: Portions & Nutrition Explained",
    description: "How many calories are in chicken biryani? Compare published serving examples, understand recipe differences and learn what a food photo can tell you.",
    category: "Food & Nutrition",
    date: "2026-12-28",
    dateLabel: "December 28, 2026",
    dateModified: "2026-12-29",
    readTime: "5 min read",
    image: {"src": "/images/blog/photographs/biryani-restaurant-hero.webp", "alt": "Close-up of Hyderabadi chicken biryani with golden basmati rice and pieces of chicken on a white plate", "width": 1440, "height": 960, "caption": "Hyderabadi chicken biryani photographed at Deccan Kabab; portion weight and nutrition are not measured.", "credit": {"author": "Garrett Ziegler", "source": "https://commons.wikimedia.org/wiki/File:Hyderabadi_Chicken_Biryani.jpg", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"}},
    intro: [
      "A serving of chicken biryani has no single calorie value. A homemade recipe, a takeaway portion and a packaged tray may have different weights and amounts of rice, chicken and cooking fat.",
      "Published examples range from an NHS Fife recipe containing 267 kcal per serving to a US packaged meal listing 380 kcal and a UK packaged meal listing 525 kcal. These are individual examples, not a universal range or recommended portions."
    ],
    sections: [
      { id: "serving-examples", heading: "How many calories are in chicken biryani?", paragraphs: ["Compare the published nutritional information below. The recipes and quantities differ, so the figures are not directly interchangeable.", "A plate, bowl or takeaway container has no standard weight. A product label or recipe-specific nutrition information is more relevant than a generic number for every biryani."] },
      { id: "per-100g", heading: "Chicken biryani calories per 100 grams", image: {"src": "/images/blog/photographs/biryani-home-cooked.webp", "alt": "A plate of Hyderabadi chicken dum biryani with mint garnish and white and golden rice", "width": 1440, "height": 1080, "caption": "A plated chicken dum biryani. The photograph does not establish the serving weight or calorie content.", "credit": {"author": "Soumyasmita Mallick", "source": "https://commons.wikimedia.org/wiki/File:Hyderabadi_Chicken_biriyani.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}}, paragraphs: ["The US 255 g tray listed at 380 kcal works out to approximately 149 kcal per 100 g. This is specific to that product, not all biryani.", "US Nutrition Facts labels generally report nutrition per declared serving. UK nutrition labels often also report energy per 100 g or 100 ml. A label serving is a reference quantity, not an instruction about how much to eat."] },
      { id: "ingredients", heading: "What affects the nutrition of chicken biryani?", image: {"src": "/images/blog/photographs/biryani-ingredients.webp", "alt": "Fresh coriander leaves, peeled garlic cloves and purple onions", "width": 1440, "height": 714, "caption": "Coriander, garlic and onions are among ingredients used in some biryani recipes.", "credit": {"author": "Poojasasikumar", "source": "https://commons.wikimedia.org/wiki/File:Ingredients_in_food.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}}, points: [
        { label: "Rice", text: "Basmati rice provides carbohydrates, with cooked weight affected by water absorption." },
        { label: "Chicken", text: "Breast, thigh and skin-on pieces differ in protein and fat composition." },
        { label: "Cooking fat", text: "Oil and ghee contribute energy; the amount varies across recipes." },
        { label: "Other ingredients", text: "Fried onions, yogurt, nuts, potatoes and sauces change the final dish." },
        { label: "Accompaniments", text: "Raita, chutney and other sides have their own nutritional values." }
      ]},
      { id: "homemade-vs-takeaway", heading: "Homemade vs restaurant biryani", image: {"src": "/images/blog/photographs/biryani-hyderabad.webp", "alt": "Close-up of Hyderabadi chicken biryani with long-grain rice and browned chicken on a red plate", "width": 1440, "height": 954, "caption": "Chicken biryani photographed in Hyderabad; restaurant and home-cooked recipes may vary.", "credit": {"author": "FoodPlate", "source": "https://commons.wikimedia.org/wiki/File:Chicken_Biryani_from_the_streets_of_Hyderabad.JPG", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}}, paragraphs: ["Family recipes and restaurant dishes can use different amounts of chicken, rice and cooking fat. Even two portions from the same restaurant may differ in weight.", "When available, use the nutrition information for that specific recipe or product. Otherwise, a food diary estimate should remain explicitly approximate."] },
      { id: "photo-estimates", heading: "Can AI estimate calories from a photo of biryani?", paragraphs: ["A photo-based nutrition tool can recognize visible foods and estimate their portions. Mixed dishes are challenging: oil absorbed during cooking, the rice beneath chicken pieces and ingredients hidden inside the dish are not reliably visible.", "Alviva is developing a photo-based food diary. The workflow is to photograph a meal, review the suggested foods and portions, and log the estimate. A photo is not a laboratory measurement. Alviva is currently in testing."] },
      { id: "faq", heading: "Frequently asked questions", points: [
        { label: "How many calories are in one plate of chicken biryani?", text: "There is no standard plate size. Published recipes and packaged products have different quantities and nutritional values." },
        { label: "Does chicken biryani contain protein?", text: "Yes. Chicken provides protein and rice provides carbohydrates. The NHS Fife recipe example lists 15.1 g of protein per serving without accompanying sides." },
        { label: "Can an AI scanner give exact calories?", text: "No. Photo recognition yields an estimate; exact ingredient quantities and a product or recipe-specific source can provide more precise information." },
        { label: "What source should I use for a packaged biryani?", text: "Use the current nutrition label for that specific product, since recipes and labeling may change." }
      ]}
    ],
    sources: [
      { title: "NHS Fife — Takeaway cookbook, chicken biryani (p. 27)", href: "https://www.nhsfife.org/media/en4zry0a/takeaway-cookbook.pdf#page=27" },
      { title: "Target — Deep Indian Kitchen chicken biryani nutrition label", href: "https://www.target.com/p/-/A-89908111" },
      { title: "Tesco — Chicken tikka biryani nutrition label", href: "https://www.tesco.com/shop/en-GB/products/321964065" },
      { title: "FDA — What is on the Nutrition Facts label", href: "https://www.fda.gov/food/nutrition-facts-label/whats-nutrition-facts-label" },
      { title: "NHS — Food labels", href: "https://www.nhs.uk/Live-well/eat-well/food-guidelines-and-food-labels/how-to-read-food-labels/" }
    ]
  }
];

export function findPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
