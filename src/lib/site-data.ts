import showreel from "@/assets/green-acre.mp4.asset.json";
import straltCover from "@/assets/real/stralt-cover.jpg.asset.json";
import ngrt1 from "@/assets/real/ngrt-1.jpeg.asset.json";
import ngrt2 from "@/assets/real/ngrt-2.jpeg.asset.json";
import ngrt3 from "@/assets/real/ngrt-3.jpeg.asset.json";
import ngrt4 from "@/assets/real/ngrt-4.jpeg.asset.json";
import ngrt5 from "@/assets/real/ngrt-5.jpeg.asset.json";
import segen from "@/assets/real/segen.webp.asset.json";
import cabinet from "@/assets/real/cabinet.webp.asset.json";
import render1 from "@/assets/real/render-1.webp.asset.json";
import render2 from "@/assets/real/render-2.webp.asset.json";
import lGibela from "@/assets/clients/gibela.png.asset.json";
import lDahl from "@/assets/clients/dahlhausen.png.asset.json";
import lSegen from "@/assets/clients/segen-solar.png.asset.json";
import lSmh from "@/assets/clients/smh-rail.png.asset.json";
import lBac from "@/assets/clients/bac.png.asset.json";
import lArtmar from "@/assets/clients/artmar.png.asset.json";
import lDyna from "@/assets/clients/dynamesh.png.asset.json";
import lStar from "@/assets/clients/starsil.png.asset.json";
import lCelox from "@/assets/clients/celox.png.asset.json";
import lStT from "@/assets/clients/stralt-tech.png.asset.json";
import lStI from "@/assets/clients/stralt-ind.png.asset.json";
import lTrade from "@/assets/clients/tradestream.png.asset.json";
import lVog from "@/assets/clients/vogelsang.svg.asset.json";
import lDb from "@/assets/real/logo-db.svg.asset.json";
import lAff from "@/assets/clients/affluence.png.asset.json";
import stage from "@/assets/stage.jpg";
import retail from "@/assets/retail.jpg";
import workshop from "@/assets/workshop.jpg";
import kitchen from "@/assets/kitchen.jpg";
import install from "@/assets/install.jpg";
import activation from "@/assets/activation.jpg";
import stand1 from "@/assets/stand-1.jpg";
import hero from "@/assets/hero.jpg";
import p1 from "@/assets/p1-concept.jpg";
import p2 from "@/assets/p2-render.jpg";
import p3 from "@/assets/p3-build.jpg";
import p4 from "@/assets/p4-install.jpg";
import p5 from "@/assets/p5-handover.jpg";
import detail from "@/assets/detail.jpg";

/** Real Green Acre build photography (from greenacredesigns.co.za). */
export const real = {
  ngrt1: ngrt1.url,
  ngrt2: ngrt2.url,
  ngrt3: ngrt3.url,
  ngrt4: ngrt4.url,
  ngrt5: ngrt5.url,
  segen: segen.url,
  cabinet: cabinet.url,
  render1: render1.url,
  render2: render2.url,
};
export const homeHero = {
  image: real.ngrt1,
  alt: "Green Acre Designs' completed NGRT exhibition stand with branded reception counters and an orange architectural frame",
  body: "Green Acre Designs transforms your concepts into immersive exhibition stands | corporate stages | retail spaces. We combine creativity and engineering with flawless execution.",
};
/** Generated imagery for everything outside the projects section. */
export const mood = {
  stage,
  retail,
  workshop,
  kitchen,
  install,
  activation,
  stand1,
  hero,
  p1,
  p2,
  p3,
  p4,
  p5,
  detail,
};

