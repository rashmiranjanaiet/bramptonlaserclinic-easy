export const site = "https://www.bramptonlaserclinic.com";
export const phone = "647-709-2737",
  tel = "tel:+16477092737";
export const address = "10416 Airport Rd, Brampton, ON L6R 3J6";
export const maps =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Brampton Laser Clinic, " + address + ", Canada");
export const beforeAfterPath = "/clinical-studies/before-after";
export const skinTypingPath = "/clinical-studies/skin-typing";
export const links = [
  "Home",
  "Clinical Studies",
  "Price List",
  "Dermaloca Facials",
  "Before & After",
  "Treatments",
  "Testimonials",
  "Location",
];
export function navigationHref(label: string) {
  if (label === "Home") return "/";
  if (label === "Before & After") return beforeAfterPath;
  return "/" + label.toLowerCase().replaceAll(" ", "-");
}
export const services = [
  [
    "Laser Hair",
    "Removal",
    "gall-2",
    "Explore laser hair removal for the face and body, with single sessions and packages for individual areas.",
  ],
  [
    "Skin",
    "Rejuvenation",
    "gall-5",
    "Talk to the clinic about changes in skin tone, visible pigmentation and photofacial options.",
  ],
  [
    "Lash",
    "Extensions",
    "gall-12",
    "Choose a lash length and style with the clinic, from a subtle accent to a fuller lash line.",
  ],
  [
    "Lash",
    "Lift",
    "page1-img2",
    "A lift curls your natural lashes. Discuss the shape you prefer and how to care for your lashes afterwards.",
  ],
  [
    "Micro",
    "blading",
    "7",
    "Explore eyebrow shaping with fine, hair-like strokes. Ask about brow mapping, colour and aftercare.",
  ],
  [
    "Facial",
    "Vessels",
    "gall-6",
    "Discuss visible facial vessels and ask which areas the clinic can treat.",
  ],
  [
    "Skin",
    "Typing",
    "gall-3",
    "Ask how your skin type and history inform a consultation and treatment choices.",
  ],
  [
    "Vascular",
    "Lesions",
    "gall-1",
    "Browse the clinic’s clinical studies on visible vessels and discuss your concerns with the team.",
  ],
  [
    "Dermaloca",
    "Facials",
    "facial",
    "Explore the clinic’s 60 and 75 minute facial options and discuss your skincare routine.",
  ],
].map(([first, last, image, description]) => ({
  first,
  last,
  image,
  description,
  name: first + (first === "Micro" ? "" : " ") + last,
}));
export const prices: [string, number][] = [
  ["Upper Lips", 30],
  ["Chin", 40],
  ["Half Face", 60],
  ["Full Face", 100],
  ["Shoulders", 70],
  ["Underarms", 60],
  ["Half Arms", 80],
  ["Full Arms", 150],
  ["Half Legs", 100],
  ["Full Legs", 200],
  ["Bikini Line", 60],
  ["Bikini (french)", 80],
  ["Brazilian", 100],
  ["Chest", 80],
  ["Full Back", 250],
  ["Stomach", 100],
  ["Hands/Feet", 50],
  ["Sideburns", 50],
  ["Buttocks", 100],
  ["Back and Shoulder", 300],
];
export const questions = [
  [
    "Where is the clinic?",
    address + ". Open the directions link under Location to plan your visit.",
  ],
  [
    "Can I book a single session?",
    "The Price List includes single treatments and discounted packages for hair removal and photo facials. Call to confirm the current price for your area.",
  ],
  [
    "How can I schedule a consultation?",
    "Call " +
      phone +
      " to discuss treatments, opening hours and appointment availability.",
  ],
  [
    "Testimonials",
    "The clinic has yet to publish client testimonials. If you have questions about an appointment, please contact the team directly.",
  ],
];
export const facials = [
  ["Hydration Facial", 60, 60],
  ["Deep Cleansing Facial", 75, 75],
  ["Age-Defying Facial", 75, 90],
  ["Men’s Facial", 60, 60],
  ["Acne Facial", 75, 75],
] as const;

export const facialDetails = [
  {
    name: "Hydration Facial",
    minutes: 60,
    price: 60,
    image: "f1",
    description:
      "A gentle beauty break personalized to the needs of your skin. The clinic describes a refreshed, re-energized complexion.",
  },
  {
    name: "Deep Cleansing Facial",
    minutes: 75,
    price: 75,
    image: "f2",
    description:
      "A personalized facial focused on cleansing and helping skin feel balanced.",
  },
  {
    name: "Acne Facial",
    minutes: 75,
    price: 75,
    image: "f5",
    description:
      "Deep cleansing and exfoliation followed by extractions, massage and a concentrated serum.",
  },
  {
    name: "Age-Defying Facial",
    minutes: 75,
    price: 90,
    image: "f3",
    description:
      "A facial designed to address the appearance of fine lines and uneven tone.",
  },
  {
    name: "Men’s Facial",
    minutes: 60,
    price: 60,
    image: "f4",
    description:
      "Deep cleansing, exfoliation and extractions followed by a hand and shoulder massage and customized masque.",
  },
] as const;

export function serviceHref(index: number) {
  return [
    "/treatments/hair-removal",
    "/treatments/skin-rejuvenation",
    "/treatments/lash-extensions",
    "/treatments/lash-lift",
    "/treatments/microblading",
    "/treatments/facial-vessels",
    skinTypingPath,
    "/clinical-studies/vascular-lesions",
    "/dermaloca-facials",
  ][index];
}
