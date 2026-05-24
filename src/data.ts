import { Destination, Flight } from "./types";

// Dynamic generated images paths
export const GREECE_IMAGE = "/src/assets/images/destination_greece_1779610718474.png";
export const TROPICAL_IMAGE = "/src/assets/images/destination_tropical_1779610736903.png";
export const PROMO_IMAGE = "/src/assets/images/travel_kid_1779610754572.png";

export const PARTNERS = [
  { name: "Airbnb", logo: "airbnb" },
  { name: "Booking.com", logo: "booking" },
  { name: "Trivago", logo: "trivago" },
  { name: "Expedia", logo: "expedia" }
];

export const DESTINATIONS: Destination[] = [
  {
    id: "greece-santorini",
    title: "Oia Magique",
    location: "Santorin, Grèce",
    price: 349,
    rating: 4.9,
    image: GREECE_IMAGE,
    duration: "5 Jours",
    description: "Admirez le plus beau coucher de soleil au monde parmi les dômes bleus et les splendides maisons blanches à flanc de falaise.",
    tags: ["Romantique", "Plage", "Histoire"]
  },
  {
    id: "bora-bora",
    title: "Lagon Émeraude",
    location: "Bora Bora, Polynésie",
    price: 699,
    rating: 5.0,
    image: TROPICAL_IMAGE,
    duration: "7 Jours",
    description: "Une oasis intemporelle de bungalows sur pilotis flottant au-dessus d'eaux turquoises cristallines peuplées de récifs coralliens.",
    tags: ["Luxe", "Lagon", "Plongée"]
  },
  {
    id: "japan-kyoto",
    title: "Kyoto Ancestral",
    location: "Kyoto, Japon",
    price: 520,
    rating: 4.8,
    image: "https://picsum.photos/seed/kyototune/800/600",
    duration: "6 Jours",
    description: "Voyagez dans le temps à travers les sanctuaires shintoïstes d'or et de vermillon, les forêts de bambous géants et les salons de thé traditionnels.",
    tags: ["Culture", "Zen", "Gastronomie"]
  },
  {
    id: "italy-amalfi",
    title: "Côte Amalfitaine",
    location: "Positano, Italie",
    price: 299,
    rating: 4.7,
    image: "https://picsum.photos/seed/amalficoast/800/600",
    duration: "4 Jours",
    description: "Une route spectaculaire suspendue entre ciel et mer bleue azur, bordée de falaises vertigineuses et de vergers de citrons odorants.",
    tags: ["Gastronomie", "Côte", "Vues"]
  }
];

export const AIRLINE_PARTNERS = [
  { name: "Skywings Airways", code: "SW", color: "from-blue-600 to-indigo-600" },
  { name: "Air France", code: "AF", color: "from-red-600 to-blue-900" },
  { name: "Aegean Airlines", code: "A3", color: "from-slate-700 to-blue-800" },
  { name: "Lufthansa", code: "LH", color: "from-amber-500 to-slate-900" },
  { name: "Japan Airlines", code: "JL", color: "from-red-600 to-rose-700" }
];

export function generateMockFlights(from: string, to: string, dateStr: string): Flight[] {
  // Return realistic flights based on the locations
  const fromCode = from.trim().substring(0, 3).toUpperCase() || "PAR";
  const toCode = to.trim().substring(0, 3).toUpperCase() || "ATH";
  const fromCity = from || "Paris";
  const toCity = to || "Athènes";

  const flights: Flight[] = [
    {
      id: "FL-SW-101",
      airline: "Skywings Airways",
      logo: "SW",
      from: fromCode,
      fromCity,
      to: toCode,
      toCity,
      departureTime: "08:15",
      arrivalTime: "11:45",
      duration: "3h 30m",
      stops: 0,
      price: 189
    },
    {
      id: "FL-AF-204",
      airline: "Air France",
      logo: "AF",
      from: fromCode,
      fromCity,
      to: toCode,
      toCity,
      departureTime: "11:00",
      arrivalTime: "15:15",
      duration: "4h 15m",
      stops: 0,
      price: 245
    },
    {
      id: "FL-LH-089",
      airline: "Lufthansa",
      logo: "LH",
      from: fromCode,
      fromCity,
      to: toCode,
      toCity,
      departureTime: "14:20",
      arrivalTime: "19:05",
      duration: "4h 45m",
      stops: 1, // Stop in Frankfurt
      price: 159
    },
    {
      id: "FL-SW-302",
      airline: "Skywings Airways",
      logo: "SW",
      from: fromCode,
      fromCity,
      to: toCode,
      toCity,
      departureTime: "18:40",
      arrivalTime: "22:10",
      duration: "3h 30m",
      stops: 0,
      price: 149 // Cheaper evening flight
    }
  ];

  return flights;
}
