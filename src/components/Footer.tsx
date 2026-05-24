import { Plane, Mail, ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-6 text-center md:text-left">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-50">
          
          {/* Logo and citation */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-650 font-bold text-white bg-blue-600 shadow-sm shadow-blue-200">
                <Plane className="h-4 w-4 -rotate-45" />
              </div>
              <span className="font-sans text-lg font-bold tracking-tight text-slate-900">
                sky<span className="text-blue-650 text-blue-600">wings</span>
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium">L'élégance du vol, simplifiée à la perfection.</p>
          </div>

          {/* Links structure */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-slate-500">
            <span className="hover:text-blue-600 cursor-pointer transition-colors">Politique de Confidentialité</span>
            <span className="hover:text-blue-600 cursor-pointer transition-colors">Conditions Générales de Vol</span>
            <span className="hover:text-blue-600 cursor-pointer transition-colors">Support Clientèle</span>
            <span className="hover:text-blue-600 cursor-pointer transition-colors">Assistance IA</span>
          </div>

          {/* Secure lock visual */}
          <div className="flex items-center gap-1.5 text-xxs text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100 font-semibold font-sans">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span>Serveur Certifié SSL</span>
          </div>

        </div>

        {/* License output */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] font-semibold text-slate-400 gap-4">
          <p>© {currentYear} Skywings Airways. Tous droits réservés.</p>
          <p className="flex items-center gap-1">
            Imaginé avec <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500 hover:scale-125 transition-transform duration-200" /> pour l'excellence de l'aviation.
          </p>
        </div>
      </div>
    </footer>
  );
}
