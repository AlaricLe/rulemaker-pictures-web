import tvcIcon from "@/assets/icons/tvc.webp";
import filmIcon from "@/assets/icons/film.webp";
import mvIcon from "@/assets/icons/mv.webp";
import type { StaticImageData } from "next/image";
import type { ServiceCode } from "@/i18n/types";

export type Service = {
  code: ServiceCode;
  icon: StaticImageData;
};

export const services: Service[] = [
  { code: "TVC", icon: tvcIcon },
  { code: "Film", icon: filmIcon },
  { code: "MV", icon: mvIcon },
];
