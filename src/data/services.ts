export type Service = {
  code: string;
  name: string;
  description: string;
};

export const services: Service[] = [
  {
    code: "TVC",
    name: "TV Commercials",
    description:
      "Brand and product campaigns built for broadcast and digital — concepted, shot, and cut to hold attention in fifteen seconds or ninety.",
  },
  {
    code: "Film",
    name: "Film",
    description:
      "Short films, brand documentaries, and long-form narrative work, produced with the same care as a feature — from script to final grade.",
  },
  {
    code: "MV",
    name: "Music Video",
    description:
      "Visual identities for artists and labels — performance, narrative, or both — built around the track, not bolted onto it.",
  },
];
