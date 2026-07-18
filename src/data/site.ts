export const site = {
  name: "RulerMaker Pictures",
  shortName: "RulerMaker",
  tagline: "Commercials, films, and music videos that don't look like everyone else's.",
  description:
    "A Hanoi-based production house specializing in TV commercials, films, and music videos. We bring creative, professional, and distinctive ideas to life through high-quality visual storytelling.",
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
} as const;

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;
