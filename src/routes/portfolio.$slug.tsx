import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/site-data";
import { KineticText, ParallaxImage, Reveal } from "@/components/site/motion";
import { Container, CtaBand } from "@/components/site/Sections";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const i = projects.findIndex((p) => p.slug === params.slug);
    if (i < 0) throw notFound();
    return { project: projects[i], next: projects[(i + 1) % projects.length] };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.project.name} | Green Acre Designs` },
          { name: "description", content: loaderData.project.brief.slice(0, 155) },
          { property: "og:title", content: `${loaderData.project.name} | Green Acre Designs` },
          { property: "og:description", content: loaderData.project.brief.slice(0, 155) },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
          ...(loaderData.project.img.startsWith("https://") ? [
            { property: "og:image", content: loaderData.project.img },
            { name: "twitter:image", content: loaderData.project.img },
          ] : []),
        ]
      : [{ title: "Project unavailable" }, { name: "robots", content: "noindex" }],
  }),
  component: Project,
});

function Project() {
  const { project, next } = Route.useLoaderData();
  return (
    <>
      <section className="relative h-[85svh] overflow-hidden">
        <ParallaxImage src={project.img} alt={`${project.name} ${project.category}`} className="absolute inset-0" speed={0.6} eager />
        <div className="absolute inset-0 bg-hero-light" />
        <Container className="relative flex h-full flex-col justify-end pb-16 text-foreground">
          <p className="eyebrow text-accent">{project.category}</p>
          <h1 className="mt-4 text-6xl md:text-9xl"><KineticText text={project.name} /></h1>
        </Container>
      </section>
      <Container className="grid gap-10 py-24 md:grid-cols-12">
        <p className="eyebrow text-primary md:col-span-3">Project brief</p>
        <Reveal className="md:col-span-8"><p className="font-display text-2xl leading-snug tracking-tight md:text-4xl">{project.brief}</p></Reveal>
      </Container>
      <div className="flex snap-x gap-5 overflow-x-auto px-5 pb-24 md:px-10" aria-label="Gallery">
        {project.gallery.map((g, i) => (
          <img key={i} src={g} alt={`${project.name} gallery image ${i + 1}`} loading="lazy" className="h-[60vh] w-auto shrink-0 snap-center rounded-sm object-cover" />
        ))}
      </div>
      <Link to="/portfolio/$slug" params={{ slug: next.slug }} className="group relative block overflow-hidden bg-secondary text-foreground">
        <img src={next.img} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-1000 group-hover:scale-100 group-hover:opacity-30" />
        <Container className="relative flex items-center justify-between py-20">
          <div><p className="eyebrow text-accent">Next project</p><p className="mt-3 font-display text-5xl md:text-8xl">{next.name}</p></div>
          <ArrowRight className="h-12 w-12 transition-transform duration-500 group-hover:translate-x-3" />
        </Container>
      </Link>
      <CtaBand />
    </>
  );
}
