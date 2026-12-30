import { getContent, getSite } from "@/content";
import { AmbientCanvas } from "@/components/dune/AmbientCanvas";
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
import { Lab } from "@/components/site/Lab";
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
    { href: "#laboratorio", label: ui.nav.lab },
    { href: "#stack", label: ui.nav.stack },
    { href: "#contacto", label: ui.nav.contact },
  ];
  const bottomLinks = [
    { id: "inicio", label: ui.nav.home },
    { id: "proyectos", label: ui.nav.projects },
    { id: "laboratorio", label: ui.nav.mobileLab },
    { id: "stack", label: ui.nav.stack },
    { id: "contacto", label: ui.nav.contact },
  ];

  return (
    <DuneProvider>
      <ScrollEffects />
      <ParallaxDunes />
      <AmbientCanvas />
      <ShakeRoot>
        <Header
          name={site.name}
          lang={lang}
          locales={locales}
          labels={{
            nav: ui.nav.label,
            languageLabel: ui.language.label,
            pulseActivate: ui.pulse.activate,
            pulseActive: ui.pulse.active,
            links: headerLinks,
          }}
        />
        <main className="relative z-20 flex-1 pb-16 md:pb-0">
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
          <Lab lab={content.lab} ui={ui.lab} />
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