export const clientLogos = [
  { name: "Gibela", src: lGibela.url },
  { name: "Dahlhausen", src: lDahl.url },
  { name: "Segen Solar", src: lSegen.url },
  { name: "SMH Rail", src: lSmh.url },
  { name: "Baltimore Aircoil Company", src: lBac.url },
  { name: "Artmar", src: lArtmar.url },
  { name: "DynaMesh", src: lDyna.url },
  { name: "Starsil", src: lStar.url },
  { name: "Celox PPH", src: lCelox.url },
  { name: "STRALT Technologies", src: lStT.url },
  { name: "STRALT Industries", src: lStI.url },
  { name: "Tradestream Project Logistics", src: lTrade.url },
  { name: "Vogelsang", src: lVog.url },
  { name: "Deutsche Bahn", src: lDb.url },
  { name: "Affluence", src: lAff.url },
];

export type ServiceIconKind =
  "stand" | "stage" | "activation" | "joinery" | "kitchen" | "cnc" | "pm";
export const services: {
  slug: string;
  title: string;
  icon: ServiceIconKind;
  desc: string;
  more: string;
  img: string;
}[] = [
  {
    slug: "exhibition-stands",
    icon: "stand",
    title: "Exhibition Stands & Trade Shows",
    img: mood.hero,
    desc: "We design and construct exhibition stands that attract attention and engage audiences. From small booths to large multi-level stands every project is tailored to reflect your brand and message.",
    more: "From initial design to installation we coordinate the details that bring your exhibition stand to life.",
  },
  {
    slug: "conference-stages",
    icon: "stage",
    title: "Conference Sets & Stages",
    img: mood.stage,
    desc: "We create professional and visually stunning conference sets and stages for corporate events | product launches | keynote presentations. Every detail from lighting to signage is handled with precision.",
    more: "We think in sightlines | camera angles and cue sheets. Our sets look as commanding on the livestream as they do from the front row.",
  },
  {
    slug: "activations",
    icon: "activation",
    title: "Events & Mall Activations",
    img: mood.activation,
    desc: "Our creative and interactive event builds capture attention | drive engagement and maximize brand impact from mall promotions to large-scale activations.",
    more: "Fast-turnaround compliance-ready structures designed for high foot traffic | quick installs after hours and a brand moment people stop to photograph.",
  },
  {
    slug: "joinery-shopfitting",
    icon: "joinery",
    title: "Custom Joinery & Shopfitting",
    img: mood.retail,
    desc: "We craft bespoke furniture | retail displays and interiors with precision and attention to detail. We blend functionality with aesthetics.",
    more: "From a single counter to a full store rollout we coordinate custom finishes and practical displays suited to your space.",
  },
  {
    slug: "kitchens-bedrooms",
    icon: "kitchen",
    title: "Kitchens & Bedroom Units",
    img: mood.kitchen,
    desc: "Premium | durable and stylish kitchen and bedroom installations tailored to clients' unique requirements.",
    more: "The same precision we bring to trade-show floors applied to the rooms you live in every day. Measured | made and fitted by one team.",
  },
  {
    slug: "3d-cnc-printing",
    icon: "cnc",
    title: "3D Design | CNC Routing & Graphic Printing",
    img: mood.workshop,
    desc: "We bring ideas to life before construction begins with realistic 3D renderings | precise CNC cutting and high-quality graphic printing to ensure your vision is realized.",
    more: "We coordinate design | machining and print to keep the finished build aligned with your approved concept and brand guide.",
  },
  {
    slug: "project-management",
    icon: "pm",
    title: "Project Management & Consultation",
    img: mood.p4,
    desc: "From planning to handover we manage timelines | budgets and resources to ensure a seamless stress-free experience.",
    more: "One point of contact | clear milestones and honest reporting. You can focus on your event while we handle venues | logistics and crews.",
  },
];

export const processSteps = [
  {
    n: "01",
    title: "Consult & Concept",
    desc: "Understanding your goals | brand and audience.",
    img: mood.p1,
  },
  {
    n: "02",
    title: "3D Design & Rendering",
    desc: "Realistic visuals before construction begins.",
    img: mood.p2,
  },
  {
    n: "03",
    title: "Precision Build",
    desc: "Coordinating fabrication | materials and finishing.",
    img: mood.p3,
  },
  {
    n: "04",
    title: "On-Site Installation",
    desc: "Seamless assembly | teardown and logistics.",
    img: mood.p4,
  },
  {
    n: "05",
    title: "Handover & Support",
    desc: "Ensuring your stand is event-ready.",
    img: mood.p5,
  },
];

