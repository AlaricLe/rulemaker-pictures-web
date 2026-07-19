export type ProjectCategory = "TVC" | "Film" | "Music Video";

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: number;
  summary: string;
  image: string;
  imageAlt: string;
  /** Optional reel/clip URL — when set, the card previews it on hover and the lightbox plays it instead of the still. */
  video?: string;
};

/**
 * Placeholder portfolio entries — RulerMaker Pictures has no case studies on
 * file yet (confirmed during shape). Swap these for real projects and reel
 * footage as they become available; structure and imagery sourcing (verified
 * Unsplash stills) are production-ready as-is.
 */
export const projects: Project[] = [
  {
    slug: "roadside-tvc",
    title: "Roadside",
    client: "Placeholder Brand Co.",
    category: "TVC",
    year: 2025,
    summary:
      "A national spot shot on location outside Hanoi — one slate, one road, one long golden-hour take.",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Clapperboard held up on a desert roadside location during a commercial shoot.",
  },
  {
    slug: "premiere-night-tvc",
    title: "Premiere Night",
    client: "Placeholder Studio",
    category: "TVC",
    year: 2024,
    summary:
      "A launch campaign built around a real screening-room reaction — no actors, no script, just the room watching.",
    image:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A full cinema audience seated in red chairs, watching a screening.",
  },
  {
    slug: "reel-to-reel-film",
    title: "Reel to Reel",
    client: "Independent",
    category: "Film",
    year: 2025,
    summary:
      "A short documentary on Hanoi's last working film-reel archivists, cut on the same stock they're trying to save.",
    image:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Vintage film reels and a hand-crank projector mounted on a brick wall.",
  },
  {
    slug: "the-last-showing-film",
    title: "The Last Showing",
    client: "Independent",
    category: "Film",
    year: 2024,
    summary:
      "A single-take short about the final night of a single-screen cinema, shot with one viewer in an empty house.",
    image:
      "https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A lone figure sitting alone in a dark cinema lit by red aisle lights.",
  },
  {
    slug: "night-signal-mv",
    title: "Night Signal",
    client: "Placeholder Artist",
    category: "Music Video",
    year: 2025,
    summary:
      "A festival-stage performance piece cut live in-camera, built around crowd light and one wide lens.",
    image:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A crowd raising hands beneath blue and pink concert stage lighting.",
  },
  {
    slug: "static-mv",
    title: "Static",
    client: "Placeholder Artist",
    category: "Music Video",
    year: 2024,
    summary:
      "A single-performer piece shot in fog and hard backlight — no set, just the artist and the smoke machine.",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A silhouetted performer raising both arms into stage smoke and light.",
  },
];

export const projectCategories: ProjectCategory[] = ["TVC", "Film", "Music Video"];
