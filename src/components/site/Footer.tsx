import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { contact } from "@/lib/site-data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary-deep text-cream">
      <div className="mx-auto max-w-[1680px] px-5 md:px-10">
        <div className="grid gap-12 border-b border-cream/10 py-20 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo light className="h-16 md:h-20" />
            <p className="mt-10 max-w-md font-display text-4xl leading-[1.05]">We Don't Just Build Stands. <em className="text-accent">We Build Experiences.</em></p>
          </div>
          <div className="md:col-span-2">
            <h2 className="eyebrow text-accent">Explore</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {[["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/portfolio", "Projects"], ["/contact", "Contact"]].map(([to, l]) => (
                <li key={to}><Link to={to} className="link-draw text-cream/75 hover:text-cream">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h2 className="eyebrow text-accent">Contact</h2>
            <ul className="mt-6 space-y-3 text-sm text-cream/75">
              <li><a href={contact.phoneHref} className="link-draw hover:text-cream">{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`} className="link-draw hover:text-cream">{contact.email}</a></li>
              <li className="max-w-[16rem]">{contact.address}</li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h2 className="eyebrow text-accent">Hours</h2>
            <p className="mt-6 text-sm text-cream/75">{contact.hours}</p>
            <div className="mt-8 flex gap-2">
              {[{ h: contact.linkedin, I: Linkedin, l: "LinkedIn" }, { h: contact.facebook, I: Facebook, l: "Facebook" }, { h: contact.instagram, I: Instagram, l: "Instagram" }].map(({ h, I, l }) => (
                <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={l} className="flex h-10 w-10 items-center justify-center border border-cream/20 transition-colors hover:border-accent hover:bg-accent hover:text-ink"><I className="h-4 w-4" /></a>
              ))}
            </div>
          </div>
        </div>
        <p aria-hidden className="select-none py-6 text-center font-display text-[17vw] leading-[0.8] text-cream/[0.06]">Green Acre</p>
        <div className="flex flex-col gap-4 border-t border-cream/10 py-6 text-cream/55 md:flex-row md:items-center md:justify-between">
          <p className="eyebrow">© 2026 Green Acre Designs. All rights reserved.</p>
          <div className="eyebrow flex flex-wrap gap-6">
            <a href="#" className="link-draw">Terms of Use</a>
            <a href="#" className="link-draw">Privacy Policy</a>
            <a href="#" className="link-draw">Environmental Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
