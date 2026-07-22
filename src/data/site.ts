export const site = {
  name: "RulerMaker Pictures",
  shortName: "RulerMaker",
  address: {
    line1: "79 Ngọc Hồi Street",
    line2: "Hoàng Liệt Ward, Hanoi, Vietnam",
    mapQuery: "79 Ngọc Hồi Street, Hoàng Liệt Ward, Hanoi, Vietnam",
  },
  contact: {
    phoneDisplay: "+84 912 171 096",
    phoneHref: "tel:+84912171096",
    contactName: "Mr. Minh",
    email: "rulemakerpicturesvn@gmail.com",
  },
  socials: {
    instagram: "https://www.instagram.com/rulemakerpicturesvn/?hl=en",
    facebook: "https://www.facebook.com/rulemakerpicturesvn",
    vimeo: "https://vimeo.com/user84304868",
    zalo: "https://zalo.me/0912171096",
    messenger: "https://m.me/926351967226686",
  },
} as const;

export const navLinks = [
  { key: "about", href: "#about" },
  { key: "services", href: "#services" },
  { key: "work", href: "#work" },
  { key: "partners", href: "#partners" },
  { key: "contact", href: "#contact" },
] as const satisfies ReadonlyArray<{ key: import("@/i18n/types").NavKey; href: string }>;
