import ngrt1 from "@/assets/real/ngrt-1.jpeg.asset.json";
import ngrt2 from "@/assets/real/ngrt-2.jpeg.asset.json";
import ngrt3 from "@/assets/real/ngrt-3.jpeg.asset.json";
import ngrt4 from "@/assets/real/ngrt-4.jpeg.asset.json";
import ngrt5 from "@/assets/real/ngrt-5.jpeg.asset.json";
import segen from "@/assets/real/segen.webp.asset.json";
import cabinet from "@/assets/real/cabinet.webp.asset.json";
import hall from "@/assets/real/hall.webp.asset.json";
import render1 from "@/assets/real/render-1.webp.asset.json";
import render2 from "@/assets/real/render-2.webp.asset.json";
import lGibela from "@/assets/real/logo-gibela.webp.asset.json";
import lDahl from "@/assets/real/logo-dahlhausen.webp.asset.json";
import lSegen from "@/assets/real/logo-segen-solar.webp.asset.json";
import lPrinpak from "@/assets/real/logo-prinpak.webp.asset.json";
import lHarvest from "@/assets/real/logo-harvest.webp.asset.json";
import lSmh from "@/assets/real/logo-smh-rail.webp.asset.json";
import lBac from "@/assets/real/logo-bac.webp.asset.json";
import lArtmar from "@/assets/real/logo-artmar.webp.asset.json";
import lDyna from "@/assets/real/logo-dynamesh.webp.asset.json";
import lStar from "@/assets/real/logo-starsil.webp.asset.json";
import lCelox from "@/assets/real/logo-celox.webp.asset.json";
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
  ngrt1: ngrt1.url, ngrt2: ngrt2.url, ngrt3: ngrt3.url, ngrt4: ngrt4.url, ngrt5: ngrt5.url,
  segen: segen.url, cabinet: cabinet.url, hall: hall.url, render1: render1.url, render2: render2.url,
};
/** Generated imagery for everything outside the projects section. */
export const mood = { stage, retail, workshop, kitchen, install, activation, stand1, hero, p1, p2, p3, p4, p5, detail };

export const clientLogos = [
  { name: "Gibela", src: lGibela.url }, { name: "Dahlhausen", src: lDahl.url },
  { name: "Segen Solar", src: lSegen.url }, { name: "Prinpak", src: lPrinpak.url },
  { name: "Harvest Group", src: lHarvest.url }, { name: "SMH Rail", src: lSmh.url },
  { name: "Baltimore Aircoil Company", src: lBac.url }, { name: "Artmar", src: lArtmar.url },
  { name: "DynaMesh", src: lDyna.url }, { name: "Starsil", src: lStar.url }, { name: "Celox PPH", src: lCelox.url },
];

export type ServiceIconKind = "stand" | "stage" | "activation" | "joinery" | "kitchen" | "cnc" | "pm";
export const services: { slug: string; title: string; icon: ServiceIconKind; desc: string; more: string; img: string }[] = [
  { slug: "exhibition-stands", icon: "stand", title: "Exhibition Stands & Trade Shows", img: mood.hero,
    desc: "We design and construct exhibition stands that attract attention and engage audiences. From small booths to large multi-level stands, every project is tailored to reflect your brand and message.",
    more: "From initial design to installation, we coordinate the details that bring your exhibition stand to life." },
  { slug: "conference-stages", icon: "stage", title: "Conference Sets & Stages", img: mood.stage,
    desc: "We create professional and visually stunning conference sets and stages for corporate events, product launches, and keynote presentations. Every detail, from lighting to signage, is handled with precision.",
    more: "We think in sightlines, camera angles and cue sheets, building sets that look as commanding on the livestream as they do from the front row." },
  { slug: "activations", icon: "activation", title: "Events & Mall Activations", img: mood.activation,
    desc: "Our creative and interactive event builds capture attention, drive engagement, and maximize brand impact, from mall promotions to large-scale activations.",
    more: "Fast-turnaround, compliance-ready structures designed for high foot traffic, quick installs after hours, and a brand moment people stop to photograph." },
  { slug: "joinery-shopfitting", icon: "joinery", title: "Custom Joinery & Shopfitting", img: mood.retail,
    desc: "We craft bespoke furniture, retail displays, and interiors with precision and attention to detail, blending functionality with aesthetics.",
    more: "From a single counter to a full store rollout, we coordinate custom finishes and practical displays suited to your space." },
  { slug: "kitchens-bedrooms", icon: "kitchen", title: "Kitchens & Bedroom Units", img: mood.kitchen,
    desc: "Premium, durable, and stylish kitchen and bedroom installations tailored to clients' unique requirements.",
    more: "The same precision we bring to trade-show floors, applied to the rooms you live in every day, measured, made and fitted by one team." },
  { slug: "3d-cnc-printing", icon: "cnc", title: "3D Design, CNC Routing & Graphic Printing", img: mood.workshop,
    desc: "We bring ideas to life before construction begins, with realistic 3D renderings, precise CNC cutting, and high-quality graphic printing to ensure your vision is realized.",
    more: "We coordinate design, machining and print to keep the finished build aligned with your approved concept and brand guide." },
  { slug: "project-management", icon: "pm", title: "Project Management & Consultation", img: mood.p4,
    desc: "From planning to handover, we manage timelines, budgets, and resources to ensure a seamless, stress-free experience.",
    more: "One point of contact, clear milestones and honest reporting, so you can focus on your event while we handle venues, logistics and crews." },
];

