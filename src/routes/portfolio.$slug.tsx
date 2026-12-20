import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/site-data";
import { KineticText, ParallaxImage, Reveal } from "@/components/site/motion";
import { Container, CtaBand } from "@/components/site/Sections";

export const Route = createFileRoute("/portfolio/$slug")({
  staticData: { sitemap: true },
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
          ...(loaderData.project.img.startsWith("https://")
            ? [
                { property: "og:image", content: loaderData.project.img },
                { name: "twitter:image", content: loaderData.project.img },
              ]
            : []),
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
        <ParallaxImage
          src={project.img}
          alt={`${project.name} ${project.category}`}
          className="absolute inset-0"
          speed={0.6}
          eager
        />
        <div className="absolute inset-0 bg-hero-light" />
        <Container className="relative flex h-full flex-col justify-end pb-16 text-foreground">
          <p className="eyebrow text-accent-text">{project.category}</p>
          <h1 className="mt-4 max-w-4xl text-5xl leading-tight sm:text-6xl md:text-8xl">
            <KineticText text={project.name} />
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {project.summary}
          </p>
        </Container>
      </section>
      <Container className="grid gap-10 py-24 md:grid-cols-12">
        <p className="eyebrow text-primary md:col-span-3">Project information</p>
        <div className="md:col-span-8">
          <Reveal>
            <p className="font-display text-2xl leading-snug md:text-4xl">{project.brief}</p>
          </Reveal>
          {project.story.map((s) => (
            <Reveal key={s} delay={0.1}>
              <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{s}</p>
            </Reveal>
          ))}
          <dl className="mt-12 grid border-t border-ink/15 sm:grid-cols-2">
            {(
              [
                ["Client", project.details.client],
                ["Date", project.details.date],
                ["Location", project.details.location],
                ["Trade / Category", project.details.trade],
                ["Stand size", project.details.size],
                ...(project.details.duration ? [["Duration", project.details.duration]] : []),
                ["Services delivered", project.details.services],
                ...(project.details.features ? [["Key features", project.details.features]] : []),
              ] as [string, string][]
            ).map(([k, v]) => (
              <div key={k} className="border-b border-ink/15 py-5 sm:pr-8">
                <dt className="eyebrow text-muted-foreground">{k}</dt>
                <dd className="mt-2 text-lg">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
      {project.video && (
        <Container className="pb-12">
          <video
            src={project.video}
            className="aspect-video w-full rounded-sm bg-stone object-cover"
            controls
            playsInline
            loop
            preload="metadata"
            aria-label={`${project.name} stand video`}
          />
        </Container>
      )}
      <div className="flex snap-x gap-5 overflow-x-auto px-5 pb-24 md:px-10" aria-label="Gallery">
        {project.gallery.map((g, i) => (
          <img
            key={i}
            src={g}
            alt={`${project.name} gallery image ${i + 1}`}
            loading="lazy"
            className="h-64 w-auto max-w-[85vw] shrink-0 snap-center rounded-sm object-contain md:h-[60vh]"
          />
        ))}
      </div>
      <Link
        to="/portfolio/$slug"
        params={{ slug: next.slug }}
        className="group relative block overflow-hidden bg-secondary text-foreground"
      >
        <img
          src={next.img}
          alt=""
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-1000 group-hover:scale-100 group-hover:opacity-30"
        />
        <Container className="relative flex items-center justify-between py-20">
          <div className="min-w-0">
            <p className="eyebrow text-accent-text">Next project</p>
            <p className="mt-3 font-display text-4xl leading-tight md:text-7xl">{next.name}</p>
          </div>
          <ArrowRight className="ml-5 h-8 w-8 shrink-0 transition-transform duration-500 group-hover:translate-x-3 md:h-12 md:w-12" />
        </Container>
      </Link>
      <CtaBand />
    </>
  );
}
