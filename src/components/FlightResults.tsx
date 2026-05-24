import { Flight } from "../types";
import { Clock, Navigation, CheckCircle2 } from "lucide-react";

interface FlightResultsProps {
  flights: Flight[];
  selectedFlightId: string | null;
  onSelectFlight: (flight: Flight) => void;
  cabinClass: "economy" | "business" | "first";
}

export default function FlightResults({ flights, selectedFlightId, onSelectFlight, cabinClass }: FlightResultsProps) {
  // Multiply price depending on cabin class
  const getMultiplier = () => {
    if (cabinClass === "first") return 3.5;
    if (cabinClass === "business") return 2.0;
    return 1.0;
  };

  const getAirlineLogoColor = (logo: string) => {
    switch(logo) {
      case "SW": return "bg-gradient-to-tr from-blue-600 to-indigo-600 text-white";
      case "AF": return "bg-gradient-to-tr from-blue-900 to-red-600 text-white";
      case "LH": return "bg-gradient-to-tr from-amber-500 to-slate-900 text-white";
      case "A3": return "bg-gradient-to-tr from-sky-400 to-blue-800 text-white";
      default: return "bg-gradient-to-tr from-slate-400 to-slate-600 text-white";
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl/ py-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-900 md:text-lg">
          Vols disponibles ({flights.length})
        </h3>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          Tarifs en <span className="capitalize text-blue-600">{cabinClass}</span>
        </span>
      </div>

      <div className="space-y-4">
        {flights.map((flight) => {
          const classPrice = Math.round(flight.price * getMultiplier());
          const isSelected = selectedFlightId === flight.id;

          return (
            <div
              key={flight.id}
              onClick={() => onSelectFlight(flight)}
              className={`relative flex flex-col justify-between gap-6 rounded-3xl border p-6 transition-all cursor-pointer ${
                isSelected
                  ? "border-blue-500 bg-blue-50/10 shadow-lg shadow-blue-50/50"
                  : "border-slate-100 bg-white hover:border-slate-200 hover:shadow-md"
              }`}
            >
              {/* Card Main Grid */}
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                
                {/* Airline Name and icon logo */}
                <div className="flex items-center gap-4 md:col-span-3">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-bold tracking-tight shadow ${getAirlineLogoColor(flight.logo)}`}>
                    {flight.logo}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 leading-tight">{flight.airline}</h4>
                    <span className="text-xxs font-medium text-slate-400">Vol {flight.id}</span>
                  </div>
                </div>

                {/* Departure Time & City */}
                <div className="flex flex-col text-left md:col-span-2 md:text-right">
                  <span className="text-lg font-bold text-slate-800">{flight.departureTime}</span>
                  <span className="text-xs font-semibold text-slate-500">{flight.from}</span>
                  <span className="text-xxs text-slate-400 truncate max-w-[100px]">{flight.fromCity}</span>
                </div>

                {/* Travel flight line indicator */}
                <div className="flex flex-col items-center justify-center px-4 md:col-span-2">
                  <span className="flex items-center gap-1 text-xxs font-medium text-slate-400">
                    <Clock className="h-3 w-3 text-slate-300" />
                    {flight.duration}
                  </span>
                  <div className="relative my-1.5 flex w-full items-center justify-center">
                    <div className="h-[2px] w-full bg-slate-200" />
                    <div className="absolute h-2 w-2 rounded-full border-2 border-white bg-blue-500 shadow-sm" />
                    {flight.stops > 0 && (
                      <div className="absolute -top-1 px-1 text-[8px] font-bold text-amber-600 bg-amber-50 rounded select-none border border-amber-100">
                        {flight.stops} arrêt{flight.stops > 1 ? "s" : ""}
                      </div>
                    )}
                  </div>
                  <span className="text-xxs font-semibold text-slate-400">
                    {flight.stops === 0 ? "Direct" : "Vol de correspondance"}
                  </span>
                </div>

                {/* Arrival Time & City */}
                <div className="flex flex-col text-left md:col-span-2">
                  <span className="text-lg font-bold text-slate-800">{flight.arrivalTime}</span>
                  <span className="text-xs font-semibold text-slate-500">{flight.to}</span>
                  <span className="text-xxs text-slate-400 truncate max-w-[100px]">{flight.toCity}</span>
                </div>

                {/* Flight Price & Selection */}
                <div className="flex items-center justify-between border-t border-slate-50 pt-4 md:col-span-3 md:border-t-0 md:pt-0 md:justify-end gap-5">
                  <div className="flex flex-col text-left md:text-right">
                    <span className="text-xxs font-semibold uppercase tracking-wider text-slate-400">À partir de</span>
                    <span className="text-xl font-extrabold text-slate-900 md:text-2xl">
                      {classPrice} €
                    </span>
                  </div>
                  
                  <div className="flex shrink-0">
                    {isSelected ? (
                      <div className="flex h-11 items-center gap-1.5 rounded-full bg-blue-600 px-5 text-xs font-bold text-white shadow shadow-blue-200">
                        <CheckCircle2 className="h-4 w-4" /> Selected
                      </div>
                    ) : (
                      <button
                        onClick={() => onSelectFlight(flight)}
                        className="rounded-full border border-slate-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white bg-white px-5 py-2.5 text-xs font-bold text-slate-700 transition-all cursor-pointer"
                      >
                        Choisir
                      </button>
                    )}
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
