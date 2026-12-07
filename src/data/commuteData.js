export const INITIAL_ROUTES = [
  {
    id: 1,
    name: "Quezon Ave Terminal",
    via: "Litex - Manggahan Traditional Jeepney",
    category: "Jeep",
    waitTime: "2m wait",
    baseFare: 14,
    status: "Normal",
    icon: "🚌"
  },
  {
    id: 2,
    name: "Philcoa - SM North Modern Jeep",
    via: "Commonwealth Ave Air-Con E-Jeep",
    category: "Jeep",
    waitTime: "3m wait",
    baseFare: 17,
    status: "Normal",
    icon: "🚐"
  },
  {
    id: 3,
    name: "MRT-3 Quezon Ave to Magallanes",
    via: "EDSA Rail Line (Base ₱24)",
    category: "Train",
    waitTime: "4m wait",
    baseFare: 24,
    status: "Normal",
    icon: "🚆"
  },
  {
    id: 4,
    name: "EDSA Carousel / City Bus (Air-Con)",
    via: "Quezon Ave - Ayala Busway",
    category: "Bus",
    waitTime: "3m wait",
    baseFare: 18,
    status: "Normal",
    icon: "🚍"
  },
  {
    id: 5,
    name: "Litex - Manggahan Crossing",
    via: "Commonwealth Market / Litex Road",
    category: "Alerts",
    waitTime: "Delayed",
    baseFare: 14,
    status: "Baha (Ankle High)",
    icon: "⚠️"
  },
  {
    id: 6,
    name: "LRT-2 Cubao to Recto",
    via: "Aurora Blvd Stored Value (Base ₱23)",
    category: "Train",
    waitTime: "5m wait",
    baseFare: 23,
    status: "Normal",
    icon: "🚆"
  },
  {
    id: 7,
    name: "LRT-1 EDSA to Roosevelt (FPJ)",
    via: "Taft Ave Stored Value (Base ₱34)",
    category: "Train",
    waitTime: "4m wait",
    baseFare: 34,
    status: "Normal",
    icon: "🚆"
  }
];

export const FARE_MATRIX = [
  {
    id: 1,
    mode: "Traditional Jeepney",
    baseKm: 4,
    baseLabel: "First 4 km",
    regular: 14,
    succeeding: 2.0
  },
  {
    id: 2,
    mode: "Modern Jeepney (E-Jeep)",
    baseKm: 4,
    baseLabel: "First 4 km",
    regular: 17,
    succeeding: 2.4
  },
  {
    id: 3,
    mode: "City Bus (Ordinary)",
    baseKm: 5,
    baseLabel: "First 5 km",
    regular: 15,
    succeeding: 2.49
  },
  {
    id: 4,
    mode: "City Bus (Air-Conditioned)",
    baseKm: 5,
    baseLabel: "First 5 km",
    regular: 18,
    succeeding: 2.98
  }
];

