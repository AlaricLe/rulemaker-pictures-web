import type { StaticImageData } from "next/image";
import type { ProjectCategory, ProjectSlug } from "@/i18n/types";
import sunPhuquocAirwaysThumb from "@/assets/work/sun-phuquoc-airways-tvc.webp";
import baoTinMinhChauTetThumb from "@/assets/work/bao-tin-minh-chau-tet-tvc.webp";
import sealoyaltyThumb from "@/assets/work/sealoyalty-tvc.webp";
import gaiSameOldStoryThumb from "@/assets/work/gai-same-old-story-mv.webp";
import seabankKetNoiGiaTriThumb from "@/assets/work/seabank-ket-noi-gia-tri-tvc.webp";
import theCassetteTuaDemNayThumb from "@/assets/work/the-cassette-tua-dem-nay-mv.webp";
import pviBaoHiemDauKhiThumb from "@/assets/work/pvi-bao-hiem-dau-khi-tvc.webp";
import techcomlifeSongTronThumb from "@/assets/work/techcomlife-song-tron-film.webp";
import betterChoiceAwardThumb from "@/assets/work/better-choice-award-tvc.webp";
import kidplaza2026Thumb from "@/assets/work/kidplaza-2026-event.webp";
import kolKocTinNhiemThumb from "@/assets/work/kol-koc-tin-nhiem-tvc.webp";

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
  /**
   * Optional showcase cuts, first = default. Google Drive share links can't
   * be used as a native <video> src (no direct stream, CORS/cookie
   * restrictions), so these are Drive's `/preview` embed URLs rendered via
   * <iframe> in the lightbox — see driveEmbedUrl() below. With more than one,
   * the lightbox shows a "Video 1 / Video 2" switcher.
   */
  videos?: string[];
};

/** Converts a Google Drive "share" link into its embeddable `/preview` iframe URL. */
function driveEmbedUrl(fileId: string) {
  return `https://drive.google.com/file/d/${fileId}/preview`;
}

/**
 * Real client work, per the 2026-07 feedback packet (feedback.md) and the
 * thumbnail/video folder shared afterward, newest first as requested.
 * Showcase videos are hosted on Google Drive (client-provided share links,
 * 2026-07-23) and embedded via driveEmbedUrl(). Translatable copy (title,
 * summary, imageAlt) lives in src/i18n/{en,vi}.ts under work.projects[slug].
 */
export const projects: Project[] = [
  {
    slug: "pvi-bao-hiem-dau-khi-tvc",
    category: "TVC",
    date: "2026-12-04", // Drive upload date — placeholder until the client confirms
    credits: { productionHouse: "Rulemakerpicturesvn" },
    image: pviBaoHiemDauKhiThumb,
    videos: [driveEmbedUrl("1tf0G-qDB0S4JBJgBIuE_2Y4azFHuMovd")],
  },
  {
    slug: "techcomlife-song-tron-film",
    category: "Film",
    date: "2026-10-26", // Drive upload date — placeholder
    credits: { productionHouse: "Rulemakerpicturesvn" },
    image: techcomlifeSongTronThumb,
    videos: [driveEmbedUrl("1l4LrPXjqKun14ttM5HLH6XFvI9G3dETb")],
  },
  {
    slug: "better-choice-award-tvc",
    category: "TVC",
    date: "2026-10-04", // Drive upload date — placeholder
    credits: { productionHouse: "Rulemakerpicturesvn" },
    image: betterChoiceAwardThumb,
    videos: [
      driveEmbedUrl("1hkUtI4z7P1ljvxeeXHGz4ApOQM36SYvX"),
      driveEmbedUrl("1DFGiJbx2F9qbERxsJ4b7esjx89Mm2lww"),
    ],
  },
  {
    slug: "kidplaza-2026-event",
    category: "Event",
    date: "2026-10-04", // Drive upload date — placeholder
    credits: { productionHouse: "Rulemakerpicturesvn" },
    image: kidplaza2026Thumb,
    videos: [
      driveEmbedUrl("1FG19kGQWHCbJtkPrLDVFtwM-WcWbGULq"),
      driveEmbedUrl("1Kck06H3NRKsTBSz656EtlKH4Tz-LkIES"),
    ],
  },
  {
    slug: "kol-koc-tin-nhiem-tvc",
    category: "TVC",
    date: "2026-09-07", // Drive upload date — placeholder
    credits: { productionHouse: "Rulemakerpicturesvn" },
    image: kolKocTinNhiemThumb,
    videos: [
      driveEmbedUrl("1m2U_DvWkN5K0YWe0qwGswKWbcdoWpaOo"),
      driveEmbedUrl("1op4ZqdEmyZMOIlBhwsk6dNm-wcH3vpSa"),
    ],
  },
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
    videos: [driveEmbedUrl("1NCArb7Joj38Pz1o76ZWlnuTAxHSYqsBo")],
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
    videos: [driveEmbedUrl("1FiC1f5OgNcDECGMetko1tmlbCZQKZb5Q")],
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
    videos: [driveEmbedUrl("1YPkAc_jamAl0YpM4yEQ-Lm26b6XQNzXH")],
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
    videos: [driveEmbedUrl("1gTaqnhaeCLv-9PaiOeCPkW6H705CpA6k")],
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
    videos: [driveEmbedUrl("1su_9k3iD651o4G4-uKaRMAR7JkPRtaY7")],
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
    videos: [driveEmbedUrl("1Mm1E4pyle_gjd47AODlnRjzuWppawXVt")],
  },
];

export const projectCategories: ProjectCategory[] = ["TVC", "Film", "Music Video", "Event"];
