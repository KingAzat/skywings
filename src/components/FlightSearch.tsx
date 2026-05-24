import { useState, FormEvent } from "react";
import { Search, MapPin, Calendar, Users, Award, ArrowLeftRight } from "lucide-react";
import { BookingState } from "../types";
import { DESTINATIONS } from "../data";

interface FlightSearchProps {
  onSearch: (searchData: Partial<BookingState>) => void;
  initialFromCity?: string;
  initialToCity?: string;
}

export default function FlightSearch({ onSearch, initialFromCity = "Paris (PAR)", initialToCity = "Athènes (ATH)" }: FlightSearchProps) {
  const [flightType, setFlightType] = useState<"oneWay" | "roundTrip">("oneWay");
  const [fromCity, setFromCity] = useState(initialFromCity);
  const [toCity, setToCity] = useState(initialToCity);
  
  // Set default dates as tomorrow & in 1 week
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 8);

  const formatDate = (d: Date) => d.toISOString().split("T")[0];

  const [departureDate, setDepartureDate] = useState(formatDate(tomorrow));
  const [returnDate, setReturnDate] = useState(formatDate(nextWeek));
  const [passengerCount, setPassengerCount] = useState(1);
  const [cabinClass, setCabinClass] = useState<"economy" | "business" | "first">("economy");

  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);

  const cityList = [
    "Paris (PAR)",
    "Athènes (ATH)",
    "Rome (ROM)",
    "Bora Bora (BOB)",
    "Kyoto (KYO)",
    "Marseille (MRS)",
    "New York (NYC)",
    "Santorin (JTR)"
  ];

  const handleSwap = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch({
      flightType,
      fromCity,
      toCity,
      departureDate,
      returnDate: flightType === "roundTrip" ? returnDate : undefined,
      passengerCount,
      cabinClass
    });
  };

  return (
    <form 
      onSubmit={handleSearchSubmit}
      className="relative z-10 mx-auto -mt-16 w-full max-w-5xl rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-100/50 md:p-8"
    >
      {/* Flight Type Tabs */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex gap-2 rounded-full bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setFlightType("oneWay")}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition-all select-none cursor-pointer ${
              flightType === "oneWay"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Aller Simple
          </button>
          <button
            type="button"
            onClick={() => setFlightType("roundTrip")}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition-all select-none cursor-pointer ${
              flightType === "roundTrip"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Aller-Retour
          </button>
        </div>

        {/* Travel Class and Travelers Selector */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Users className="h-4 w-4 text-slate-400" />
            <select
              value={passengerCount}
              onChange={(e) => setPassengerCount(Number(e.target.value))}
              className="border-0 bg-transparent py-1 font-semibold text-slate-700 focus:ring-0 cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={num}>
                  {num} Voyageur{num > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>

          <div className="h-4 w-[1px] bg-slate-200" />

          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Award className="h-4 w-4 text-slate-400" />
            <select
              value={cabinClass}
              onChange={(e) => setCabinClass(e.target.value as any)}
              className="border-0 bg-transparent py-1 font-semibold text-slate-700 focus:ring-0 cursor-pointer capitalize"
            >
              <option value="economy">Classe Éco</option>
              <option value="business">Affaires</option>
              <option value="first">Première Classe</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Search Inputs Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* From City input */}
        <div className="relative lg:col-span-3">
          <label className="mb-1 block text-xxs font-semibold uppercase tracking-wider text-slate-400">Départ de</label>
          <div className="flex items-center rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3.5 focus-within:border-blue-500 focus-within:bg-white transition-all">
            <MapPin className="mr-3 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={fromCity}
              onFocus={() => setShowFromSuggestions(true)}
              onBlur={() => setTimeout(() => setShowFromSuggestions(false), 200)}
              onChange={(e) => setFromCity(e.target.value)}
              placeholder="Saisissez une ville..."
              className="w-full bg-transparent text-sm font-semibold text-slate-800 placeholder-slate-400 outline-none"
            />
          </div>

          {/* Autocomplete dropdown */}
          {showFromSuggestions && (
            <div className="absolute left-0 right-0 top-full z-20 mt-2 max-h-48 overflow-y-auto rounded-2xl border border-slate-100 bg-white p-2 shadow-xl">
              {cityList
                .filter((city) => city.toLowerCase().includes(fromCity.toLowerCase()))
                .map((city) => (
                  <button
                    key={city}
                    type="button"
                    onMouseDown={() => setFromCity(city)}
                    className="w-full rounded-xl px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    {city}
                  </button>
                ))}
            </div>
          )}
        </div>

        {/* Swap button */}
        <div className="flex items-center justify-center lg:col-span-1">
          <button
            type="button"
            onClick={handleSwap}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-500 shadow-sm hover:bg-slate-50 hover:text-slate-800 transition-all select-none cursor-pointer"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>
        </div>

        {/* To City input */}
        <div className="relative lg:col-span-3">
          <label className="mb-1 block text-xxs font-semibold uppercase tracking-wider text-slate-400">Destination</label>
          <div className="flex items-center rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3.5 focus-within:border-blue-500 focus-within:bg-white transition-all">
            <MapPin className="mr-3 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={toCity}
              onFocus={() => setShowToSuggestions(true)}
              onBlur={() => setTimeout(() => setShowToSuggestions(false), 200)}
              onChange={(e) => setToCity(e.target.value)}
              placeholder="Saisissez votre destination..."
              className="w-full bg-transparent text-sm font-semibold text-slate-800 placeholder-slate-400 outline-none"
            />
          </div>

          {/* Autocomplete dropdown */}
          {showToSuggestions && (
            <div className="absolute left-0 right-0 top-full z-20 mt-2 max-h-48 overflow-y-auto rounded-2xl border border-slate-100 bg-white p-2 shadow-xl">
              {cityList
                .filter((city) => city.toLowerCase().includes(toCity.toLowerCase()))
                .map((city) => (
                  <button
                    key={city}
                    type="button"
                    onMouseDown={() => setToCity(city)}
                    className="w-full rounded-xl px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    {city}
                  </button>
                ))}
            </div>
          )}
        </div>

        {/* Date: Departure */}
        <div className={`lg:col-span-2 ${flightType === "oneWay" ? "lg:col-span-3" : "lg:col-span-2"}`}>
          <label className="mb-1 block text-xxs font-semibold uppercase tracking-wider text-slate-400">Aller</label>
          <div className="flex items-center rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3.5 focus-within:border-blue-500 focus-within:bg-white transition-all">
            <Calendar className="mr-2.5 h-5 w-5 text-slate-400 shrink-0" />
            <input
              type="date"
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
              min={formatDate(today)}
              className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none"
            />
          </div>
        </div>

        {/* Date: Return */}
        {flightType === "roundTrip" && (
          <div className="lg:col-span-2">
            <label className="mb-1 block text-xxs font-semibold uppercase tracking-wider text-slate-400">Retour</label>
            <div className="flex items-center rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3.5 focus-within:border-blue-500 focus-within:bg-white transition-all">
              <Calendar className="mr-2.5 h-5 w-5 text-slate-400 shrink-0" />
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                min={departureDate}
                className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none"
              />
            </div>
          </div>
        )}

        {/* Search Submit button */}
        <div className="flex items-end lg:col-span-1">
          <button
            type="submit"
            className="flex w-full items-center justify-center rounded-2xl bg-blue-600 py-3.5 font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 select-none cursor-pointer h-[52px]"
          >
            <Search className="h-5 w-5" />
          </button>
        </div>
      </div>
    </form>
  );
}
