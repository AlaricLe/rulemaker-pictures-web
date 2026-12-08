export type Locale = "en" | "vi";

export type NavKey = "about" | "services" | "work" | "partners" | "contact";

export type ServiceCode = "TVC" | "Film" | "MV";

export type ProjectCategory = "TVC" | "Film" | "Music Video" | "Event";

export type ProjectSlug =
  | "pvi-bao-hiem-dau-khi-tvc"
  | "techcomlife-song-tron-film"
  | "better-choice-award-tvc"
  | "kidplaza-2026-event"
  | "kol-koc-tin-nhiem-tvc"
  | "sun-phuquoc-airways-tvc"
  | "bao-tin-minh-chau-tet-tvc"
  | "sealoyalty-tvc"
  | "gai-same-old-story-mv"
  | "seabank-ket-noi-gia-tri-tvc"
  | "the-cassette-tua-dem-nay-mv";

export type ProjectTypeId = "TV Commercial" | "Film" | "Music Video" | "Other";

export type Dictionary = {
  common: {
    openMenu: string;
    closeMenu: string;
    startProject: string;
  };
  nav: Record<NavKey, string>;
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scroll: string;
    scrollAria: string;
    pauseVideo: string;
    playVideo: string;
  };
  about: {
    heading: string;
    paragraph1: string;
    paragraph2Lead: string;
    paragraph2Highlight: string;
    founderAlt: string;
    founderName: string;
    founderRole: string;
  };
  services: {
    heading: string;
    ctaLabel: string;
    items: Record<ServiceCode, { name: string; description: string }>;
  };
  process: {
    heading: string;
    steps: Array<{ number: string; name: string; description: string }>;
  };
  work: {
    heading: string;
    filterAll: string;
    filterAriaLabel: string;
    categories: Record<ProjectCategory, string>;
    emptyMessage: string;
    closeAria: string;
    /** Label prefix for the video switcher when a project has several cuts ("Video" → "Video 1"). */
    videoTab: string;
    videoTabsAria: string;
    creditLabels: {
      productionHouse: string;
      director: string;
      producer: string;
      dop: string;
    };
    projects: Record<ProjectSlug, { title: string; summary: string; imageAlt: string }>;
  };
  partners: {
    heading: string;
  };
  contact: {
    heading: string;
    intro: string;
    photoAlt: string;
    mapTitle: string;
    mapShow: string;
    mapOpen: string;
    labels: {
      name: string;
      email: string;
      phone: string;
      projectType: string;
      message: string;
    };
    placeholders: {
      name: string;
      email: string;
      phone: string;
      message: string;
    };
    projectTypeLabels: Record<ProjectTypeId, string>;
    submit: string;
    statusOpening: string;
    statusSubmitted: string;
    quick: {
      heading: string;
      call: string;
      zalo: string;
      messenger: string;
      copyEmail: string;
      copied: string;
    };
    emailFields: {
      name: string;
      email: string;
      phone: string;
      projectType: string;
    };
  };
  footer: {
    tagline: string;
    navigate: string;
    contact: string;
    studio: string;
    rightsReserved: string;
    socialAria: {
      facebook: string;
      instagram: string;
      zalo: string;
      vimeo: string;
    };
  };
};
