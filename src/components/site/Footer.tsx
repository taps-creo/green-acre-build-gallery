import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { contact } from "@/lib/site-data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-primary-deep text-primary-foreground">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-20 md:grid-cols-12 md:px-10">
        <div className="md:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-xs font-display text-2xl leading-tight tracking-tight">We Don't Just Build Stands. <span className="text-accent">We Build Experiences.</span></p>
          <div className="mt-8 flex gap-3">
            {[{ h: contact.linkedin, I: Linkedin, l: "LinkedIn" }, { h: contact.facebook, I: Facebook, l: "Facebook" }, { h: contact.instagram, I: Instagram, l: "Instagram" }].map(({ h, I, l }) => (
              <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={l} className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/25 transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"><I className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <h2 className="eyebrow text-accent">Quick links</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {[["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/portfolio", "Projects"], ["/contact", "Contact"]].map(([to, l]) => (
              <li key={to}><Link to={to} className="link-draw opacity-80 hover:opacity-100">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="eyebrow text-accent">Contact</h2>
          <ul className="mt-5 space-y-3 text-sm opacity-85">
            <li><a href={contact.phoneHref} className="link-draw">{contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`} className="link-draw">{contact.email}</a></li>
            <li>{contact.address}</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="eyebrow text-accent">Hours</h2>
          <p className="mt-5 text-sm opacity-85">{contact.hours}</p>
          <p className="mt-3 text-sm opacity-85">Johannesburg · Cape Town</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-5 py-6 text-xs opacity-70 md:flex-row md:items-center md:justify-between md:px-10">
          <p>© 2026 Green Acre Designs. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="link-draw">Terms of Use</a>
            <a href="#" className="link-draw">Privacy Policy</a>
            <a href="#" className="link-draw">Environmental Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
