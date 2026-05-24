import { useState, useEffect, FormEvent, MouseEvent } from "react";
import { 
  Sparkles, Plane, Compass, Loader2, ArrowRight, Printer, Calendar, 
  MapPin, CheckCircle2, ChevronRight, HelpCircle, Heart, Trash2, 
  Map, ThermometerSun, AlertCircle, Bookmark 
} from "lucide-react";

interface SavedItinerary {
  id: string;
  destination: string;
  days: string;
  prompt: string;
  itinerary: string;
  budgetTips: string;
  packingList: string[];
  recommendedFlightMonths: string;
  createdDate: string;
}

const INITIAL_PLANNER_MOCKS: SavedItinerary[] = [
  {
    id: "PLAN-101",
    destination: "Kyoto, Japon",
    days: "5",
    prompt: "Temples traditionnels, randonnées zen et cuisine locale",
    itinerary: "### Jour 1 : Arrivée à Kyoto & Gion\nArrivée à la gare de Kyoto. Installation à votre hébergement traditionnel (Ryokan). En fin d'après-midi, balade dans le quartier préservé de **Gion** pour apercevoir des Geishas. Dîner de cuisine Kaiseki traditionnelle.\n\n### Jour 2 : Pavillon d'Or & Forêt de Bambou\n- **Matin** : Visite du temple Kinkaku-ji (Pavillon d'Or) tôt le matin pour contempler les magnifiques reflets sur le lac.\n- **Après-midi** : Direction Arashiyama pour traverser la majestueuse **Forêt de Bambous** de Sagano. Ascension jusqu'au parc aux singes.\n\n### Jour 3 : Fushimi Inari & Randonnée\n- **Matin** : Explorez le sanctuaire Fushimi Inari-taisha et marchez sous ses milliers de torii rouges emblématiques.\n- **Après-midi** : Randonnée facile au mont Inari, puis visite à pied du temple Tofuku-ji renommé pour ses petits ponts suspendus.\n\n### Jour 4 : Marché de Nishiki & Cérémonie du Thé\nFlânez dans les étals colorés du **marché de Nishiki**, parfait pour goûter des spécialités de brochettes yakitori et sashimi. L'après-midi, assistez à une magnifique cérémonie de thé matcha exclusive.\n\n### Jour 5 : Pavillon d'argent & Départ\nBalade tranquille le long du Chemin de la Philosophie. Visite du Ginkaku-ji. Retour à votre vol en soirée.",
    budgetTips: "Achetez une carte d'accès de bus Kyoto 1-Day pour environ 700¥. Évitez les taxis car ils sont extrêmement onéreux.",
    packingList: ["Chaussures de marche confortables", "Adaptateur prises compact Type A", "Gourde filtrante", "Livre de poche culturel"],
    recommendedFlightMonths: "Avril (Cerisiers en fleurs) & Novembre (Feuillages d'automne)",
    createdDate: "2026-05-22"
  }
];

