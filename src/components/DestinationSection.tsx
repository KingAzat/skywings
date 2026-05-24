import { Star, MapPin, Clock, ArrowRight } from "lucide-react";
import { DESTINATIONS } from "../data";
import { Destination } from "../types";

interface DestinationSectionProps {
  onSelectDestination: (dest: Destination) => void;
}

export default function DestinationSection({ onSelectDestination }: DestinationSectionProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-12 md:py-20 bg-slate-50/30 rounded-[40px] border border-slate-100">
      
      {/* Title block */}
      <div className="mb-12 text-center">
        <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">S'évader du Quotidien</span>
        <h2 className="mt-1 font-sans text-2xl font-black tracking-tight text-slate-800 md:text-4xl">
          Exploration des destinations populaires
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-500">
          Laissez-vous tenter par notre sélection exclusive de recoins paradisiaques aux quatre coins du globe, validés et certifiés par nos voyageurs.
        </p>
      </div>

      {/* Grid of cards */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {DESTINATIONS.map((dest) => {
          return (
            <div
              key={dest.id}
              className="group flex flex-col overflow-hidden rounded-[32px] border border-slate-100 bg-white shadow-sm hover:shadow-xl transition-all hover:-translate-y-1.5 duration-300"
            >
              {/* Photo wrapping */}
              <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                <img
                  src={dest.image}
                  alt={dest.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Duration Badge */}
                <div className="absolute right-4 top-4 rounded-full bg-white/95 backdrop-blur-sm px-3.5 py-1.5 text-xxs font-extrabold text-slate-800 shadow-sm leading-none flex items-center gap-1">
                  <Clock className="h-3 w-3 text-blue-600" />
                  {dest.duration}
                </div>

                {/* Tags bottom left over image */}
                <div className="absolute bottom-4 left-4 flex gap-1.5 flex-wrap">
                  {dest.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="rounded-md bg-slate-900/40 backdrop-blur-sm px-2 py-0.5 text-[9px] font-bold text-white uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Text Area */}
              <div className="flex flex-1 flex-col p-5">
                
                {/* Rating - Header */}
                <div className="mb-1 flex items-center justify-between">
                  <div className="flex items-center gap-1 font-sans text-xxs font-semibold text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-blue-600" />
                    {dest.location}
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded-lg">
                    <Star className="h-3 w-3 fill-amber-500" />
                    <span>{dest.rating.toFixed(1)}</span>
                  </div>
                </div>

                <h3 className="font-sans text-base font-extrabold text-slate-800 tracking-tight group-hover:text-blue-650 transition-colors">
                  {dest.title}
                </h3>
                
                <p className="mt-1 text-xxs text-slate-400 line-clamp-2 leading-relaxed">
                  {dest.description}
                </p>

                {/* Divider */}
                <div className="my-4 h-[1px] w-full bg-slate-100" />

                {/* Footer action */}
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex flex-col text-left">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none">Vol inclus dès</span>
                    <span className="text-lg font-black text-slate-800">{dest.price} €</span>
                  </div>

                  <button
                    onClick={() => onSelectDestination(dest)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 hover:bg-blue-600 text-slate-700 hover:text-white transition-all select-none cursor-pointer duration-300"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
