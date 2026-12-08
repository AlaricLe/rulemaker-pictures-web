import type { StaticImageData } from "next/image";
import tpbank from "@/assets/partners/tpbank.webp";
import vietcombank from "@/assets/partners/vietcombank.webp";
import seabank from "@/assets/partners/seabank.webp";
import vinhomes from "@/assets/partners/vinhomes.webp";
import sunGroup from "@/assets/partners/sun-group.webp";
import cenGroup from "@/assets/partners/cen-group.webp";
import dibao from "@/assets/partners/dibao.webp";
import cuuVanLong from "@/assets/partners/cuu-van-long.webp";
import agribank from "@/assets/partners/agribank.webp";
import cmcTelecom from "@/assets/partners/cmc-telecom.webp";
import coMemHomeLab from "@/assets/partners/co-mem-homelab.webp";
import aceFoods from "@/assets/partners/ace-foods.webp";
import garena from "@/assets/partners/garena.webp";
import vinfast from "@/assets/partners/vinfast.webp";
import sunPhuQuocAirways from "@/assets/partners/sun-phu-quoc-airways.webp";

export type Partner = {
  name: string;
  logo: StaticImageData;
};

export const partners: Partner[] = [
  { name: "Vinhomes", logo: vinhomes },
  { name: "Sun Group", logo: sunGroup },
  { name: "Cen Group", logo: cenGroup },
  { name: "VinFast", logo: vinfast },
  { name: "Sun PhuQuoc Airways", logo: sunPhuQuocAirways },
  { name: "Vietcombank", logo: vietcombank },
  { name: "SeABank", logo: seabank },
  { name: "Agribank", logo: agribank },
  { name: "TPBank", logo: tpbank },
  { name: "CMC Telecom", logo: cmcTelecom },
  { name: "Garena", logo: garena },
  { name: "Cỏ Mềm HomeLab", logo: coMemHomeLab },
  { name: "Cửu Vân Long", logo: cuuVanLong },
  { name: "DIBAO", logo: dibao },
  { name: "Ace Foods", logo: aceFoods },
];
