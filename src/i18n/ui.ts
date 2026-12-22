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
      menu: "Menu",
      closeMenu: "Close",
      ariaLabel: "Main navigation",
      mobileAriaLabel: "Mobile navigation",
    },
    theme: {
      toLight: "Light",
      toDark: "Dark",
      toLightAria: "Switch to light theme",
      toDarkAria: "Switch to dark theme",
    },
    home: {
      headingLines: ["Systems design,", "from the browser."] as const,
      lead: "Marco Tulio — Senior Frontend Engineer in Brazil. I write concise notes and build live browser proofs of concept to study how distributed systems behave.",
      primaryCta: "Try the live lab",
      secondaryCta: "Read latest writing",
      labHeading: "Interactive lab: Token Bucket Rate Limiter",
      labSub:
        "Send bursts faster than the refill rate to watch capacity drain and HTTP 429 rejections appear in real time.",
      labLink: "Read the full article",
      lensHeading: "Backend tradeoffs reach the browser.",
      lensSub:
        "Distributed system limits surface directly in client UX—as retry storms, stale caches, or frozen queues.",
      lensNaiveTitle: "Without systems context",
      lensNaiveItems: [
        "Immediate client retries amplify HTTP 429 traffic spikes into cascading failures.",
        "Uncoordinated CDN, edge, and local caches surface stale or flickering UI states.",
        "Static diagrams hide burst edge cases until production load exposes them.",
      ] as const,
      lensAwareTitle: "Studying from first principles",
      lensAwareItems: [
        "Respect Retry-After headers and pair token-bucket limits with jittered exponential backoff.",
        "Separate zero-JS static pages from on-demand edge routes with clear invalidation rules.",
        "Test behavior in small runnable browser simulations embedded directly inside each note.",
      ] as const,
      writingHeading: "Recent writing",
      writingSub:
        "Bilingual notes published in English or Portuguese without holding back single-language drafts.",
      allWriting: "Browse all writing",
      edgeKicker: "Edge runtime study · Astro · Cloudflare Workers",
      edgeBody:
        "On-demand SSR JSON endpoint running on Cloudflare Workers alongside a static-first Astro build—demonstrating per-route server rendering without sacrificing zero-JS pages.",
      edgeSampleLabel: "Sample payload",
      edgeOpenLive: "Open /api.json",
      allProjects: "Explore all projects",
      roadmapHeading: "Next in the lab",
      roadmapSub: "Planned interactive models on the systems design study roadmap.",
      roadmapItems: [
        {
          title: "Cache Eviction (LRU / LFU)",
          summary: "Comparing hit ratios and eviction order under skewed access patterns.",
          tone: "signal" as const,
        },
        {
          title: "Consistent Hashing Ring",
          summary: "Adding and removing nodes with virtual replicas to inspect key remapping.",
          tone: "dusk" as const,
        },
        {
          title: "Circuit Breaker States",
          summary: "Closed, open, and half-open transitions under downstream failure bursts.",
          tone: "amber" as const,
        },
        {
          title: "Retry & Jittered Backoff",
          summary: "Comparing synchronized thundering herds against full-jitter retries.",
          tone: "muted" as const,
        },
      ] as const,
      archHeading: "Site architecture",
      archItems: [
        {
          term: "Static first",
          detail: "Astro 7.5 pre-renders prose with zero client JavaScript by default.",
          tone: "signal" as const,
        },
        {
          term: "Lazy islands",
          detail: "React 19 simulations hydrate only on visibility behind typed UI wrappers.",
          tone: "dusk" as const,
        },
        {
          term: "Edge runtime",
          detail: "Deployed on Cloudflare Workers with per-route SSR endpoints.",
          tone: "amber" as const,
        },
        {
          term: "Bilingual publishing",
          detail: "English and Portuguese routes stay synchronized without blocking posts.",
          tone: "ink" as const,
        },
      ] as const,
      contactHeading: "Background & links",
      contactBody:
        "Senior frontend engineer based in Brazil, focused on web applications, design systems, and frontend architecture. Follow new notes via RSS or inspect the code on GitHub.",
      aboutBtn: "About Marco",
      projectsBtn: "Inspect projects",
    },
    sim: {
      ariaLabel: "Token Bucket Rate Limiter Simulator",
      liveTag: "Live client-side simulation",
      title: "Token Bucket Simulator",
      presetLabel: "Rate limiter preset",
      standardLabel: "Standard (10 / 2s)",
      strictLabel: "Strict (5 / 1s)",
      availableLabel: "Available capacity",
      sendOne: "Send 1 request",
      sendBurst: "Send burst (5)",
      reset: "Reset",
      acceptedLabel: "Accepted (200)",
      limitedLabel: "Limited (429)",
      traceLabel: "Recent request pulse",
      traceSlots: "18 slots",
      logLabel: "Recent request log",
      logHint: "Latest 6",
      logEmpty: "Send a request or burst to inspect responses.",
      remainingPrefix: "left",
      refillSummary: (rate: number, max: number) =>
        `Client-side simulation · Refills ${rate} token${rate > 1 ? "s" : ""}/sec up to ${max} max.`,
      meterValueLabel: (tokens: number, max: number, percent: number) =>
        `${tokens} of ${max} tokens available (${percent}%)`,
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
      kinds: {
        poc: "Interactive PoC",
        project: "Project",
        study: "Edge runtime study",
      },
      statuses: {
        active: "Active",
        archived: "Archived",
        experiment: "Experiment",
      },
    },
    about: {
      title: "About",
      heading: "About Marco Tulio",
      role: "Senior Frontend Engineer · Brazil",
      paragraphs: [
        "I am a senior frontend engineer based in Brazil. Over the years I have worked on web applications, design systems, and frontend architecture.",
        "Right now I am studying systems design from first principles—rate limiting, caching, consistency, queues, and how backend tradeoffs show up in the browser.",
        "This site is where I publish writing, small learning projects, and interactive proofs of concept built with Astro, React, and Cloudflare.",
      ],
      focusHeading: "Current focus",
      focusItems: [
        "First-principles systems design from the browser edge",
        "Zero-JS static architecture with hydrated React 19 islands",
        "Design systems and accessible interactive tooling",
      ] as const,
      contactHeading: "Elsewhere",
      rssLabel: "RSS feed",
    },
    footer: {
      note: "Built with Astro and Cloudflare Workers.",
      rss: "RSS feed",
      edgeApi: "Edge API",
    },
    langSwitch: {
      enAria: "Switch to English",
      ptAria: "Mudar para Português",
    },
  },
  pt: {
    nav: {
      home: "Início",
      blog: "Textos",
      projects: "Projetos",
      about: "Sobre",
      menu: "Menu",
      closeMenu: "Fechar",
      ariaLabel: "Navegação principal",
      mobileAriaLabel: "Navegação móvel",
    },
    theme: {
      toLight: "Claro",
      toDark: "Escuro",
      toLightAria: "Mudar para tema claro",
      toDarkAria: "Mudar para tema escuro",
    },
    home: {
      headingLines: ["Systems design,", "pelo navegador."] as const,
      lead: "Marco Tulio — Engenheiro Frontend Sênior no Brasil. Escrevo notas diretas e construo provas de conceito interativas para estudar sistemas distribuídos.",
      primaryCta: "Testar o lab ao vivo",
      secondaryCta: "Ler textos recentes",
      labHeading: "Lab interativo: Rate Limiter Token Bucket",
      labSub:
        "Envie rajadas acima da taxa de recarga para observar a capacidade cair e rejeições HTTP 429 surgirem em tempo real.",
      labLink: "Ler o texto completo",
      lensHeading: "Decisões de backend chegam ao navegador.",
      lensSub:
        "Limites de sistemas distribuídos aparecem direto na UX — como tempestades de retry, cache obsoleto ou filas travadas.",
      lensNaiveTitle: "Sem contexto de sistemas",
      lensNaiveItems: [
        "Retries imediatos no cliente amplificam picos de HTTP 429 em falhas em cascata.",
        "Caches de CDN, edge e memória local desalinhados geram estados inconsistentes na UI.",
        "Diagramas estáticos escondem casos de borda até o tráfego de produção expô-los.",
      ] as const,
      lensAwareTitle: "Estudando pelos fundamentos",
      lensAwareItems: [
        "Respeitar Retry-After e combinar limites de taxa com backoff exponencial com jitter.",
        "Separar páginas estáticas zero-JS de rotas edge sob demanda com regras claras de cache.",
        "Testar o comportamento em pequenas simulações executáveis dentro de cada texto.",
      ] as const,
      writingHeading: "Textos recentes",
      writingSub:
        "Notas bilíngues publicadas em inglês ou português sem travar rascunhos em um só idioma.",
      allWriting: "Ver todos os textos",
      edgeKicker: "Estudo em edge runtime · Astro · Cloudflare Workers",
      edgeBody:
        "Endpoint JSON com SSR sob demanda rodando em Cloudflare Workers ao lado de um build estático em Astro — sem abrir mão de páginas zero-JS.",
      edgeSampleLabel: "Exemplo de resposta",
      edgeOpenLive: "Abrir /api.json",
      allProjects: "Explorar projetos",
      roadmapHeading: "Próximos experimentos",
      roadmapSub: "Modelos interativos planejados no roadmap de systems design.",
      roadmapItems: [
        {
          title: "Cache Eviction (LRU / LFU)",
          summary: "Comparando taxas de acerto e ordem de remoção sob padrões assimétricos.",
          tone: "signal" as const,
        },
        {
          title: "Consistent Hashing Ring",
          summary: "Adicionando e removendo nós com réplicas virtuais para observar remapeamentos.",
          tone: "dusk" as const,
        },
        {
          title: "Circuit Breaker States",
          summary: "Transições fechado, aberto e meio-aberto sob falhas em cascata.",
          tone: "amber" as const,
        },
        {
          title: "Retry & Jittered Backoff",
          summary: "Comparando thundering herd sincronizado com retries com full jitter.",
          tone: "muted" as const,
        },
      ] as const,
      archHeading: "Arquitetura do site",
      archItems: [
        {
          term: "Estático primeiro",
          detail: "Astro 7.5 pré-renderiza textos com zero JavaScript no cliente por padrão.",
          tone: "signal" as const,
        },
        {
          term: "Ilhas sob demanda",
          detail:
            "Simulações em React 19 hidratam só ao ficarem visíveis atrás de wrappers tipados.",
          tone: "dusk" as const,
        },
        {
          term: "Edge runtime",
          detail: "Publicado em Cloudflare Workers com endpoints SSR por rota.",
          tone: "amber" as const,
        },
        {
          term: "Publicação bilíngue",
          detail: "Rotas em inglês e português sincronizadas sem bloquear textos de um idioma.",
          tone: "ink" as const,
        },
      ] as const,
      contactHeading: "Trajetória e links",
      contactBody:
        "Engenheiro frontend sênior no Brasil, focado em aplicações web, design systems e arquitetura frontend. Acompanhe via RSS ou veja o código no GitHub.",
      aboutBtn: "Sobre Marco",
      projectsBtn: "Ver projetos",
    },
    sim: {
      ariaLabel: "Simulador de Rate Limiter Token Bucket",
      liveTag: "Simulação ao vivo no cliente",
      title: "Simulador Token Bucket",
      presetLabel: "Configuração do rate limiter",
      standardLabel: "Padrão (10 / 2s)",
      strictLabel: "Restrito (5 / 1s)",
      availableLabel: "Capacidade disponível",
      sendOne: "Enviar 1 requisição",
      sendBurst: "Enviar rajada (5)",
      reset: "Resetar",
      acceptedLabel: "Aceitas (200)",
      limitedLabel: "Limitadas (429)",
      traceLabel: "Pulso recente de requisições",
      traceSlots: "18 slots",
      logLabel: "Log recente",
      logHint: "Últimas 6",
      logEmpty: "Envie uma requisição ou rajada para inspecionar as respostas.",
      remainingPrefix: "restantes",
      refillSummary: (rate: number, max: number) =>
        `Simulação no cliente · Recarrega ${rate} token${rate > 1 ? "s" : ""}/s até ${max} no máximo.`,
      meterValueLabel: (tokens: number, max: number, percent: number) =>
        `${tokens} de ${max} tokens disponíveis (${percent}%)`,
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
      kinds: {
        poc: "PoC interativa",
        project: "Projeto",
        study: "Estudo em edge runtime",
      },
      statuses: {
        active: "Ativo",
        archived: "Arquivado",
        experiment: "Experimento",
      },
    },
    about: {
      title: "Sobre",
      heading: "Sobre Marco Tulio",
      role: "Engenheiro Frontend Sênior · Brasil",
      paragraphs: [
        "Sou engenheiro frontend sênior no Brasil. Ao longo dos últimos anos trabalhei com aplicações web, design systems e arquitetura frontend.",
        "Atualmente estou estudando systems design a partir dos fundamentos: rate limiting, cache, consistência, filas e como decisões de backend aparecem no navegador.",
        "Este site reúne meus textos, projetos de aprendizado e provas de conceito interativas feitas com Astro, React e Cloudflare.",
      ],
      focusHeading: "Foco atual",
      focusItems: [
        "Systems design a partir dos fundamentos na borda do navegador",
        "Arquitetura estática zero-JS com ilhas React 19 hidratadas",
        "Design systems e ferramentas interativas acessíveis",
      ] as const,
      contactHeading: "Links",
      rssLabel: "Feed RSS",
    },
    footer: {
      note: "Feito com Astro e Cloudflare Workers.",
      rss: "Feed RSS",
      edgeApi: "API Edge",
    },
    langSwitch: {
      enAria: "Switch to English",
      ptAria: "Mudar para Português",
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
