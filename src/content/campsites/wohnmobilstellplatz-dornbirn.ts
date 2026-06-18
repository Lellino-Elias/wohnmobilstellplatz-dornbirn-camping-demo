import type { CampsiteConfig } from "../types";

const IMG = "/campsites/wohnmobilstellplatz-dornbirn";

const wohnmobilstellplatzDornbirn: CampsiteConfig = {
  name: "Wohnmobilstellplatz Dornbirn",
  shortName: "Mathis",
  slug: "wohnmobilstellplatz-dornbirn",
  ort: "Dornbirn",
  region: "Vorarlberg",
  brandKind: "Stellplatz & Tiny House",
  regionLong: "Dornbirn · Vorarlberg · Österreich",

  heroVariant: "center",

  claim: "Ankommen, andocken, geborgen fühlen — in Dornbirn",
  claimEmphasis: "geborgen fühlen",
  emailDetail: "euer rotes Tiny House direkt am Teich",
  intro:
    "Drei voll versorgte Stellplätze und das rote Tiny House LORE am eigenen Teich: privat geführt von Familie Mathis, mitten in Dornbirn am Fuß des Karren — hier dockst du an und kommst zur Ruhe.",

  statement: {
    text: "Drei Plätze, ein Tiny House und ein Teich zum Staunen — Ferien bei Familie Mathis, mitten in Dornbirn.",
    emphasis: "ein Teich zum Staunen",
  },

  pillars: [
    {
      title: "Andocken & versorgt sein",
      text: "Drei Plätze — Anton, Berta und Cäsar — mit eigener Versorgungssäule für Strom, Wasser und Entsorgung.",
      image: { src: `${IMG}/amenity-5518034f19.webp`, alt: "Wohnmobilstellplätze Anton, Berta und Cäsar mit dem roten Tiny House LORE am Teich und Blick zum Karren, Sommer" },
    },
    {
      title: "Kuschel-Atmosphäre",
      text: "Bei Regen sorgt der Kaminofen im Tiny House LORE für wohlige Wärme und gemütliche Abende.",
      image: { src: `${IMG}/amenity-0ebb0b550d.webp`, alt: "Wohnraum mit Kaminofen und roter Couch im Tiny House LORE" },
    },
    {
      title: "Mitten in Dornbirn",
      text: "Der Hausberg Karren mit Seilbahn ist von überall sichtbar, Stadt und Bus nur Minuten entfernt.",
      image: { src: `${IMG}/amenity-47d95a4cb9.webp`, alt: "Sonnige Winterlandschaft: Wohnmobile auf den Stellplätzen und das rote Tiny House LORE mit dem Karren im Hintergrund" },
    },
  ],

  usps: [
    "3 Stellplätze bis 9 m",
    "Versorgungssäule am Platz",
    "CAMIGO Online-Buchung",
    "Tiny House für 2–3",
    "Blick zum Karren",
  ],

  trust: {
    heading: "Klein, persönlich, gut versorgt",
    headingEmphasis: "persönlich",
    intro:
      "Ein privat geführter Platz mit nur drei Stellplätzen und dem Tiny House LORE: kurze Wege, eine eigene Versorgungssäule pro Platz und die Online-Buchung über „CAMIGO“ — am Fuß des Dornbirner Hausbergs Karren.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/amenity-0b070f3aa0.webp`, alt: "Das rote Tiny House LORE am Seerosen-Teich in Dornbirn" },
  },

  camping: {
    heading: "Das Tiny House LORE",
    intro:
      "Ein kleiner, feiner Rückzugsort für zwei bis drei Personen — Nichtraucher, Haustiere nur auf Anfrage, mit Terrasse direkt am Teich.",
    features: [
      {
        title: "Wohnen mit Ausblick",
        text: "Heller Wohn- und Essbereich mit bodentiefen Fenstern und Blick auf die Terrasse am Teich.",
        image: { src: `${IMG}/amenity-79aa74a2e6.webp`, alt: "Heller Essbereich mit Fenstern zur Terrasse im Tiny House LORE" },
      },
      {
        title: "Perfekt ausgestattete Küche",
        text: "Voll eingerichtete Küche mit allem für den Urlaub — dazu Wirtschaftsraum mit Waschmaschine.",
        image: { src: `${IMG}/amenity-af6a393784.webp`, alt: "Voll ausgestattete Küche im Tiny House LORE" },
      },
      {
        title: "Schlafen für zwei bis drei",
        text: "Eigenes Schlafzimmer mit gemütlichem Bett und Stauraum für einen erholsamen Schlaf.",
        image: { src: `${IMG}/amenity-dd729e0427.webp`, alt: "Schlafzimmer im Tiny House LORE" },
      },
    ],
  },

  anreise: {
    heading: "So rollst du bei uns an",
    modes: [
      {
        title: "Mit dem Wohnmobil",
        text: "Über die A14 nach Dornbirn, dann im Schritttempo in die Wohngegend Obere Härte — bitte der Beschilderung folgen.",
      },
      {
        title: "Mit Bahn & Bus",
        text: "S-Bahn-Haltestelle Dornbirn Hatlerdorf rund zehn Gehminuten; Stadtbus Nr. 211 in fünf Minuten zum Messepark und zum Bahnhof.",
      },
      {
        title: "Vor Ort",
        text: "Check-in und Check-out um 12 Uhr; Anmeldung über „CAMIGO“ oder manuell im Office beim Doppel-Carport.",
      },
    ],
  },

  galerie: {
    heading: "Rund um Häuschen und Teich",
    headingEmphasis: "Teich",
    intro: "Ein paar ruhige Eindrücke vom Tiny House LORE und dem Garten am Wasser.",
    tag: "Dornbirn · Vorarlberg",
    images: [
      { src: `${IMG}/amenity-40d70f0f72.webp`, alt: "Terrasse am Teich mit Sonnensegel und Cortenstahlskulptur beim Tiny House LORE" },
      { src: `${IMG}/amenity-63c8bbd58c.webp`, alt: "Wohnraum mit Kaminofen und Esstisch im Tiny House LORE" },
    ],
  },

  booking: {
    heading: "Stellplatz oder Tiny House — du hast die Wahl",
    headingEmphasis: "Tiny House",
    intro:
      "Wähle Stellplatz oder das Häuschen LORE und deinen Zeitraum — Familie Mathis bestätigt deine Anfrage persönlich.",
    pricesArePlaceholder: false,
    priceNote:
      "Stellplatz ab € 22 pro Nacht, Tiny House LORE ab € 90 (2 Personen) — zzgl. Gästetaxe € 3 pro Person/Nacht, Tiny House einmalige Reinigung € 70.",
    highlight: {
      title: "Buchung über „CAMIGO“",
      text: "Reserviere deinen Stellplatz online von zu Hause oder per QR-Code direkt vor Ort.",
    },
    categories: [
      { id: "stellplatz", label: "Wohnmobil-Stellplatz", perNight: 22, perExtraGuest: 3 },
      { id: "tinyhouse", label: "Tiny House LORE", perNight: 90, perExtraGuest: 3 },
    ],
  },

  kontakt: {
    tel: "+43 660 555 9505",
    telHref: "tel:+436605559505",
    mail: "annemarie.mathis@inode.at",
    adresse: "Obere Härte 27 · 6850 Dornbirn · Vorarlberg",
    coords: { lat: 47.405675, lng: 9.724971 },
  },

  languages: ["DE"],

  nav: [
    { label: "Tiny House", href: "#camping" },
    { label: "Galerie", href: "#galerie" },
    { label: "Preise", href: "#booking", children: [
      { label: "Stellplatz", href: "#booking" },
      { label: "Tiny House", href: "#booking" },
    ]},
    { label: "Anreise", href: "#anreise" },
  ],
};

export default wohnmobilstellplatzDornbirn;
