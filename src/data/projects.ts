import { FULL, IMG } from "@/lib/images";
import type { ProjectType } from "@/lib/estimate";

export type ProjectCategory = "Residence" | "Commercial";

export interface ProjectImage {
  src: string;
  alt: string;
  cropWatermark?: boolean;
}

export interface ProjectChapter {
  no: string;
  title: string;
  narrative: string;
  images: ProjectImage[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  category: ProjectCategory;
  place: string;
  year: string;
  scope: string;
  spaces: string;
  quoteType: ProjectType;
  cover: string;
  coverAlt: string;
  cropCoverWatermark?: boolean;
  hook: string;
  summary: string;
  brief: string;
  challenge: string;
  solution: string;
  materials: string[];
  chapters: ProjectChapter[];
}

export interface CraftDetail {
  id: string;
  title: string;
  room: string;
  src: string;
  full: string;
  alt: string;
  story: string;
  cropWatermark?: boolean;
  projectSlug?: string;
}

export interface StudioNote {
  no: string;
  title: string;
  area: string;
  note: string;
}

export const PROJECTS: CaseStudy[] = [
  {
    slug: "rv-salon-studio",
    title: "RV Salon Studio & Rutu Makeover",
    category: "Commercial",
    place: "Pune",
    year: "2025",
    scope: "Turnkey Commercial",
    spaces: "Bridal Suite · Hair & Nail Floor · Lounge",
    quoteType: "workspace",
    cover: IMG.image26,
    coverAlt:
      "Bridal makeup suite with baroque gold mirrors, crystal chandeliers and floating vanity at RV Salon Studio in Pune",
    hook: "Two distinct atmospheres—a regal bridal suite and a sculptural hair studio—choreographed under one roof.",
    summary:
      "A boutique Pune salon balancing intimate bridal calm with the energy of an everyday hair and nail studio.",
    brief:
      "Rutu Makeover needed a single commercial space in Pune capable of hosting brides during unhurried morning preparations while running a busy hair, styling, and nail floor right next door.",
    challenge:
      "Fitting three distinct client experiences—bridal vanity, active styling stations, and a welcoming waiting bar—into a compact footprint without letting clutter or equipment dominate the mood.",
    solution:
      "We divided the plan into two unmistakable visual chapters. The bridal suite wears deep royal navy, baroque gold mirrors, and warm crystal chandeliers. The main salon floor shifts to sculptural ivory 3D wave paneling, arched LED styling mirrors, cognac leather chairs, and a matte black steel retail frame above custom patterned storage.",
    materials: [
      "Royal Navy Matte",
      "Carved Antique Gold",
      "3D Wave Wall Panels",
      "Arched LED Mirrors",
      "Cognac Quilted Leather",
      "Matte Black Steel & Glass",
    ],
    chapters: [
      {
        no: "01",
        title: "The Bridal Makeup Suite",
        narrative:
          "Framed by a full-length floating vanity with concealed drawers, five baroque gold mirrors pair with warm wall sconces and crystal chandeliers so makeup tones read accurately while feeling quietly celebratory.",
        images: [
          {
            src: FULL.image26,
            alt: "Wide view of the five-station bridal makeup vanity with antique gold mirrors",
          },
          {
            src: FULL.image01,
            alt: "Bridal suite makeup mirrors paired with warm sconces and patterned wallpaper",
          },
          {
            src: FULL.image02,
            alt: "Royal navy feature wall with Rutu Makeover brass signage beneath a crystal chandelier",
          },
          {
            src: FULL.image03,
            alt: "Corner bridal prep station with ornate gold mirror and floating storage",
          },
          {
            src: FULL.image04,
            alt: "Carved timber arch frame beneath crystal chandelier in the bridal suite",
          },
        ],
      },
      {
        no: "02",
        title: "The Hair & Nail Studio",
        narrative:
          "Behind the bridal suite, crisp arched LED mirrors sit flush against textured ivory wave paneling. Deep cognac chairs and patterned blue-grey cabinetry ground the room, while a curved steel-and-glass shelf organizes products cleanly off the floor.",
        images: [
          {
            src: FULL.image08,
            alt: "Main salon styling floor with arched LED mirrors, wave wall panels and cognac chairs",
          },
          {
            src: FULL.image06,
            alt: "Side perspective of the styling stations and custom patterned storage cabinets",
          },
          {
            src: FULL.image05,
            alt: "Curved matte black steel and glass display rack built above salon cabinetry",
          },
        ],
      },
      {
        no: "03",
        title: "The Waiting Lounge & Nail Bar",
        narrative:
          "A scalloped teal velvet loveseat and sculpted ottoman anchor the arrival zone, paired with a circular wall-mounted nail lacquer display and custom RV Studio signage.",
        images: [
          {
            src: FULL.image07,
            alt: "Teal velvet scalloped lounge sofa beneath RV Salon Studio wall lettering",
          },
        ],
      },
    ],
  },
  {
    slug: "maratha-heritage-residence",
    title: "The Maratha Heritage Residence",
    category: "Residence",
    place: "Pune",
    year: "2024",
    scope: "Full Home Interior",
    spaces: "Entry Foyer · Living Hall · Mandir · Master Suite",
    quoteType: "full-home",
    cover: IMG.image32,
    coverAlt:
      "Living room with warm timber slat soffit, slate-blue TV wall and backlit Maratha arch console in Pune",
    hook: "A contemporary Pune home anchored by a backlit Rajmudra arch and a gold-engraved family Mandir.",
    summary:
      "Warm modern residential planning rooted in Maharashtrian craft, devotional stillness, and layered evening lighting.",
    brief:
      "A Pune family wanted a serene, modern home that still felt unmistakably theirs—honoring their reverence for Chhatrapati Shivaji Maharaj and giving daily prayer a dignified architectural niche.",
    challenge:
      "Integrating bold cultural iconography and generous closed storage into a clean apartment envelope so the living hall stayed airy, calm, and cohesive after dark.",
    solution:
      "We paired a walnut-slat soffit and cove-lit ceiling with a faceted slate-blue TV unit, keeping electronics tidy on a floating white console. Beside it, a custom Maratha arch frames a backlit Rajmudra plaque above geometric white-and-brass cabinetry, complemented by a stone-textured Ganesh Mandir and an angular LED headboard in the master suite.",
    materials: [
      "Walnut Timber Slats",
      "Slate-Blue Faceted Paneling",
      "Brushed Brass Hardware",
      "Warm 3000K Cove Lighting",
      "Stone-Textured Mandir",
      "Marble-Veined Laminate",
    ],
    chapters: [
      {
        no: "01",
        title: "Entry & Brass Jaali Foyer",
        narrative:
          "A geometric brass jaali safety door sets the tone before you even step inside. Just past the threshold, a compact under-lit foyer unit handles footwear, bags, and evening keys without narrowing the entry passage.",
        images: [
          {
            src: FULL.image11,
            alt: "Geometric brass jaali safety door opening onto an illuminated white-and-walnut entry foyer unit",
          },
        ],
      },
      {
        no: "02",
        title: "Living Hall & Rajmudra Arch",
        narrative:
          "Warm cove lighting glides along a crisp recessed ceiling while walnut slats define the side gallery. The custom arch console becomes the emotional anchor of the room, glowing softly behind the Rajmudra seal.",
        images: [
          {
            src: FULL.image32,
            alt: "Completed living hall with timber slat soffit, cove ceiling, slate TV wall and backlit Rajmudra console",
          },
          {
            src: FULL.image14,
            alt: "Straight view of the living hall showcasing the slate-blue TV wall and arched console",
            cropWatermark: true,
          },
          {
            src: FULL.image12,
            alt: "Side view from the living room looking down toward the backlit heritage plaque and brass door",
            cropWatermark: true,
          },
          {
            src: FULL.image16,
            alt: "Close-up of the Chhatrapati Shivaji Maharaj sculpture beneath the warm backlit Rajmudra plaque",
            cropWatermark: true,
          },
          {
            src: FULL.image15,
            alt: "Seating area with classic moulded wall paneling and warm globe sconces under cove lighting",
            cropWatermark: true,
          },
        ],
      },
      {
        no: "03",
        title: "The Engraved Family Mandir",
        narrative:
          "Carved into a quiet alcove, a matte stone-textured backdrop holds a metallic gold Ganesh shloka flanked by slim recessed ledges and warm vertical cove light—creating instant stillness without visual noise.",
        images: [
          {
            src: FULL.image17,
            alt: "Backlit stone-textured family Mandir with gold engraved Sanskrit shloka and illuminated side ledges",
            cropWatermark: true,
          },
        ],
      },
      {
        no: "04",
        title: "The Master Bedroom",
        narrative:
          "Diagonal light bands slice across marble-veined and matte white wall paneling behind the bed, echoing the ceiling linear strips. A slim full-height lit dressing mirror sits tucked cleanly beside the floating bedside ledge.",
        images: [
          {
            src: FULL.image09,
            alt: "Master bedroom with diagonal backlit marble headboard wall and illuminated dressing mirror",
            cropWatermark: true,
          },
        ],
      },
    ],
  },
  {
    slug: "sage-teal-apartment",
    title: "The Sage & Teal Family Apartment",
    category: "Residence",
    place: "Pune",
    year: "2024",
    scope: "Full Home Interior",
    spaces: "Master Suite · Second Bedroom · Modular Kitchen",
    quoteType: "full-home",
    cover: IMG.image19,
    coverAlt:
      "Bedroom with sage green and warm oak sliding wardrobes wrapped over the door and 3D wave headboard wall",
    hook: "Floor-to-ceiling sage wardrobes, rose-gold accents, and a compact Indian kitchen built around daily cooking.",
    summary:
      "Practical storage and calm color palettes tailored to how a modern Pune family sleeps, works, and cooks every day.",
    brief:
      "With compact urban room proportions, every square foot had to carry serious storage—from full-height wardrobes and bedside charging to an efficient kitchen where spices and daily utensils stay within reach.",
    challenge:
      "Maximizing vertical storage in both bedrooms and the L-shaped kitchen without making the apartment feel cramped, dark, or boxed in by heavy carpentry.",
    solution:
      "In the master suite, matte sage sliding doors blend smoothly with warm oak lofts wrapped over the doorway. The second bedroom balances deep teal upholstery against rose-gold mirror strips and floating under-bed glow. In the kitchen, cashmere high-gloss cabinets meet tinted black glass lift-ups and lit open spice ledges right above the hob.",
    materials: [
      "Matte Sage Laminate",
      "Warm Oak Veneer",
      "3D Wave Accent Wall",
      "Teal Velvet & Rose-Gold Mirror",
      "Cashmere High-Gloss Acrylic",
      "Tinted Black Glass",
    ],
    chapters: [
      {
        no: "01",
        title: "Sage & Oak Master Suite",
        narrative:
          "By wrapping the overhead loft cleanly across the doorway and choosing sliding shutters in muted sage green, the room gained substantial storage while keeping generous floor clearance beside the bed.",
        images: [
          {
            src: FULL.image19,
            alt: "Front view of the sage green and oak bedroom with 3D wave accent panel and Roman blind",
          },
          {
            src: FULL.image18,
            alt: "Corner perspective showing the fluted sage vertical strip, upholstered headboard and cove ceiling",
          },
        ],
      },
      {
        no: "02",
        title: "Teal & Rose-Gold Bedroom",
        narrative:
          "Vertical rose-gold mirror strips brighten a chevron-grooved grey backdrop above a deep teal upholstered headboard. Hidden under-bed LED lighting and a built-in dressing mirror cabinet bring warmth after dark.",
        images: [
          {
            src: FULL.image21,
            alt: "Teal velvet headboard paired with rose-gold vertical mirror strips and tall dressing unit",
          },
          {
            src: FULL.image22,
            alt: "Evening view highlighting warm LED glow under the bed and across the headboard ledge",
          },
        ],
      },
      {
        no: "03",
        title: "Compact Indian Modular Kitchen",
        narrative:
          "Designed around everyday Indian cooking: soft-close drawer stacks below, tinted black glass overhead cabinets that hide clutter, loft storage right up to the ceiling, and illuminated open masala ledges directly over the counter.",
        images: [
          {
            src: FULL.image24,
            alt: "L-shaped modular kitchen with high-gloss drawers, tinted glass cabinets and lit spice ledges",
          },
          {
            src: FULL.image23,
            alt: "Full-height kitchen perspective showing refrigerator bay and ceiling loft storage",
          },
        ],
      },
    ],
  },
];

export const CRAFT_DETAILS: CraftDetail[] = [
  {
    id: "wave-ribbon-wall",
    title: "Sculptural Wave & Ribbon Light",
    room: "Living Wall",
    src: IMG.image30,
    full: FULL.image30,
    alt: "Walnut-framed 3D wave wall panels with sculptural curved warm LED sconces and timber soffit",
    story:
      "Walnut-framed 3D wave panels flank a clean gallery frame, washed by curved ribbon sconces under a matching timber soffit.",
    projectSlug: "maratha-heritage-residence",
  },
  {
    id: "engraved-mandir",
    title: "The Engraved Family Mandir",
    room: "Sacred Niche",
    src: IMG.image17,
    full: FULL.image17,
    alt: "Stone-textured backlit family Mandir with gold engraved Sanskrit shloka",
    story:
      "A metallic gold Ganesh shloka floats on matte stone laminate, framed by recessed cove lighting and symmetrical diya ledges.",
    cropWatermark: true,
    projectSlug: "maratha-heritage-residence",
  },
  {
    id: "spice-ledge-kitchen",
    title: "Within Arm's Reach",
    room: "Indian Kitchen",
    src: IMG.image24,
    full: FULL.image24,
    alt: "Modular kitchen with illuminated open spice ledges beneath tinted black glass cabinets",
    story:
      "Illuminated open spice shelves tuck directly beneath tinted glass cabinets—keeping daily masalas visible without crowding the counter.",
    projectSlug: "sage-teal-apartment",
  },
  {
    id: "brass-jaali-foyer",
    title: "The First Impression",
    room: "Entry Foyer",
    src: IMG.image11,
    full: FULL.image11,
    alt: "Geometric brass jaali safety door beside an illuminated entry foyer console",
    story:
      "A geometric brass jaali door opens onto a compact, under-lit foyer console designed to catch keys, bags, and shoes at the threshold.",
    projectSlug: "maratha-heritage-residence",
  },
];

export const STUDIO_NOTES: StudioNote[] = [
  {
    no: "01",
    title: "The Entry",
    area: "Everyday storage",
    note: "If keys always land on the dining table, the foyer needs a better home for them.",
  },
  {
    no: "02",
    title: "The Kitchen",
    area: "Cooking flow",
    note: "A kitchen works when what you cook with every morning is always within arm's reach.",
  },
  {
    no: "03",
    title: "Existing Pieces",
    area: "Room planning",
    note: "Measure the furniture you love before drawing anything you plan to buy.",
  },
  {
    no: "04",
    title: "Lighting",
    area: "After dark",
    note: "One bright ceiling light never does everything—layer light for reading, cooking, and calm.",
  },
  {
    no: "05",
    title: "Circulation",
    area: "Space to move",
    note: "Leave generous room around the sofa; a great layout still lets people move freely.",
  },
  {
    no: "06",
    title: "Bathrooms",
    area: "Daily routines",
    note: "Design vanity storage for what you use every morning, not just what photographs well.",
  },
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAllProjectImages(project: CaseStudy): ProjectImage[] {
  return project.chapters.flatMap((chapter) => chapter.images);
}
