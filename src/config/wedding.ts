/**
 * Bröllopskonfiguration – datum, platser, toastmasters m.m.
 * Ändra här för att uppdatera innehållet på sidan.
 */
export const WEDDING = {
  couple: "Hannes & Julia",
  dateLong: "Lördag 29 augusti 2026",
  /** ISO-datum för vigseln (används t.ex. av countdown). */
  ceremonyDateISO: "2026-08-29T14:00:00",
  ceremony: {
    place: "Hossmo kyrka",
    time: "14:00",
  },
  party: {
    place: "Hossmo gård",
    time: "Efter vigseln",
    ends: "02:00",
  },
  osaDeadline: "5 Juli 2026",
  dressCode: "Sommarfin",
  childrenPolicy: "Vi önskar en barnfri dag/kväll ❤️",
  gifts: "Vi önskar oss gärna ett bidrag till vår bröllopsresa.",
  toastmasters: [
    {
      name: "Jenny Griffin",
      email: "griffinlindahl@gmail.com",
      image: "JG.jpg",
    },
    {
      name: "Erik Tebrell",
      email: "eriktebrell@gmail.com",
      image: "tebbe.jpg",
    },
  ],
  toastInfo: {
    deadline: "1 Augusti 2026",
    note: "Vill du hålla tal, spex eller göra något annat kul under kvällen? Hör gärna av dig i god tid så hjälper våra toastmasters till att pussla ihop programmet.",
  },
  transport: [
    "Buss: KLT:s linje 403 går från Kalmar C till Hossmo kyrka / Hossmo E22 på cirka 20 minuter. Se KLT-appen eller kalmarlanstrafik.se för aktuella tider.",
    "Bil: Det finns parkering vid både Hossmo kyrka och Hossmo gård – samåk gärna om ni kan.",
    "Taxi: Till exempel Sverigetaxi Kalmar 0480-44 44 44 eller Kalmar Taxi 0480-28 200 (förboka gärna).",
  ],
  maps: {
    ceremonyLink: "https://maps.google.com/?q=Hossmo+kyrka",
    partyLink: "https://maps.google.com/?q=Hossmo+g%C3%A5rd",
    embedSrc:
      "https://www.google.com/maps?q=Hossmo%20G%C3%A5rd%2C%20Kalmar&output=embed",
  },
  /** Shared Google Photos album where guests can view and upload photos. */
  photosAlbumUrl:
    "https://photos.google.com/share/AF1QipOYg4d5s9ExzZ7IoBhAvUCCqKmh66O3KJycwFeUPG-oP9DbclRsQEkHv9eIilvWTg?key=QVVOX1UtSTI0dklkSmI2dzFLalltR29QREZFLVN3",
} as const;

export type WeddingConfig = typeof WEDDING;
