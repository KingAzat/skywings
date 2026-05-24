import { PROMO_IMAGE } from "../data";
import { ArrowRight, Ticket, Flame } from "lucide-react";

interface BannerPromoProps {
  onScrollToBooking: () => void;
}

export default function BannerPromo({ onScrollToBooking }: BannerPromoProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-12 md:py-16">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 rounded-[40px] border border-slate-100 bg-white p-6 md:p-10 shadow-xl shadow-slate-100/30">
        
        {/* Left Side: Kid picture with discount badge override */}
        <div className="relative md:col-span-4 h-64 md:h-80 w-full rounded-3xl overflow-hidden shadow-md">
          <img
            src={PROMO_IMAGE}
            alt="Promotion Enfant Plage"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          {/* Discount Floating label */}
          <div className="absolute left-6 bottom-6 rounded-2xl bg-white/95 backdrop-blur-md px-5 py-3 shadow-lg flex flex-col items-start select-none">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none">Offre d'été</span>
            <span className="text-xl font-black text-rose-600 leading-tight">20% DE REMISE</span>
            <span className="text-[8px] font-bold text-slate-500 mt-0.5">Code : SKYWINGS20</span>
          </div>
        </div>

        {/* Right Side: Big Typography Copy section mimicking mockup */}
        <div className="text-left md:col-span-8 flex flex-col justify-center pl-0 md:pl-6">
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xxs font-bold text-rose-600">
            <Flame className="h-4 w-4 fill-rose-600 animate-pulse text-rose-500" />
            <span>Offres Spéciales Évasion Civile</span>
          </div>

          <h2 className="font-sans text-3xl font-black tracking-tight text-slate-900 md:text-5xl uppercase leading-none mb-4">
            Libérez votre soif <br className="hidden lg:block"/> d'aventure avec skywings
          </h2>

          <p className="max-w-xl text-xs sm:text-sm text-slate-500 leading-relaxed mb-6 font-medium">
            Le moment est venu de s'évader. Profitez d'une réduction instantanée de 20% sur tous nos vols directs vers Santorin, le Japon ou la Polynésie. Saisissez simplement le code coupon <strong className="font-extrabold text-blue-600 font-mono">SKYWINGS20</strong> lors du règlement de votre billet.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            <button
              onClick={onScrollToBooking}
              className="rounded-full bg-blue-600 hover:bg-blue-700 font-sans text-sm font-black tracking-tight text-white px-8 py-4 shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 cursor-pointer duration-200 shrink-0"
            >
              Réservez ma Place Directement <ArrowRight className="h-4 w-4" />
            </button>
            
            <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-100 text-xxs font-semibold text-slate-600 justify-center">
              <Ticket className="h-4 w-4 text-slate-400 shrink-0" />
              <span>Valable jusqu'au 31 Septembre 2026</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
