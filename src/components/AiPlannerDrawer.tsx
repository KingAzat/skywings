import { useState, FormEvent } from "react";
import { Sparkles, X, Loader2, Plane, AlertCircle, RefreshCw, Compass, CheckCircle2 } from "lucide-react";

interface AiPlannerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDestination?: string;
}

export default function AiPlannerDrawer({ isOpen, onClose, defaultDestination = "" }: AiPlannerDrawerProps) {
  const [destination, setDestination] = useState(defaultDestination);
  const [days, setDays] = useState("3");
  const [prompt, setPrompt] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState("");
  
  const [result, setResult] = useState<{
    itinerary: string;
    budgetTips: string;
    packingList: string[];
    recommendedFlightMonths: string;
  } | null>(null);

  const steps = [
    "Analyse de la météo et du climat local...",
    "Recherche des meilleures attractions historiques...",
    "Compilation des astuces budgétaires exclusives...",
    "Finalisation de votre carnet de voyage Skywings..."
  ];

  const handlePlanSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;

    setLoading(true);
    setError("");
    setResult(null);
    setLoadingStep(0);

    // Simulate stepping through loader logs for an ultra-premium feel
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev < 3 ? prev + 1 : prev));
    }, 1200);

    try {
      const resp = await fetch("/api/plan-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ destination, days, prompt })
      });

      clearInterval(interval);
      const data = await resp.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResult({
          itinerary: data.itinerary,
          budgetTips: data.budgetTips,
          packingList: data.packingList || [],
          recommendedFlightMonths: data.recommendedFlightMonths || "Toute l'année"
        });
      }
    } catch (err: any) {
      clearInterval(interval);
      setError("Impossible de contacter le planificateur IA. Vérifiez votre réseau.");
    } finally {
      setLoading(false);
    }
  };

  // Simple Markdown Line Parser to avoid package install, highly reliable
  const parseMarkdownHtml = (text: string) => {
    if (!text) return null;
    return text.split("\n").map((line, idx) => {
      let trimmed = line.trim();
      if (!trimmed) return <div key={idx} className="h-2" />;

      // Header H3
      if (trimmed.startsWith("###")) {
        return (
          <h4 key={idx} className="mt-5 mb-2 font-sans font-extrabold text-slate-800 text-sm md:text-base tracking-tight flex items-center gap-1.5 border-b border-slate-100 pb-1">
            <Compass className="h-4 w-4 text-blue-600 shrink-0" />
            {trimmed.replace(/^###\s*/, "")}
          </h4>
        );
      }
      
      // Header H2
      if (trimmed.startsWith("##")) {
        return (
          <h3 key={idx} className="mt-6 mb-3 font-sans font-black text-slate-900 text-base md:text-lg tracking-tight">
            {trimmed.replace(/^##\s*/, "")}
          </h3>
        );
      }

      // Bullets list items
      if (trimmed.startsWith("-") || trimmed.startsWith("*")) {
        // Clean markdown bold text within bullet e.g. **Jour 1 : **
        const content = trimmed.replace(/^[-*]\s*/, "");
        const parts = content.split("**");
        return (
          <li key={idx} className="ml-4 list-disc pl-1 text-xxs text-slate-605 leading-relaxed mb-1.5 list-type-none flex items-start gap-1">
            <span className="text-blue-500 scale-125 mr-1 shrink-0">•</span>
            <span>
              {parts.map((part, pIdx) => {
                // Odd array indexes represent bold items in splitting
                return pIdx % 2 === 1 ? <strong key={pIdx} className="font-extrabold text-slate-800">{part}</strong> : part;
              })}
            </span>
          </li>
        );
      }

      // Paragraph display with bold formatting
      const parts = trimmed.split("**");
      return (
        <p key={idx} className="text-xxs text-slate-500 leading-relaxed mb-3">
          {parts.map((part, pIdx) => {
            return pIdx % 2 === 1 ? <strong key={pIdx} className="font-extrabold text-slate-850">{part}</strong> : part;
          })}
        </p>
      );
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-sm flex justify-end">
      
      {/* Absolute background close button for drawer backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Drawer Body Panel */}
      <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col z-10 animate-slide-in">
        
        {/* Drawer Header */}
        <div className="border-b border-slate-100 p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 font-sans tracking-tight">Planificateur Intelligent</h3>
              <p className="text-[10px] text-slate-400">Carnets de voyages personnalisés par IA</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-all cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Scroll Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* Form Planner Inputs */}
          <form onSubmit={handlePlanSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-xxs font-bold uppercase tracking-wider text-slate-400">Où souhaitez-vous aller ?</label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
                placeholder="Ex. Santorin, Japon, Rome..."
                className="w-full rounded-2xl border border-slate-150 bg-slate-50/50 px-4 py-3 text-xs font-semibold text-slate-850 outline-none focus:border-blue-500 focus:bg-white transition-all"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-1">
                <label className="mb-1 block text-xxs font-bold uppercase tracking-wider text-slate-400">Durée (Jours)</label>
                <select
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  className="w-full rounded-2xl border border-slate-150 bg-slate-50/50 px-3 py-3 text-xs font-semibold text-slate-850 outline-none focus:border-blue-500 focus:bg-white cursor-pointer"
                >
                  {["2", "3", "5", "7", "10", "14"].map((n) => (
                    <option key={n} value={n}>{n} Jours</option>
                  ))}
                </select>
              </div>

              <div className="col-span-2">
                <label className="mb-1 block text-xxs font-bold uppercase tracking-wider text-slate-400">Préférences (Optionnel)</label>
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ex: Calme, plage, gastronomie locale..."
                  className="w-full rounded-2xl border border-slate-150 bg-slate-50/50 px-4 py-3 text-xs font-semibold text-slate-850 outline-none focus:border-blue-500 focus:bg-white transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !destination.trim()}
              className="w-full rounded-2xl bg-blue-600 hover:bg-blue-700 py-3 text-xs font-black uppercase text-white shadow-md shadow-blue-100 transition-all select-none cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Sparkles className="h-4 w-4" /> Générer mon Itinéraire IA
            </button>
          </form>

          {/* Divider */}
          <div className="h-[1px] w-full bg-slate-100" />

          {/* Loading States */}
          {loading && (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <Loader2 className="h-10 w-10 text-blue-600 animate-spin mb-4" />
              <p className="text-xs font-bold text-slate-700">{steps[loadingStep]}</p>
              <p className="text-[10px] text-slate-400 mt-1 animate-pulse">L'assistant Gemini analyse les données de voyage...</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="rounded-2xl bg-rose-50 border border-rose-100 p-4 text-xs text-rose-700 flex items-start gap-2.5">
              <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Une erreur est survenue</span>
                <p className="mt-0.5">{error}</p>
              </div>
            </div>
          )}

          {/* Output Itinerary Display */}
          {result && (
            <div className="space-y-6">
              
              {/* Main Itinerary */}
              <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <h4 className="text-xxs font-black uppercase tracking-wider text-blue-650 mb-3 block">Calendrier de séjour détaillé</h4>
                <div className="prose prose-sm max-w-none text-left">
                  {parseMarkdownHtml(result.itinerary)}
                </div>
              </div>

              {/* Budget secret tips card */}
              <div className="rounded-2xl bg-amber-50/50 border border-amber-100 p-5 text-left text-xs">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-600 select-none">💡 Budget & Hébergement Premium</span>
                <p className="mt-1.5 text-slate-650 leading-relaxed font-sans">{result.budgetTips}</p>
              </div>

              {/* Recommended flight seasons box */}
              <div className="rounded-2xl bg-indigo-550/10 border border-indigo-100 p-5 text-left text-xs text-indigo-900">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-indigo-600 select-none">✈️ Période Tarifaire Idéale</span>
                <p className="mt-1.5 text-slate-650 leading-relaxed font-sans font-semibold">{result.recommendedFlightMonths}</p>
              </div>

              {/* Packing check list */}
              {result.packingList && result.packingList.length > 0 && (
                <div className="rounded-2xl border border-slate-100 p-5 text-left bg-white">
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block mb-3">Checklist d'essentiels bagage</span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {result.packingList.map((item, id) => (
                      <div key={id} className="flex items-center gap-2 text-xxs font-medium text-slate-600">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
