import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Contour } from "./Contour";
import { ContactForm } from "./ContactForm";
import { DecodedHeading } from "./DecodedHeading";
import { RevealSection } from "./RevealSection";
import { revealItem } from "./reveal";
import type { Content } from "@/content";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export function Contact({
  contact,
  email,
  location,
  links,
  ui,
}: {
  contact: Content["contact"];
  email: string;
  location: string;
  links: { linkedin: string; github: string };
  ui: Dictionary["contact"];
}) {
  const profiles = [
    { href: links.linkedin, label: ui.linkedin },
    { href: links.github, label: ui.github },
  ].filter((profile) => profile.href);

  return (
    <RevealSection id="contacto" className="mx-auto max-w-6xl px-gutter-md py-section md:px-gutter-lg">
      <div {...revealItem()} className="relative overflow-hidden rounded-sm border border-outline bg-surface-low p-gutter-lg shadow-dune-lg md:p-12">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-md lg:col-span-5">
            <span className="font-label text-label-sm text-secondary">{contact.eyebrow}</span>
            <DecodedHeading
              text={contact.title}
              className="font-display text-display-md-mobile font-bold leading-tight text-primary md:text-display-md"
            />
            <Contour />
            {contact.intro ? (
              <p className="text-pretty font-body text-body-lg text-on-surface">{contact.intro}</p>
            ) : null}
            <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
              {email ? (
                <a href={`mailto:${email}`} className="flex items-center gap-gutter-sm text-on-surface-variant hover:text-primary">
                  <Mail size={18} className="text-primary" aria-hidden="true" />
                  <span className="font-label text-label-md">{email}</span>
                </a>
              ) : null}
              {location ? (
                <div className="flex items-center gap-gutter-sm text-on-surface-variant">
                  <MapPin size={18} className="text-secondary" aria-hidden="true" />
                  <span className="font-label text-label-md">{location}</span>
                </div>
              ) : null}
            </div>
            {profiles.length > 0 ? (
              <div className="flex flex-wrap gap-gutter-sm">
                {profiles.map((profile) => (
                  <a
                    key={profile.href}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs rounded-sm border border-outline bg-surface-card px-gutter-md py-gutter-sm font-label text-label-md text-on-surface transition-colors hover:border-primary hover:text-primary"
                  >
                    <span>{profile.label}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
          <div className="lg:col-span-7">
            <ContactForm email={email} ui={ui} />
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
