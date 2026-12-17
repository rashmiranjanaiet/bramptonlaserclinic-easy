export const treatmentDetails = [
  {
    slug: "overview",
    title: "Treatment overview",
    image: "/images/price-list/stomach-back.webp",
    source: "over-view.html",
    intro:
      "Explore the clinic’s published treatment categories, then speak with the team about your goals, skin history and suitability.",
    sections: [
      {
        heading: "Light based services",
        body: "The original clinic guide discusses hair reduction, skin rejuvenation and visible vessel treatments. Hair removal targets pigment in hair; rejuvenation and vascular treatments use selected light to target pigment or blood vessels.",
      },
      {
        heading: "Beauty services",
        body: "The clinic also lists lash lifts, lash extensions and microblading. These services focus on natural lashes and eyebrow shape rather than light based skin treatment.",
      },
      {
        heading: "Your consultation",
        body: "Ask which services and devices are currently offered, what preparation is needed and how many visits may be appropriate for you.",
      },
    ],
  },
  {
    slug: "hair-removal",
    title: "Hair Removal",
    image: "gall-2.jpg",
    source: "hair-removal1.html",
    intro:
      "The clinic’s original guide describes laser and intense pulsed light (IPL) treatments for unwanted facial and body hair.",
    sections: [
      {
        heading: "How it works",
        body: "Selected wavelengths are absorbed by pigment in the hair. The resulting heat is intended to impair structures that grow new hair. Cooling can help protect the skin surface and improve comfort.",
      },
      {
        heading: "Treatment areas",
        body: "The original guide lists the face, back, chest, legs, bikini line and underarms. The current price list also includes upper lip, chin, shoulders and arms.",
      },
      {
        heading: "Planning a course",
        body: "Hair growth cycles mean several sessions may be discussed. Results and suitability vary with skin tone, hair colour, area and device settings. Ask the clinic which technology it currently uses.",
      },
    ],
  },
  {
    slug: "skin-rejuvenation",
    title: "Skin Rejuvenation",
    image: "gall-5.jpg",
    source: "skin-rejuvenation.html",
    intro:
      "The original clinic guide discusses light based options for visible pigment and vessel concerns.",
    sections: [
      {
        heading: "How it works",
        body: "Laser or pulsed light can be selected so a skin target absorbs energy as heat. Melanin is a target for some pigmented spots, while hemoglobin is a target for some visible vessels.",
      },
      {
        heading: "Concerns described by the clinic",
        body: "The source discusses sun damage, uneven pigmentation, rosacea and visible vessels. These conditions have different causes, so a consultation is needed to decide whether a light based treatment is suitable.",
      },
      {
        heading: "What to ask",
        body: "Ask about expected visits, preparation, recovery, risks for your skin tone and whether the clinic offers the device described in its older guide.",
      },
    ],
  },
  {
    slug: "facial-vessels",
    title: "Facial Vessels",
    image: "gall-6.jpg",
    source: "facial-vessels.html",
    intro:
      "The original clinic page focuses on visible facial vessels and light based vascular treatment.",
    sections: [
      {
        heading: "What are visible vessels?",
        body: "The original guide mentions telangiectasia, rosacea related redness, angiomas, hemangiomas and other vascular marks. Their size and depth can differ.",
      },
      {
        heading: "How light treatment works",
        body: "Selected wavelengths can be absorbed by hemoglobin in a vessel. Heat may damage the targeted vessel so its appearance can fade over time.",
      },
      {
        heading: "Individual assessment",
        body: "A clinician should identify the mark and assess skin type before treatment. The original page discusses a Palomar MaxG handpiece; ask the clinic whether it currently uses this equipment.",
      },
    ],
  },
  {
    slug: "lash-lift",
    title: "Lash Lift",
    image: "gall-11.jpg",
    source: "lash-lift.html",
    intro:
      "A lash lift curls and raises your natural lashes for a more open looking lash line.",
    sections: [],
  },
  {
    slug: "lash-extensions",
    title: "Lash Extensions",
    image: "gall-12.jpg",
    source: "lash-extensions.html",
    intro:
      "Lash extensions can add length and fullness to create a subtle or more defined eye look.",
    sections: [],
  },
  {
    slug: "microblading",
    title: "Microblading",
    image: "gall-13.jpg",
    source: "microblading.html",
    intro:
      "Microblading is listed by the clinic as a semi permanent eyebrow shaping service.",
    sections: [],
  },
] as const;