export const exhibitions = [
  {
    name: "Mining Indaba",
    description: "Where Africa's mining companies | investors and industry leaders connect.",
    url: "https://miningindaba.com/",
  },
  {
    name: "Electra Mining Africa",
    description:
      "Mining | electrical | automation | manufacturing | power and transport on one exhibition floor.",
    url: "https://www.electramining.co.za/about",
  },
  {
    name: "Africa's Travel Indaba",
    description: "African tourism experiences showcased to local and international travel buyers.",
    url: "https://indaba-southafrica.co.za/",
  },
  {
    name: "Africa Energy Indaba",
    description:
      "A meeting point for Africa's energy sector exploring opportunities and solutions.",
    url: "https://africaenergyindaba.com/",
  },
  {
    name: "World Health Expo Johannesburg",
    description: "Healthcare and laboratory suppliers connecting with buyers and decision-makers.",
    url: "https://www.africahealthexhibition.com/en.html",
  },
  {
    name: "SARA Rail Conference & Exhibition",
    description:
      "Southern Africa's railway industry event hosted by rail operators at the Sandton Convention Centre.",
    url: "https://www.sararailconference.com/",
  },
  {
    name: "Anuga Select South Africa",
    description: "Food and beverage products | innovations and sourcing across the value chain.",
    url: "https://www.anuga-southafrica.com/",
  },
];

const galleryFiles = import.meta.glob<{ url: string }>("@/assets/real/gallery/*.asset.json", {
  eager: true,
  import: "default",
});
function gallery(prefix: string): string[] {
  return Object.entries(galleryFiles)
    .filter(([path]) => (path.split("/").pop() ?? "").startsWith(`${prefix}-`))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, v]) => v.url);
}

