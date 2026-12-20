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
      "Bridal makeup suite with gold mirrors, crystal chandeliers and floating vanity at RV Salon Studio in Pune",
    hook: "A bridal makeup suite and a modern hair studio built under one roof.",
    summary:
      "A boutique salon in Pune pairing warm bridal privacy with a bright, practical styling floor.",
    brief:
      "Rutu Makeover wanted one Pune space that could host brides getting ready in the morning while running a busy hair and nail floor next door.",
    challenge:
      "We had to fit three areas (bridal vanity, active styling chairs, and a waiting lounge) into a tight layout without making the rooms feel crowded.",
    solution:
      "We gave each zone its own mood. The bridal room uses deep navy walls, gold-framed mirrors, and warm crystal chandeliers. The main salon switches to textured white wave walls, arched LED mirrors, cognac chairs, and a black steel shelf mounted above closed storage.",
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
          "Five gold-framed mirrors sit above a floating vanity with hidden drawers. Warm wall sconces and chandeliers help makeup shades read true to life.",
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
          "Arched LED mirrors mount straight onto textured white wave panels. Cognac chairs and patterned cabinets ground the floor, while a curved steel rack keeps products off the counters.",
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
          "A scalloped teal velvet loveseat and matching ottoman greet guests at the door, beside a round wall rack for nail polish and custom RV Studio lettering.",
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
    hook: "A modern Pune flat with a backlit Rajmudra arch and a carved family Mandir.",
    summary:
      "Warm wood, soft cove lighting, and Maharashtrian heritage pieces built into a practical family home.",
    brief:
      "This Pune family wanted a clean, modern flat that still reflected their roots. They asked for a proud place for Chhatrapati Shivaji Maharaj and a dedicated Mandir for daily prayer.",
    challenge:
      "We needed room for strong cultural pieces and plenty of closed storage without making the living hall feel heavy or busy.",
    solution:
      "We lined one side of the ceiling in walnut slats and kept the TV wall calm in faceted slate blue. Next to it, a custom arch console holds a backlit Rajmudra plaque above white and brass cabinets. A stone-textured Mandir sits tucked in its own lit alcove.",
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
          "A geometric brass jaali safety door leads past a compact under-lit cabinet for shoes, bags, and keys.",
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
          "Warm cove lighting runs along the recessed ceiling while walnut slats frame the side wall. The custom arch console stands at the center with a soft backlit glow behind the Rajmudra seal.",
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
          "Inside a quiet corner, a stone-textured panel holds a gold Ganesh shloka between slim lit shelves for diyas and idols.",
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
          "Diagonal light strips cut across marble-veined and white wall panels behind the bed, matching the ceiling lights. A slim full-height lit mirror fits right beside the bedside ledge.",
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
    hook: "Sage wardrobes, warm bedroom lighting, and an Indian kitchen made for daily cooking.",
    summary:
      "Smart vertical storage and calm colours built for a busy Pune family flat.",
    brief:
      "With standard city room sizes, every wall had to store a lot. The family wanted full-height wardrobes, clean bedsides, and a kitchen where everyday spices stay close at hand.",
    challenge:
      "Adding deep storage to both bedrooms and an L-shaped kitchen without boxing the rooms in or blocking light.",
    solution:
      "We wrapped the master loft over the doorway and picked sliding sage doors to save walking space. The second bedroom pairs a teal velvet headboard with rose-gold mirror strips. In the kitchen, glossy drawers sit below tinted glass cabinets and lit open spice shelves.",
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
          "Wrapping the overhead loft across the doorway adds storage while sliding sage shutters keep the walkway clear beside the bed.",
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
          "Rose-gold mirror strips catch light on the grooved grey wall above the teal headboard. Warm LEDs under the bed frame soften the room at night.",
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
          "Built for daily Indian cooking: soft-close drawers below, tinted glass wall units above, ceiling-height lofts, and open lit masala shelves over the counter.",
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
    title: "Wave Panel & Ribbon Light",
    room: "Living Wall",
    src: IMG.image30,
    full: FULL.image30,
    alt: "Walnut-framed 3D wave wall panels with curved warm LED sconces and timber soffit",
    story:
      "Walnut-framed wave panels sit beside a clean centre frame, lit by curved wall sconces under a matching timber ceiling strip.",
    projectSlug: "maratha-heritage-residence",
  },
  {
    id: "engraved-mandir",
    title: "The Engraved Mandir",
    room: "Prayer Corner",
    src: IMG.image17,
    full: FULL.image17,
    alt: "Stone-textured backlit family Mandir with gold engraved Sanskrit shloka",
    story:
      "A gold Ganesh shloka on matte stone laminate, framed by warm cove light and slim shelves for diyas.",
    cropWatermark: true,
    projectSlug: "maratha-heritage-residence",
  },
  {
    id: "spice-ledge-kitchen",
    title: "Lit Spice Ledges",
    room: "Indian Kitchen",
    src: IMG.image24,
    full: FULL.image24,
    alt: "Modular kitchen with illuminated open spice ledges beneath tinted black glass cabinets",
    story:
      "Open lit shelves tuck right below the upper cabinets so daily masala jars stay visible and off the counter.",
    projectSlug: "sage-teal-apartment",
  },
  {
    id: "brass-jaali-foyer",
    title: "Brass Jaali Entry",
    room: "Entry Foyer",
    src: IMG.image11,
    full: FULL.image11,
    alt: "Geometric brass jaali safety door beside an illuminated entry foyer console",
    story:
      "A patterned brass jaali door opens onto an under-lit cabinet built for keys, bags, and shoes.",
    projectSlug: "maratha-heritage-residence",
  },
];

export const STUDIO_NOTES: StudioNote[] = [
  {
    no: "01",
    title: "The Entry",
    area: "Everyday storage",
    note: "If keys land on the dining table, the foyer needs a spot for them.",
  },
  {
    no: "02",
    title: "The Kitchen",
    area: "Cooking flow",
    note: "Keep what you cook with every morning within arm's reach.",
  },
  {
    no: "03",
    title: "Existing Pieces",
    area: "Room planning",
    note: "Measure the furniture you love before buying anything new.",
  },
  {
    no: "04",
    title: "Lighting",
    area: "After dark",
    note: "One bright ceiling light cannot do it all. Layer lights for reading, cooking, and rest.",
  },
  {
    no: "05",
    title: "Walking Room",
    area: "Space to move",
    note: "Leave room around the sofa so people can walk past easily.",
  },
  {
    no: "06",
    title: "Bathrooms",
    area: "Daily routines",
    note: "Plan vanity storage for what you use every morning, not just for photos.",
  },
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAllProjectImages(project: CaseStudy): ProjectImage[] {
  return project.chapters.flatMap((chapter) => chapter.images);
}
