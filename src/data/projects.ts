import type { StaticImageData } from "next/image";
import type { ProjectCategory, ProjectSlug } from "@/i18n/types";
import sunPhuquocAirwaysThumb from "@/assets/work/sun-phuquoc-airways-tvc.webp";
import baoTinMinhChauTetThumb from "@/assets/work/bao-tin-minh-chau-tet-tvc.webp";
import sealoyaltyThumb from "@/assets/work/sealoyalty-tvc.webp";
import gaiSameOldStoryThumb from "@/assets/work/gai-same-old-story-mv.webp";
import seabankKetNoiGiaTriThumb from "@/assets/work/seabank-ket-noi-gia-tri-tvc.webp";
import theCassetteTuaDemNayThumb from "@/assets/work/the-cassette-tua-dem-nay-mv.webp";

export type { ProjectCategory };

export type ProjectCredits = {
  productionHouse?: string;
  director?: string;
  producer?: string;
  dop?: string;
};

export type Project = {
  slug: ProjectSlug;
  category: ProjectCategory;
  /** ISO date (YYYY-MM-DD) — drives both the newest-first ordering and the locale-formatted date shown in the lightbox. */
  date: string;
  credits: ProjectCredits;
  image: StaticImageData;
  /** Optional reel/clip URL — when set, the card previews it on hover and the lightbox plays it instead of the still. */
  video?: string;
};

/**
 * Real client work, per the 2026-07 feedback packet (feedback.md) and the
 * thumbnail/video folder shared afterward, newest first as requested.
 * Source videos from that folder are not wired in yet (too large to commit
 * to the repo as static assets) — add `video` with a hosted URL once the
 * reels are uploaded somewhere servable. Translatable copy (title, summary,
 * imageAlt) lives in src/i18n/{en,vi}.ts under work.projects[slug].
 */
export const projects: Project[] = [
  {
    slug: "sun-phuquoc-airways-tvc",
    category: "TVC",
    date: "2026-07-15",
    credits: {
      productionHouse: "Rulemakerpicturesvn",
      director: "Xuan Minh",
      producer: "Tu Uyen",
      dop: "Dang Khoa",
    },
    image: sunPhuquocAirwaysThumb,
  },
  {
    slug: "bao-tin-minh-chau-tet-tvc",
    category: "TVC",
    date: "2026-03-01",
    credits: {
      director: "Xuan Minh",
      producer: "Tu Uyen",
    },
    image: baoTinMinhChauTetThumb,
  },
  {
    slug: "sealoyalty-tvc",
    category: "TVC",
    date: "2025-08-26",
    credits: {
      productionHouse: "Rulemakerpicturesvn",
      director: "Xuan Minh",
    },
    image: sealoyaltyThumb,
  },
  {
    slug: "gai-same-old-story-mv",
    category: "Music Video",
    date: "2024-05-10",
    credits: {
      productionHouse: "Rulemakerpicturesvn",
      director: "Xuan Minh",
    },
    image: gaiSameOldStoryThumb,
  },
  {
    slug: "seabank-ket-noi-gia-tri-tvc",
    category: "TVC",
    date: "2024-05-08",
    credits: {
      productionHouse: "Rulemakerpicturesvn",
      director: "Xuan Minh",
    },
    image: seabankKetNoiGiaTriThumb,
  },
  {
    slug: "the-cassette-tua-dem-nay-mv",
    category: "Music Video",
    date: "2023-03-22",
    credits: {
      director: "Xuan Minh, Huy Dau",
      producer: "Tu Anh",
    },
    image: theCassetteTuaDemNayThumb,
  },
];

export const projectCategories: ProjectCategory[] = ["TVC", "Film", "Music Video"];
