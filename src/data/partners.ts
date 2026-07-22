import type { StaticImageData } from "next/image";
import tpbank from "@/assets/partners/tpbank.png";
import vietcombank from "@/assets/partners/vietcombank.png";
import seabank from "@/assets/partners/seabank.png";
import vinhomes from "@/assets/partners/vinhomes.png";
import sunGroup from "@/assets/partners/sun-group.png";
import cenGroup from "@/assets/partners/cen-group.png";
import dibao from "@/assets/partners/dibao.png";
import cuuVanLong from "@/assets/partners/cuu-van-long.png";
import agribank from "@/assets/partners/agribank.png";
import cmcTelecom from "@/assets/partners/cmc-telecom.png";
import coMemHomeLab from "@/assets/partners/co-mem-homelab.png";
import aceFoods from "@/assets/partners/ace-foods.jpg";
import garena from "@/assets/partners/garena.png";
import vinfast from "@/assets/partners/vinfast.png";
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
