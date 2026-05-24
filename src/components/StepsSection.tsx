import { MapPin, Plane, CreditCard, ArrowRight } from "lucide-react";

interface StepsSectionProps {
  onScrollToBooking: () => void;
}

export default function StepsSection({ onScrollToBooking }: StepsSectionProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-12 md:py-20 text-center">
      <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">Simplicité et Fluidité</span>
      <h2 className="mt-1 font-sans text-2xl font-black tracking-tight text-slate-800 md:text-4xl">
        Comment planifier votre envol en 3 étapes
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-xs md:text-sm text-slate-500">
        Nous avons redéfini et simplifié le voyage aérien. Suivez notre processus fluide pour vous évader l'esprit tranquille.
      </p>

      {/* Cards Process Grid */}
      <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        
        {/* Step 1 Card */}
        <div className="flex flex-col justify-between rounded-[32px] border border-slate-100 bg-white p-8 hover:shadow-md transition-all text-left">
          <div>
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-50 text-slate-700 shadow-sm border border-slate-100">
              <MapPin className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-sans text-base font-extrabold text-slate-800 tracking-tight mb-2">
              1. Choisissez vos Horizons
            </h3>
            <p className="text-xxs text-slate-500 leading-relaxed">
              Explorez nos guides de destinations ou laissez-vous conseiller par notre assistant intelligent IA pour trouver votre séjour rêvé.
            </p>
          </div>
          <div className="mt-6">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Étape Initiale</span>
          </div>
        </div>

        {/* Step 2 Card (Pris en bleu comme dans le mockup pour faire le point visuel de design) */}
        <div className="flex flex-col justify-between rounded-[32px] bg-blue-600 p-8 shadow-xl shadow-blue-200 text-white text-left relative overflow-hidden group">
          
          {/* Circular picture background or subtle overlay representing water as in image */}
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/30 opacity-60 pointer-events-none group-hover:scale-110 transition-transform duration-500" />
          
          <div className="relative z-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-3xl bg-white/10 backdrop-blur-sm text-white border border-white/20 shadow-inner">
              <Plane className="h-6 w-6 -rotate-45" />
            </div>
            <h3 className="font-sans text-base font-extrabold tracking-tight mb-2">
              2. Réservez vos Billets
            </h3>
            <p className="text-xxs text-blue-100 leading-relaxed">
              Utilisez notre comparateur express de vols directs. Choisissez votre cabine, classe de voyage, passagers, et sélectionnez votre place sur notre plan virtuel.
            </p>
          </div>
          
          <div className="mt-6 flex items-center justify-between relative z-10">
            <button
              onClick={onScrollToBooking}
              className="text-xxs font-extrabold uppercase tracking-wider text-white hover:text-blue-200 transition-colors flex items-center gap-1 cursor-pointer"
            >
              Réservez Maintenant <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <span className="text-[10px] font-black text-blue-200 uppercase/ uppercase tracking-widest">Indispensable</span>
          </div>
        </div>

        {/* Step 3 Card */}
        <div className="flex flex-col justify-between rounded-[32px] border border-slate-100 bg-white p-8 hover:shadow-md transition-all text-left">
          <div>
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-50 text-slate-700 shadow-sm border border-slate-100">
              <CreditCard className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-sans text-base font-extrabold text-slate-800 tracking-tight mb-2">
              3. Réglez & Recevez
            </h3>
            <p className="text-xxs text-slate-500 leading-relaxed">
              Effectuez un paiement entièrement sécurisé. Entrez vos informations de passeport et téléchargez instantanément votre carte d'embarquement officielle.
            </p>
          </div>
          <div className="mt-6">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Envol Immédiat</span>
          </div>
        </div>

      </div>

    </div>
  );
}
