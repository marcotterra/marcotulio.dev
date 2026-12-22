export type Locale = "en" | "pt";

export const SITE = {
  en: {
    title: "Marco Tulio — Frontend Engineer & Systems Design Notes",
    description:
      "Personal portfolio, engineering notes, and interactive systems design proofs of concept.",
  },
  pt: {
    title: "Marco Tulio — Engenheiro Frontend & Notas de Systems Design",
    description:
      "Portfólio pessoal, notas de engenharia e provas de conceito interativas de systems design.",
  },
} as const;

export const UI = {
  en: {
    nav: {
      home: "Home",
      blog: "Writing",
      projects: "Projects",
      about: "About",
    },
    home: {
      heading: "Marco Tulio",
      lead: "Senior frontend engineer studying systems design. I write notes and build interactive proofs of concept to understand how distributed systems behave.",
      primaryCta: "Read writing",
      secondaryCta: "Browse projects",
      writingHeading: "Recent writing",
      allWriting: "All writing",
      projectsHeading: "Projects and proofs of concept",
      allProjects: "All projects",
    },
    blog: {
      title: "Writing",
      subtitle: "Notes on frontend architecture, systems design, and interactive experiments.",
      empty: "No posts published yet.",
      updatedOn: "Updated on",
      otherLangBadge: "PT-BR",
      backToBlog: "Back to writing",
    },
    projects: {
      title: "Projects & PoCs",
      subtitle: "Hands-on experiments, learning projects, and interactive systems design models.",
      viewCode: "View code",
      openDemo: "Open demo",
      empty: "No projects listed yet.",
    },
    about: {
      title: "About",
      heading: "About me",
      paragraphs: [
        "I am a senior frontend engineer based in Brazil. Over the years I have worked on web applications, design systems, and frontend architecture.",
        "Right now I am studying systems design from first principles—rate limiting, caching, consistency, queues, and how backend tradeoffs show up in the browser.",
        "This site is where I publish writing, small learning projects, and interactive proofs of concept built with Astro, React, and Cloudflare.",
      ],
      contactHeading: "Elsewhere",
    },
    footer: {
      note: "Built with Astro and Cloudflare Workers.",
      rss: "RSS",
    },
    langSwitch: {
      label: "PT",
      ariaLabel: "Mudar para Português",
    },
  },
  pt: {
    nav: {
      home: "Início",
      blog: "Textos",
      projects: "Projetos",
      about: "Sobre",
    },
    home: {
      heading: "Marco Tulio",
      lead: "Engenheiro frontend sênior estudando systems design. Escrevo notas e construo provas de conceito interativas para entender como sistemas distribuídos funcionam.",
      primaryCta: "Ler textos",
      secondaryCta: "Ver projetos",
      writingHeading: "Textos recentes",
      allWriting: "Todos os textos",
      projectsHeading: "Projetos e provas de conceito",
      allProjects: "Todos os projetos",
    },
    blog: {
      title: "Textos",
      subtitle: "Notas sobre arquitetura frontend, systems design e experimentos interativos.",
      empty: "Nenhum texto publicado ainda.",
      updatedOn: "Atualizado em",
      otherLangBadge: "EN",
      backToBlog: "Voltar para textos",
    },
    projects: {
      title: "Projetos e PoCs",
      subtitle:
        "Experimentos práticos, projetos de estudo e modelos interativos de systems design.",
      viewCode: "Ver código",
      openDemo: "Abrir demo",
      empty: "Nenhum projeto listado ainda.",
    },
    about: {
      title: "Sobre",
      heading: "Sobre mim",
      paragraphs: [
        "Sou engenheiro frontend sênior no Brasil. Ao longo dos últimos anos trabalhei com aplicações web, design systems e arquitetura frontend.",
        "Atualmente estou estudando systems design a partir dos fundamentos: rate limiting, cache, consistência, filas e como decisões de backend aparecem no navegador.",
        "Este site reúne meus textos, projetos de aprendizado e provas de conceito interativas feitas com Astro, React e Cloudflare.",
      ],
      contactHeading: "Links",
    },
    footer: {
      note: "Feito com Astro e Cloudflare Workers.",
      rss: "RSS",
    },
    langSwitch: {
      label: "EN",
      ariaLabel: "Switch to English",
    },
  },
} as const;

export function getLocaleFromUrl(url: URL): Locale {
  const [, firstSegment] = url.pathname.split("/");
  if (firstSegment === "pt") return "pt";
  return "en";
}

export function getLocalizedPath(path: string, locale: Locale): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "pt") {
    return clean === "/" ? "/pt/" : `/pt${clean}`;
  }
  return clean;
}

export function getAlternateUrl(url: URL, targetLocale: Locale): string {
  const pathname = url.pathname;
  const withoutLocale = pathname.replace(/^\/pt(?=\/|$)/, "") || "/";
  return getLocalizedPath(withoutLocale, targetLocale);
}