export const processSteps = [
  { n: "01", title: "Consult & Concept", desc: "Understanding your goals, brand, and audience.", img: mood.p1 },
  { n: "02", title: "3D Design & Rendering", desc: "Realistic visuals before construction begins.", img: mood.p2 },
  { n: "03", title: "Precision Build", desc: "Coordinating fabrication, materials and finishing.", img: mood.p3 },
  { n: "04", title: "On-Site Installation", desc: "Seamless assembly, teardown, and logistics.", img: mood.p4 },
  { n: "05", title: "Handover & Support", desc: "Ensuring your stand is event-ready.", img: mood.p5 },
];

export const exhibitions = [
  { name: "Mining Indaba", description: "Where Africa's mining companies, investors and industry leaders connect.", url: "https://miningindaba.com/" },
  { name: "Electra Mining Africa", description: "Mining, electrical, automation, manufacturing, power and transport on one exhibition floor.", url: "https://www.electramining.co.za/about" },
  { name: "Africa's Travel Indaba", description: "African tourism experiences showcased to local and international travel buyers.", url: "https://indaba-southafrica.co.za/" },
  { name: "Africa Energy Indaba", description: "A meeting point for Africa's energy sector, exploring opportunities and solutions.", url: "https://africaenergyindaba.com/" },
  { name: "World Health Expo Johannesburg", description: "Healthcare and laboratory suppliers connecting with buyers and decision-makers.", url: "https://www.africahealthexhibition.com/en.html" },
  { name: "SARA Rail Conference & Exhibition", description: "Southern Africa's railway industry event, hosted by rail operators at the Sandton Convention Centre.", url: "https://www.sararailconference.com/" },
  { name: "Anuga Select South Africa", description: "Food and beverage products, innovations and sourcing across the value chain.", url: "https://www.anuga-southafrica.com/" },
];

export type Category = "Exhibition Stands" | "Retail" | "Corporate";
export const projects: { slug: string; name: string; category: Category; img: string; gallery: string[]; brief: string; tall?: boolean }[] = [
  { slug: "gibela", name: "Gibela", category: "Exhibition Stands", img: real.hall, gallery: [real.hall, real.render1, real.render2],
    brief: "A clean, gallery-like exhibition presence for rail manufacturer Gibela. [Client to supply final project photos and brief.]" },
  { slug: "ngrt", name: "NGRT", category: "Exhibition Stands", img: real.ngrt2, tall: true, gallery: [real.ngrt2, real.ngrt1, real.ngrt3, real.ngrt4, real.ngrt5],
    brief: "A sculpted orange pavilion with a curved, illuminated canopy and an open lounge, designed to be spotted from across the hall and built to invite long conversations." },
  { slug: "segen", name: "Segen", category: "Exhibition Stands", img: real.segen, gallery: [real.segen, real.cabinet],
    brief: "A bright solar-industry stand with a suspended branded header, backlit display towers and product showcase zones." },
  { slug: "bac", name: "BAC", category: "Exhibition Stands", img: real.ngrt4, gallery: [real.ngrt4, real.ngrt5],
    brief: "Exhibition stand for Baltimore Aircoil Company. [Client to supply final project photos and brief.]" },
  { slug: "artmar", name: "Artmar", category: "Retail", img: real.cabinet, tall: true, gallery: [real.cabinet, mood.retail],
    brief: "Bespoke retail display joinery with integrated lighting. [Client to supply final project photos and brief.]" },
  { slug: "prinpak-harvest-bags", name: "Prinpak / Harvest Bags", category: "Retail", img: real.ngrt5, gallery: [real.ngrt5, mood.activation],
    brief: "Retail and exhibition presence for Prinpak and Harvest Bags. [Client to supply final project photos and brief.]" },
];

export const contact = {
  phone: "+27 65 909 3371",
  phoneHref: "tel:+27659093371",
  email: "info@greenacredesigns.co.za",
  address: "Prism Business Park, Ruby Close, Fourways, Johannesburg, 2191",
  hours: "Mon – Fri / 9:00 AM – 6:00 PM",
  linkedin: "https://www.linkedin.com/company/green-acre-designs/home",
  capeTownAddress: "",
};
