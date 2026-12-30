import { getContent, getSite } from "@/content";
import { AmbientCanvas } from "@/components/dune/AmbientCanvas";
import { CursorTrail } from "@/components/dune/CursorTrail";
import { EasterEgg } from "@/components/dune/EasterEgg";
import { DuneProvider, ShakeRoot } from "@/components/dune/DuneProvider";
import { ParallaxDunes } from "@/components/dune/ParallaxDunes";
import { ScrollEffects } from "@/components/dune/ScrollEffects";
import { About } from "@/components/site/About";
import { BottomNav } from "@/components/site/BottomNav";
import { Contact } from "@/components/site/Contact";
import { Experience } from "@/components/site/Experience";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Projects } from "@/components/site/Projects";
import { Stack } from "@/components/site/Stack";
import { getDictionary, locales } from "./dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const [ui, content] = await Promise.all([getDictionary(), getContent()]);
  const site = getSite();

  const headerLinks = [
    { href: "#acerca", label: ui.nav.about },
    { href: "#proyectos", label: ui.nav.projects },
    { href: "#experiencia", label: ui.nav.experience },
    { href: "#stack", label: ui.nav.stack },
    { href: "#contacto", label: ui.nav.contact },
  ];
  const bottomLinks = [
    { id: "inicio", label: ui.nav.home },
    { id: "proyectos", label: ui.nav.projects },
    { id: "stack", label: ui.nav.stack },
    { id: "contacto", label: ui.nav.contact },
  ];

  const profile = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: content.hero.role,
    description: content.hero.intro,
    address: site.location,
    inLanguage: lang,
    sameAs: [site.links.github, site.links.linkedin, site.links.website].filter(Boolean),
  };

  return (
    <DuneProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
      />
      <ScrollEffects />
      <ParallaxDunes />
      <AmbientCanvas />
      <CursorTrail />
      <EasterEgg message={ui.easter.message} />
      <ShakeRoot>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-sm focus:bg-primary focus:px-gutter-md focus:py-gutter-sm focus:font-label focus:text-label-md focus:text-on-primary"
        >
          {ui.a11y.skip}
        </a>
        <Header
          name={site.name}
          lang={lang}
          locales={locales}
          labels={{
            nav: ui.nav.label,
            languageLabel: ui.language.label,
            pulseActivate: ui.pulse.activate,
            pulseActive: ui.pulse.active,
            motionPause: ui.motion.pause,
            motionResume: ui.motion.resume,
            links: headerLinks,
          }}
        />
        <main id="contenido" tabIndex={-1} className="relative z-20 outline-none flex-1 pb-16 md:pb-0">
          <Hero
            name={site.name}
            hero={content.hero}
            projectCount={content.projects.items.length}
            ui={ui.hero}
          />
          <Marquee items={content.hero.marquee} />
          <About
            about={content.about}
            initials={site.initials}
            location={site.location}
            ui={ui.about}
          />
          <Projects projects={content.projects} ui={ui.projects} />
          <Experience experience={content.experience} />
          <Stack stack={content.stack} />
          <Contact
            contact={content.contact}
            email={site.email}
            location={site.location}
            links={site.links}
            ui={ui.contact}
          />
        </main>
        <Footer name={site.name} footer={content.footer} />
      </ShakeRoot>
      <BottomNav label={ui.nav.mobileLabel} links={bottomLinks} />
    </DuneProvider>
  );
}
