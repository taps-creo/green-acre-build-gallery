import type { ReactNode } from "react";
import { Container } from "./Sections";

export function LegalPage({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section className="bg-background pt-36 pb-24 md:pt-44 md:pb-32">
      <Container>
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow text-accent-text">{label}</p>
          <h1 className="mt-5 text-5xl md:text-7xl">{title}</h1>
          <p className="mt-6 text-lg text-muted-foreground">{intro}</p>
          <p className="mt-4 text-sm text-muted-foreground">Last updated 28 October 2026</p>
          <div className="legal-copy mt-14 border-t pt-10">{children}</div>
        </div>
      </Container>
    </section>
  );
}
