import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Linkedin } from "lucide-react";
import { contact } from "@/lib/site-data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-secondary text-foreground">
      <div className="mx-auto max-w-[1680px] px-5 md:px-10">
        <div className="grid gap-12 border-b border-border py-20 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo className="h-16 md:h-20" />
            <p className="mt-10 max-w-md font-display text-4xl leading-[1.05]">
              We Don't Just Build Stands.{" "}
              <em className="text-accent-text">We Build Experiences.</em>
            </p>
          </div>
          <div className="md:col-span-2">
            <h2 className="eyebrow text-accent-text">Explore</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                ["/", "Home"],
                ["/about", "About"],
                ["/services", "Services"],
                ["/portfolio", "Projects"],
                ["/contact", "Contact"],
              ].map(([to, l]) => (
                <li key={to}>
                  <Link to={to} className="link-draw text-muted-foreground hover:text-foreground">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h2 className="eyebrow text-accent-text">Contact</h2>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li>
                <a href={contact.phoneHref} className="link-draw hover:text-foreground">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="link-draw hover:text-foreground">
                  {contact.email}
                </a>
              </li>
              <li className="max-w-[16rem]">{contact.address}</li>
              <li className="pt-3">
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Green Acre Designs on LinkedIn"
                  className="group inline-flex items-center gap-3 text-foreground transition-colors hover:text-accent-text"
                >
                  <Linkedin className="h-5 w-5" strokeWidth={1.5} />
                  <span className="link-draw">LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h2 className="eyebrow text-accent-text">Hours</h2>
            <p className="mt-6 text-sm text-muted-foreground">{contact.hours}</p>
          </div>
        </div>
        <div className="flex flex-col gap-5 border-t border-border pb-24 pt-6 text-muted-foreground md:flex-row md:items-center md:justify-between md:pb-6">
          <p className="eyebrow text-[0.62rem] leading-relaxed sm:text-xs">
            © 2026 Green Acre Designs. All rights reserved.
          </p>
          <div className="eyebrow flex flex-col gap-3 text-[0.62rem] sm:flex-row sm:flex-wrap sm:gap-6 sm:text-xs">
            <Link to="/terms-of-use" className="link-draw w-fit">
              Terms & Disclaimer
            </Link>
            <Link to="/privacy-policy" className="link-draw w-fit">
              Privacy Policy
            </Link>
            <Link to="/cookie-policy" className="link-draw w-fit">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