export type Category = "Exhibition Stands" | "Retail" | "Corporate";
export type ProjectDetails = {
  client: string;
  date: string;
  location: string;
  trade: string;
  size: string;
  services: string;
  duration?: string;
  features?: string;
};
export const projects: {
  slug: string;
  name: string;
  category: Category;
  img: string;
  gallery: string[];
  video?: string;
  brief: string;
  summary: string;
  event: string;
  story: string[];
  details: ProjectDetails;
  tall?: boolean;
}[] = [
  {
    slug: "stralt",
    name: "Stralt Industries & Stralt Technologies",
    category: "Exhibition Stands",
    img: straltCover.url,
    video: showreel.url,
    gallery: gallery("stralt"),
    summary:
      "A 156m² dual brand stand with red light lines | live machinery demos and a bold branded canopy.",
    event: "Electra Mining 2026 | Nasrec Expo Centre | Johannesburg",
    brief:
      "Stralt Industries and Stralt Technologies needed one commanding stand to present both brands and run live machinery demonstrations at Electra Mining 2026.",
    story: [
      "We delivered a 156m² build with a branded overhead canopy | LED feature walls | lit product shelving and a dedicated live demo zone.",
    ],
    details: {
      client: "Stralt Industries & Stralt Technologies",
      date: "2026",
      location: "Nasrec Expo Centre | Johannesburg (Electra Mining 2026)",
      trade: "Exhibition Stand Design & Construction",
      size: "156m²",
      services: "Stand Design | Project Management | Installation",
    },
  },
  {
    slug: "vogelsang",
    name: "Vogelsang | Lücke Meier & DB",
    category: "Exhibition Stands",
    img: gallery("vogelsang")[0],
    gallery: gallery("vogelsang"),
    summary: "A 36m² shared rail stand uniting three brands under one suspended header.",
    event: "SARA Conference 2026 | Sandton Convention Centre | Johannesburg",
    brief:
      "Vogelsang | Lücke Meier and Deutsche Bahn wanted a shared stand that gave each brand clear presence at SARA Conference 2026.",
    story: [
      "We built a 36m² stand with a suspended branded header | large format graphics | a meeting area and branded display plinths.",
    ],
    details: {
      client: "Vogelsang | Lücke Meier & DB",
      date: "2026",
      location: "Sandton Convention Centre | Johannesburg (SARA Conference 2026)",
      trade: "Exhibition Stand Design & Construction",
      size: "36m²",
      services: "Stand Design | Project Management | Installation",
    },
  },
  {
    slug: "gibela",
    name: "Gibela",
    category: "Exhibition Stands",
    img: gallery("gibela")[0],
    gallery: gallery("gibela"),
    summary:
      "A 56m² rail exhibition stand with branded light boxes | large-format graphics and a dedicated store-room.",
    event: "Sandton Convention Centre | Johannesburg",
    brief:
      "Gibela wanted a bold and modern exhibition stand to showcase their latest rail technologies and attract maximum visitor engagement.",
    story: [
      "We designed and built a 56m² stand featuring custom joinery | branded light boxes and large-format graphics. The stand was praised by the event organizers and achieved one of the highest footfalls at the exhibition.",
    ],
    details: {
      client: "Gibela",
      date: "August 2025",
      location: "Sandton Convention Centre | Johannesburg",
      trade: "Exhibition Stand Design & Construction",
      size: "56m² custom build",
      features: "Graphic light boxes | wall structures | store-room | custom joinery",
      services: "Design | Fabrication | Project Management | Installation",
      duration: "2 days",
    },
  },
  {
    slug: "ngrt",
    name: "NGRT",
    category: "Exhibition Stands",
    img: real.ngrt2,
    tall: true,
    gallery: [real.ngrt2, ...gallery("ngrt")],
    summary:
      "An open 72m² stand bringing rail technology displays | technical models and stakeholder conversations together.",
    event: "SARA Conference | Johannesburg",
    brief:
      "NGRT required a spacious and striking stand to demonstrate the future of rail technologies with an engaging platform for discussions with stakeholders while showcasing technical models and branded messaging.",
    story: [
      "We delivered a 72m² exhibition stand with a focus on open flow design and impactful branding.",
    ],
    details: {
      client: "NGRT",
      date: "August 2025",
      location: "Sandton Convention Centre | Johannesburg (SARA Conference)",
      trade: "Exhibition Stand Design & Construction",
      size: "72m²",
      services: "Design | Project Management | Installation",
      duration: "2 days",
    },
  },
  {
    slug: "segen",
    name: "Segen",
    category: "Exhibition Stands",
    img: real.segen,
    gallery: [real.segen, ...gallery("segen")],
    summary:
      "A 56m² stand showcasing Segen Solar's energy solutions with clear branding and strong visibility across the exhibition floor.",
    event: "Solar & Storage Live Africa | Johannesburg",
    brief:
      "Segen Solar wanted a dynamic stand to highlight their solar energy solutions and capture attention at one of the leading energy expos in Africa.",
    story: [
      "We created a 56m² exhibition stand designed for visibility and strong brand impact | completed within a tight turnaround.",
    ],
    details: {
      client: "Segen Solar",
      date: "2025",
      location: "Nasrec Expo Centre | Johannesburg (Solar & Storage Live Africa)",
      trade: "Exhibition Stand Design & Construction",
      size: "56m²",
      services: "Stand Design | Project Management | Installation",
      duration: "3 days",
    },
  },
  {
    slug: "bac",
    name: "BAC",
    category: "Exhibition Stands",
    img: gallery("bac")[0],
    gallery: gallery("bac"),
    summary:
      "A clean and functional 56m² exhibition stand presenting BAC's cooling solutions from stand design through installation.",
    event: "Frigair Expo | Johannesburg",
    brief:
      "BAC required a clean and functional stand to showcase their innovative cooling solutions at Frigair Expo.",
    story: [
      "We delivered a 56m² exhibition stand with full design | management and installation support.",
    ],
    details: {
      client: "BAC",
      date: "June 2025",
      location: "Gallagher Convention Centre | Johannesburg (Frigair Expo)",
      trade: "Exhibition Stand Design & Construction",
      size: "56m²",
      services: "Stand Design | Project Management | Installation",
      duration: "3 days",
    },
  },
  {
    slug: "artmar",
    name: "Artmar",
    category: "Exhibition Stands",
    img: gallery("artmar")[3],
    tall: true,
    gallery: gallery("artmar").filter((u) => !u.includes("artmar-2")),
    summary:
      "A 30m² exhibition space presenting Artmar's premium product range with project management and installation by our team.",
    event: "Decorex Joburg",
    brief:
      "We partnered with Artmar to deliver a stylish exhibition stand that reflected their premium product range at Decorex Joburg.",
    story: [
      "Our team managed and installed a 30m² stand ensuring a flawless presentation and timely delivery at one of South Africa's leading design exhibitions.",
    ],
    details: {
      client: "Artmar",
      date: "July 2025",
      location: "Sandton Convention Centre | Johannesburg (Decorex Joburg)",
      trade: "Exhibition Stand & Installation",
      size: "30m²",
      services: "Project Management | Installation",
      duration: "3 days",
    },
  },
  {
    slug: "neelkanth",
    name: "Neelkanth Cables",
    category: "Exhibition Stands",
    img: gallery("neelkanth")[0],
    gallery: gallery("neelkanth"),
    tall: true,
    summary:
      "A 36m² cable manufacturer's stand with bold red portal columns | product display walls and a branded reception counter.",
    event: "Enlit Africa 2025 | CTICC | Cape Town",
    brief:
      "Neelkanth Cables needed a stand at Enlit Africa 2025 that presented their full cable range clearly and gave technical buyers a comfortable place to talk.",
    story: [
      "We built a 36m² corner stand with red architectural framing | a sweeping white overhead fascia | cable cross-section displays and a hospitality counter.",
    ],
    details: {
      client: "Neelkanth Cables",
      date: "2025",
      location: "CTICC | Cape Town (Enlit Africa 2025)",
      trade: "Exhibition Stand Design & Construction",
      size: "36m²",
      services: "Stand Design | Project Management | Installation",
    },
  },
  {
    slug: "tradestream",
    name: "Tradestream Project Logistics",
    category: "Exhibition Stands",
    img: gallery("tradestream")[0],
    gallery: gallery("tradestream"),
    summary:
      "A compact 9m² stand carrying full-height graphic walls | a branded counter and warm timber finishes.",
    event: "Electra Mining 2026 | Nasrec Expo Centre | Johannesburg",
    brief:
      "Tradestream Project Logistics wanted a small stand that still communicated the scale of their operation at Electra Mining 2026.",
    story: [
      "We delivered a 9m² stand with graphic walls showing heavy-lift project cargo | a branded reception counter and a clean timber finish.",
    ],
    details: {
      client: "Tradestream Project Logistics",
      date: "2026",
      location: "Nasrec Expo Centre | Johannesburg (Electra Mining 2026)",
      trade: "Exhibition Stand Design & Construction",
      size: "9m²",
      services: "Stand Design | Project Management | Installation",
    },
  },
];

export const contact = {
  phone: "+27 65 909 3371",
  phoneHref: "tel:+27659093371",
  email: "info@greenacredesigns.co.za",
  address: "Prism Business Park | Ruby Close | Fourways | Johannesburg | 2191",
  hours: "Mon – Fri / 9:00 AM – 6:00 PM",
  linkedin: "https://www.linkedin.com/company/green-acre-designs/home",
  capeTownAddress: "",
};
