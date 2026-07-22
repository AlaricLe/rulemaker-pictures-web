import tvcIcon from "@/assets/icons/tvc.png";
import filmIcon from "@/assets/icons/film.png";
import mvIcon from "@/assets/icons/mv.png";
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