export const RAIL_LINES = {
  "MRT-3": {
    label: "MRT-3 (North Ave. - Taft Ave.)",
    stations: [
      "North Ave.",
      "Quezon Ave.",
      "GMA Kamuning",
      "Araneta-Cubao",
      "Santolan-Annapolis",
      "Ortigas",
      "Shaw Blvd.",
      "Boni",
      "Guadalupe",
      "Buendia",
      "Ayala",
      "Magallanes",
      "Taft Ave."
    ],
    fares: [
      [13, 13, 13, 16, 16, 20, 20, 20, 24, 24, 24, 28, 28],
      [13, 13, 13, 13, 16, 20, 20, 20, 20, 24, 24, 24, 28],
      [13, 13, 13, 13, 13, 16, 16, 20, 20, 20, 24, 24, 24],
      [16, 13, 13, 13, 13, 13, 16, 16, 20, 20, 20, 24, 24],
      [16, 16, 13, 13, 13, 13, 13, 16, 16, 20, 20, 20, 24],
      [20, 16, 16, 13, 13, 13, 13, 13, 16, 16, 20, 20, 20],
      [20, 20, 16, 16, 13, 13, 13, 13, 13, 16, 16, 20, 20],
      [20, 20, 20, 16, 16, 13, 13, 13, 13, 13, 16, 16, 20],
      [24, 20, 20, 20, 16, 16, 13, 13, 13, 13, 13, 16, 16],
      [24, 24, 20, 20, 20, 16, 16, 13, 13, 13, 13, 13, 16],
      [24, 24, 24, 20, 20, 20, 16, 16, 13, 13, 13, 13, 13],
      [28, 24, 24, 24, 20, 20, 20, 16, 16, 13, 13, 13, 13],
      [28, 28, 24, 24, 24, 20, 20, 20, 16, 16, 13, 13, 13]
    ]
  },
  "LRT-1": {
    label: "LRT-1 Stored Value (Baclaran - Roosevelt)",
    stations: [
      "Baclaran",
      "EDSA",
      "Libertad",
      "Gil Puyat",
      "Vito Cruz",
      "Quirino",
      "Pedro Gil",
      "UN Avenue",
      "Central",
      "Carriedo",
      "D. Jose",
      "Bambang",
      "Tayuman",
      "Blumentritt",
      "Abad Santos",
      "R. Papa",
      "5th Avenue",
      "Monumento",
      "Balintawak",
      "Roosevelt"
    ],
    fares: [
      [13, 14, 15, 16, 17, 18, 19, 20, 22, 23, 23, 24, 25, 26, 27, 28, 29, 30, 33, 35],
      [14, 13, 15, 15, 17, 18, 19, 20, 21, 22, 23, 24, 24, 25, 27, 28, 29, 29, 32, 34],
      [15, 15, 13, 14, 15, 16, 17, 18, 20, 21, 22, 22, 23, 24, 25, 27, 28, 28, 31, 33],
      [16, 15, 14, 13, 15, 16, 17, 17, 19, 20, 21, 21, 22, 23, 24, 25, 26, 27, 30, 32],
      [17, 17, 15, 15, 13, 14, 15, 16, 18, 19, 19, 20, 21, 22, 23, 24, 25, 26, 29, 31],
      [18, 18, 16, 16, 14, 13, 14, 15, 17, 17, 18, 19, 20, 21, 22, 23, 24, 25, 28, 30],
      [19, 19, 17, 17, 15, 14, 13, 14, 16, 16, 17, 18, 19, 20, 21, 22, 23, 24, 27, 29],
      [20, 20, 18, 17, 16, 15, 14, 13, 15, 15, 16, 17, 18, 19, 20, 21, 22, 23, 26, 28],
      [22, 21, 20, 19, 18, 17, 16, 15, 13, 14, 14, 16, 17, 18, 19, 20, 21, 22, 24, 27],
      [23, 22, 21, 20, 19, 17, 16, 15, 14, 13, 14, 15, 16, 17, 18, 19, 20, 21, 24, 26],
      [23, 23, 22, 21, 19, 18, 17, 16, 14, 14, 13, 14, 15, 16, 17, 18, 19, 20, 23, 25],
      [24, 24, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 14, 15, 16, 17, 18, 19, 22, 24],
      [25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 14, 15, 16, 17, 18, 21, 23],
      [26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 14, 15, 16, 18, 20, 23],
      [27, 27, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 14, 15, 17, 19, 22],
      [28, 28, 27, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 14, 16, 18, 21],
      [29, 29, 28, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 15, 17, 20],
      [30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 18, 17, 16, 15, 13, 16, 18],
      [33, 32, 31, 30, 29, 28, 27, 26, 24, 24, 23, 22, 21, 20, 19, 18, 17, 16, 13, 16],
      [35, 34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 23, 22, 21, 20, 18, 16, 13]
    ]
  },
  "LRT-2": {
    label: "LRTA-2 Stored Value Beep (Recto - Antipolo)",
    stations: [
      "Recto",
      "Legarda",
      "Pureza",
      "V. Mapa",
      "J. Ruiz",
      "Gilmore",
      "Betty Go",
      "Cubao",
      "Anonas",
      "Katipunan",
      "Santolan",
      "Marikina",
      "Antipolo"
    ],
    fares: [
      [13, 15, 16, 18, 19, 21, 22, 23, 25, 26, 28, 31, 33],
      [15, 13, 15, 17, 18, 19, 21, 22, 24, 25, 27, 29, 32],
      [16, 15, 13, 15, 16, 18, 19, 20, 22, 23, 26, 28, 30],
      [18, 17, 15, 13, 15, 16, 17, 19, 20, 22, 24, 26, 29],
      [19, 18, 16, 15, 13, 14, 16, 17, 19, 20, 22, 24, 27],
      [21, 19, 18, 16, 14, 13, 15, 16, 18, 19, 21, 23, 26],
      [22, 21, 19, 17, 16, 15, 13, 15, 16, 18, 20, 22, 25],
      [23, 22, 20, 19, 17, 16, 15, 13, 15, 16, 19, 21, 23],
      [25, 24, 22, 20, 19, 18, 16, 15, 13, 14, 17, 19, 22],
      [26, 25, 23, 22, 20, 19, 18, 16, 14, 13, 16, 18, 21],
      [28, 27, 26, 24, 22, 21, 20, 19, 17, 16, 13, 15, 18],
      [31, 29, 28, 26, 24, 23, 22, 21, 19, 18, 15, 13, 16],
      [33, 32, 30, 29, 27, 26, 25, 23, 22, 21, 18, 16, 13]
    ]
  }
};
