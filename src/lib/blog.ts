export type BlogSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  points?: { label: string; text: string }[];
  image?: { src: string; alt: string; width: number; height: number; caption: string };
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  dateLabel: string;
  readTime: string;
  image: { src: string; alt: string; width: number; height: number };
  intro: string[];
  sections: BlogSection[];
  sources: { title: string; href: string }[];
};

export const SITE_URL = "https://alviva.app";

export const posts: BlogPost[] = [
  {
    slug: "chicken-biryani-calories",
    title: "Chicken Biryani Calories: Portions & Nutrition Explained",
    description: "How many calories are in chicken biryani? Compare published serving examples, understand recipe differences and learn what a food photo can tell you.",
    category: "Food & Nutrition",
    date: "2026-12-28",
    dateLabel: "December 28, 2026",
    readTime: "5 min read",
    image: { src: "/images/blog/chicken-biryani.webp", alt: "Chicken biryani with golden basmati rice, chicken pieces, fried onions and cucumber raita", width: 1440, height: 810 },
    intro: [
      "Chicken biryani is a fragrant rice and chicken dish enjoyed across South Asia and around the world. Its energy and nutrients depend on the recipe and serving size, not just the name of the dish.",
      "Published examples range from an NHS Fife recipe containing 267 kcal per serving to a US packaged meal listing 380 kcal and a UK packaged meal listing 525 kcal. These are individual examples, not a universal range or recommended portions."
    ],
    sections: [
      { id: "serving-examples", heading: "How many calories are in chicken biryani?", paragraphs: ["Compare the published nutritional information below. The recipes and quantities differ, so the figures are not directly interchangeable.", "A plate, bowl or takeaway container has no standard weight. A product label or recipe-specific nutrition information is more relevant than a generic number for every biryani."] },
      { id: "per-100g", heading: "Chicken biryani calories per 100 grams", paragraphs: ["The US 255 g tray listed at 380 kcal works out to approximately 149 kcal per 100 g. This is specific to that product, not all biryani.", "US Nutrition Facts labels generally report nutrition per declared serving. UK nutrition labels often also report energy per 100 g or 100 ml. A label serving is a reference quantity, not an instruction about how much to eat."] },
      { id: "ingredients", heading: "What affects the nutrition of chicken biryani?", image: { src: "/images/blog/biryani-ingredients.webp", alt: "Basmati rice, chicken, ghee, spices, fried onions, yogurt and coriander arranged in separate bowls", width: 1200, height: 675, caption: "Illustrative ingredients: every recipe uses different quantities." }, points: [
        { label: "Rice", text: "Basmati rice provides carbohydrates, with cooked weight affected by water absorption." },
        { label: "Chicken", text: "Breast, thigh and skin-on pieces differ in protein and fat composition." },
        { label: "Cooking fat", text: "Oil and ghee contribute energy; the amount varies across recipes." },
        { label: "Other ingredients", text: "Fried onions, yogurt, nuts, potatoes and sauces change the final dish." },
        { label: "Accompaniments", text: "Raita, chutney and other sides have their own nutritional values." }
      ]},
      { id: "homemade-vs-takeaway", heading: "Homemade vs restaurant biryani", paragraphs: ["Family recipes and restaurant dishes can use different amounts of chicken, rice and cooking fat. Even two portions from the same restaurant may differ in weight.", "When available, use the nutrition information for that specific recipe or product. Otherwise, a food diary estimate should remain explicitly approximate."] },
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