export default function AiPlannerPage() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("5");
  const [prompt, setPrompt] = useState("");
  const [tagInterest, setTagInterest] = useState("culture");

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState("");
  const [savedPlans, setSavedPlans] = useState<SavedItinerary[]>([]);
  const [selectedPlanId, setSelectedPlanId] = useState<string>("PLAN-101");

  const steps = [
    "Analyse du climat de la destination...",
    "Élaboration des points forts culturels...",
    "Rédaction des meilleurs conseils budgétaires...",
    "Finalisation de votre voyage Skywings..."
  ];

  useEffect(() => {
    const cached = localStorage.getItem("skywings_itineraries");
    if (cached) {
      try {
        setSavedPlans(JSON.parse(cached));
      } catch (e) {
        setSavedPlans(INITIAL_PLANNER_MOCKS);
      }
    } else {
      setSavedPlans(INITIAL_PLANNER_MOCKS);
      localStorage.setItem("skywings_itineraries", JSON.stringify(INITIAL_PLANNER_MOCKS));
    }
  }, []);

  const handleGeneratePlan = async (e: FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;

    setLoading(true);
    setError("");
    setLoadingStep(0);

    // Simulate load states
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev < 3 ? prev + 1 : prev));
    }, 1200);

    try {
      const fullPrompt = `${prompt} (Thématique principale : ${tagInterest})`;
      const resp = await fetch("/api/plan-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ destination, days, prompt: fullPrompt })
      });

      clearInterval(interval);
      const data = await resp.json();

      if (data.error) {
        setError(data.error);
      } else {
        const newItineraryItem: SavedItinerary = {
          id: `PLAN-${Math.floor(100 + Math.random() * 900)}`,
          destination,
          days,
          prompt: fullPrompt,
          itinerary: data.itinerary,
          budgetTips: data.budgetTips || "Restez dans des séjours de charme locaux, utilisez les pass de train.",
          packingList: data.packingList || ["Trousse de premiers secours", "Parapluie de voyage", "Vêtements mi-saison"],
          recommendedFlightMonths: data.recommendedFlightMonths || "De mars à octobre",
          createdDate: new Date().toISOString().split("T")[0]
        };

        const updated = [newItineraryItem, ...savedPlans];
        setSavedPlans(updated);
        localStorage.setItem("skywings_itineraries", JSON.stringify(updated));
        setSelectedPlanId(newItineraryItem.id);
        
        // Reset inputs
        setDestination("");
        setPrompt("");
      }
    } catch (err) {
      clearInterval(interval);
      setError("Le planificateur IA n'est pas disponible pour le moment. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePlan = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Supprimer cet itinéraire de vos favoris ?")) {
      const updated = savedPlans.filter(p => p.id !== id);
      setSavedPlans(updated);
      localStorage.setItem("skywings_itineraries", JSON.stringify(updated));
      if (selectedPlanId === id && updated.length > 0) {
        setSelectedPlanId(updated[0].id);
      } else if (updated.length === 0) {
        setSelectedPlanId("");
      }
    }
  };

  const parseMarkdownHtml = (text: string) => {
    if (!text) return null;
    return text.split("\n").map((line, idx) => {
      let trimmed = line.trim();
      if (!trimmed) return <div key={idx} className="h-2" />;

      if (trimmed.startsWith("###")) {
        return (
          <h4 key={idx} className="mt-5 mb-2 font-sans font-extrabold text-slate-800 text-sm md:text-base tracking-tight flex items-center gap-2 border-b border-slate-100 pb-1.5">
            <Compass className="h-4 w-4 text-blue-600 shrink-0" />
            {trimmed.replace(/^###\s*/, "")}
          </h4>
        );
      }
      
      if (trimmed.startsWith("##")) {
        return (
          <h3 key={idx} className="mt-6 mb-3 font-sans font-black text-slate-900 text-base md:text-lg tracking-tight">
            {trimmed.replace(/^##\s*/, "")}
          </h3>
        );
      }

      if (trimmed.startsWith("-") || trimmed.startsWith("*")) {
        const content = trimmed.replace(/^[-*]\s*/, "");
        const parts = content.split("**");
        return (
          <li key={idx} className="ml-4 list-disc pl-1 text-xs text-slate-650 leading-relaxed mb-1.5 list-type-none flex items-start gap-1">
            <span className="text-blue-500 scale-125 mr-1.5 shrink-0">•</span>
            <span>
              {parts.map((part, pIdx) => {
                return pIdx % 2 === 1 ? <strong key={pIdx} className="font-extrabold text-slate-800">{part}</strong> : part;
              })}
            </span>
          </li>
        );
      }

      const parts = trimmed.split("**");
      return (
        <p key={idx} className="text-xs text-slate-500 leading-relaxed mb-3">
          {parts.map((part, pIdx) => {
            return pIdx % 2 === 1 ? <strong key={pIdx} className="font-extrabold text-slate-850">{part}</strong> : part;
          })}
        </p>
      );
    });
  };

  const activePlan = savedPlans.find(p => p.id === selectedPlanId);

  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-12 md:py-16">
      
      {/* Page Header */}
      <div className="text-center md:text-left mb-10">
        <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">Planificateur Expérienciel</span>
        <h1 className="mt-1 font-sans text-3xl font-black tracking-tight text-slate-900 md:text-5xl uppercase leading-none">
          Carnets de Voyages IA
        </h1>
        <p className="mt-2 text-xs md:text-sm text-slate-500 max-w-xl">
          Générez instantanément des itinéraires haut de gamme, logistiques et packagings de séjour construits sur-mesure par l'intelligence artificielle Gemini.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Interactive form layout */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="rounded-[32px] border border-slate-100 bg-white p-6 shadow-sm text-left">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-blue-650 text-blue-600 animate-pulse" />
              <h3 className="font-sans text-sm font-black text-slate-850 uppercase tracking-tight">Configuration séjour</h3>
            </div>

            <form onSubmit={handleGeneratePlan} className="space-y-4">
              <div>
                <label className="mb-1 block text-xxs font-bold uppercase tracking-wider text-slate-400">Quelle est votre destination ?</label>
                <input
                  type="text"
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Ex. Santorin, Japon, Rome..."
                  className="w-full rounded-2xl border border-slate-150 bg-slate-50/50 px-4 py-3.5 text-xs font-semibold text-slate-850 outline-none focus:border-blue-500 focus:bg-white transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xxs font-bold uppercase tracking-wider text-slate-400">Nombre de jours</label>
                  <select
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                    className="w-full rounded-2xl border border-slate-150 bg-slate-50/50 px-3 py-3.5 text-xs font-semibold text-slate-850 outline-none focus:border-blue-500 focus:bg-white cursor-pointer"
                  >
                    {["2", "3", "5", "7", "10", "14"].map((n) => (
                      <option key={n} value={n}>{n} Jours</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xxs font-bold uppercase tracking-wider text-slate-400">Style de Séjour</label>
                  <select
                    value={tagInterest}
                    onChange={(e) => setTagInterest(e.target.value)}
                    className="w-full rounded-2xl border border-slate-150 bg-slate-50/50 px-3 py-3.5 text-xs font-semibold text-slate-850 outline-none focus:border-blue-500 focus:bg-white cursor-pointer"
                  >
                    <option value="culture">Temple & Culture</option>
                    <option value="beach">Plage & Détente</option>
                    <option value="gastronomy">Gastronomie locale</option>
                    <option value="luxury">Haut de gamme / VIP</option>
                    <option value="budget">Économique / Sac à dos</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xxs font-bold uppercase tracking-wider text-slate-400">Préférences particulières (Optionnel)</label>
                <textarea
                  rows={2}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ex. Pas de long trajet à pied, activités familiales pour enfants..."
                  className="w-full rounded-2xl border border-slate-150 bg-slate-50/50 px-4 py-3 text-xs font-semibold text-slate-850 outline-none focus:border-blue-500 focus:bg-white transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !destination.trim()}
                className="w-full rounded-2xl bg-blue-600 hover:bg-blue-700 py-3.5 text-xs font-black uppercase text-white shadow-md shadow-blue-100 transition-all select-none cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Sparkles className="h-4.5 w-4.5 text-white fill-white" /> Créer mon carnet de voyage
              </button>
            </form>
          </div>

          {/* User's past plans sidebar index */}
          <div className="rounded-[32px] border border-slate-100 bg-white p-6 shadow-sm text-left">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-4 block">Mes favoris enregistrés</h3>
            
            {savedPlans.length === 0 ? (
              <p className="text-xxs text-slate-400 leading-relaxed font-semibold">Aucun carnet sauvegardé pour le moment.</p>
            ) : (
              <div className="space-y-3">
                {savedPlans.map((p) => {
                  const isSelected = p.id === selectedPlanId;
                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedPlanId(p.id)}
                      className={`p-4 rounded-2xl border text-left cursor-pointer transition-all flex items-center justify-between group ${
                        isSelected 
                          ? "border-blue-600 bg-blue-50/20" 
                          : "border-slate-100 bg-slate-50/30 hover:border-slate-200"
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold text-slate-700 block truncate">{p.destination}</span>
                        <span className="text-[8px] text-slate-400 font-bold block">{p.days} jours • Créé le {p.createdDate}</span>
                      </div>
                      <button
                        onClick={(e) => handleDeletePlan(p.id, e)}
                        className="p-1.5 rounded-full hover:bg-rose-50 text-slate-400 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

        {/* Right Output Layout columns */}
        <div className="lg:col-span-8">
          
          {loading ? (
            <div className="rounded-[36px] bg-white border border-slate-100 p-16 text-center shadow-sm flex flex-col items-center justify-center min-h-[450px]">
              <Loader2 className="h-10 w-10 text-blue-600 animate-spin mb-4" />
              <h4 className="text-sm font-black text-slate-800">{steps[loadingStep]}</h4>
              <p className="max-w-xs text-xxs text-slate-400 mt-1 animate-pulse">L'IA de voyage Skywings structure le trajet idéal...</p>
            </div>
          ) : error ? (
            <div className="rounded-[36px] bg-rose-50/50 border border-rose-100 p-8 text-center flex flex-col items-center justify-center min-h-[300px]">
              <AlertCircle className="h-10 w-10 text-rose-500 mb-2" />
              <h4 className="text-xs font-bold text-rose-800">Erreur réseau temporaire</h4>
              <p className="text-xxs text-rose-600 mt-1">{error}</p>
            </div>
          ) : activePlan ? (
            <div className="space-y-6">
              
              {/* Detailed schedule */}
              <div className="rounded-[36px] border border-slate-100 bg-white p-6 md:p-8 shadow-sm">
                
                {/* Header tools */}
                <div className="border-b border-sidebar-100 pb-4 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="text-left">
                    <span className="text-[10px] font-black uppercase text-blue-600 tracking-widest block font-mono">PROJET DE SÉJOUR ACTIF</span>
                    <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight font-sans">
                      {activePlan.destination} ({activePlan.days} Jours)
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 self-stretch sm:self-auto">
                    <button
                      onClick={() => window.print()}
                      className="p-2 px-4 rounded-xl border border-slate-100 bg-white hover:border-slate-300 transition-all font-bold text-xxs text-slate-600 flex items-center justify-center gap-1.5 cursor-pointer flex-1 sm:flex-initial"
                    >
                      <Printer className="h-3.5 w-3.5" /> Imprimer Carnet
                    </button>
                    <button
                      className="p-2 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-xxs font-black text-white flex items-center justify-center gap-1.5 cursor-pointer flex-1 sm:flex-initial"
                      onClick={() => alert("Cet itinéraire est indexé dans vos favoris locaux de navigateur.")}
                    >
                      <Bookmark className="h-3.5 w-3.5 text-blue-400 fill-blue-400" /> Sauvegardé
                    </button>
                  </div>
                </div>

                {/* Day by Day text parsed */}
                <div className="text-left prose prose-sm max-w-none prose-slate">
                  {parseMarkdownHtml(activePlan.itinerary)}
                </div>

              </div>

              {/* Tips & Recommendations subgrids */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Budget design card */}
                <div className="rounded-[28px] bg-amber-50/40 border border-amber-100 p-6 text-left">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-600 select-none flex items-center gap-1 mb-2">
                    💡 Astuces Budgétaires & Logistiques
                  </span>
                  <p className="text-xxs text-slate-650 leading-relaxed font-sans font-medium">{activePlan.budgetTips}</p>
                </div>

                {/* Optimal Season code */}
                <div className="rounded-[28px] bg-indigo-550/10 border border-indigo-100 p-6 text-left">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-indigo-650 select-none flex items-center gap-1 mb-2 text-indigo-600">
                    ✈️ Saison Tarifaire Recommandée
                  </span>
                  <p className="text-xxs text-slate-660 leading-relaxed font-semibold font-sans">{activePlan.recommendedFlightMonths}</p>
                </div>

              </div>

              {/* Items checklist block */}
              {activePlan.packingList && activePlan.packingList.length > 0 && (
                <div className="rounded-[28px] border border-slate-100 p-6 text-left bg-white">
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block mb-3 select-none">Essentiels à mettre dans ses valises</span>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {activePlan.packingList.map((item, id) => (
                      <div key={id} className="flex items-center gap-2 text-xxs font-medium text-slate-600">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          ) : (
            <div className="rounded-[36px] bg-white border border-dashed border-slate-200 p-12 text-center flex flex-col items-center justify-center min-h-[450px]">
              <Compass className="h-16 w-16 text-slate-200 stroke-1 mb-4" />
              <h3 className="text-sm font-black text-slate-705 mb-1 text-slate-800">Aucun projet de séjour sélectionné</h3>
              <p className="max-w-xs text-xxs text-slate-400">Pour générer votre plan d'un clic, spécifiez vos préférences et la destination dans le formulaire à gauche de la page.</p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
