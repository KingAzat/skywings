import { useState } from "react";
import { 
  HelpCircle, MessageSquare, Phone, Mail, ChevronDown, ChevronUp, Sparkles, 
  Send, ShieldCheck, Clock, Bookmark, AlertCircle, Sparkle 
} from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
  category: "baggage" | "fees" | "checkin" | "status";
}

const FAQS: FaqItem[] = [
  {
    category: "baggage",
    question: "Quelle est la politique officielle de bagages de Skywings ?",
    answer: "Chaque passager de cabine standard dispose d'un bagage cabine d'un poids maximum de 12 kg (dimensions maximales 55 x 35 x 25 cm) ainsi qu'un petit sac personnel ou sacoche d'ordinateur. Le bagage en soute standard dépend du forfait acheté mais est plafonné à 23 kg."
  },
  {
    category: "baggage",
    question: "Puis-je transporter des animaux domestiques ?",
    answer: "Oui, les petits animaux de moins de 8 kg peuvent voyager en cabine sous réserve qu'ils soient installés dans un sac de transport de voyage étanche et homologué. Les animaux plus lourds (jusqu'à 75 kg) doivent obligatoirement voyager en soute climatisée sécurisée."
  },
  {
    category: "fees",
    question: "Quelles sont les conditions de modification ou remboursement d'un billet ?",
    answer: "Les billets en classe Standard sont modifiables sans frais d'administration jusqu'à 48 heures avant l'envol (seule la différence tarifaire de vol s'applique). Pour les classes Business et Imperial First, l'annulation et le remboursement intégral sont gratuits jusqu'à 2 heures avant le vol."
  },
  {
    category: "fees",
    question: "Quelle compensation s'applique en cas de retard prononcé ou d'annulation ?",
    answer: "Conformément à la charte d'aviation civile de Skywings, si votre vol subit un retard supérieur à 3 heures à l'arrivée pour des raisons imputables à la compagnie, vous êtes éligible à un avoir d'évasion d'une valeur de 150 € utilisable sur tout notre catalogue."
  },
  {
    category: "checkin",
    question: "Quand ouvre l'enregistrement en ligne avant le décollage ?",
    answer: "L'enregistrement en ligne ouvre officiellement 24 heures avant l'heure de départ de votre vol directement sur notre portail ou l'onglet de gestion de réservations, et ferme 1 heure avant le départ."
  },
  {
    category: "checkin",
    question: "Quels justificatifs sont requis le jour d'embarquement ?",
    answer: "Vous devez présenter une pièce d'identité officielle en cours de validité (carte nationale d'identité pour les vols en zone Europe, ou passeport valide selon l'itinéraire) accompagnée de votre code BAR ou pass de vol imprimé."
  }
];

const BOT_PRESETS = [
  { q: "Poids autorisé des bagages ?", tag: "poids" },
  { q: "Demander un remboursement", tag: "remboursement" },
  { q: "Voyager avec un bébé", tag: "bebe" },
  { q: "Contacter un conseiller", tag: "contact" }
];

export default function SupportPage() {
  const [activeCategory, setActiveCategory] = useState<"all" | "baggage" | "fees" | "checkin">("all");
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);
  
  // Custom interactive Care Bot Chat Simulator
  const [messages, setMessages] = useState<Array<{ sender: "bot" | "user"; text: string; time: string }>>([
    { 
      sender: "bot", 
      text: "Bonjour ! Bienvenue sur l'assistance Skywings. Je suis votre conseiller virtuel. Quelle question logistique puis-je résoudre pour vous aujourd'hui ?", 
      time: "Maintenant" 
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { sender: "user", text, time: "À l'instant" }]);
    setInputVal("");
    setIsTyping(true);

    setTimeout(() => {
      let reply = "J'ai bien pris en compte votre question. Un conseiller expert est en train d'examiner les détails de votre dossier. Vous recevrez une alerte et une notification mail explicative sous quelques minutes.";
      
      const cleanText = text.toLowerCase();
      if (cleanText.includes("bagage") || cleanText.includes("poids") || cleanText.includes("valise")) {
        reply = "Les bagages cabines classiques sont limités à 12 kg. Si vous avez choisi un billet Business ou Imperial First, l'accès Lounge et l'enregistrement prioritaire de 2 valises de 23 kg en soute sont offerts gracieusement !";
      } else if (cleanText.includes("remboursement") || cleanText.includes("annuler") || cleanText.includes("rembourser")) {
        reply = "Les annulations de billet effectuées depuis l'onglet 'Mes Réservations' plus de 48 heures avant le vol donnent droit à un remboursement immédiat sous forme d'avoir, ou recrédité sur votre carte de crédit selon vos préférences de vol.";
      } else if (cleanText.includes("bebe") || cleanText.includes("enfant") || cleanText.includes("poussette")) {
        reply = "Les poussettes pliables légères et les sièges autos adaptés sont transportés gratuitement en soute sur tous nos vols. Des berceaux à bord sont aussi réservables sur simple contact.";
      } else if (cleanText.includes("contact") || cleanText.includes("conseiller") || cleanText.includes("humain")) {
        reply = "Nos conseillers téléphoniques de la centrale Skywings sont joignables 7j/7 au 0800 500 600 (appel gratuit) de 8h à 22h, ou par courriel à support@skywings.com.";
      }

      setMessages((prev) => [...prev, { sender: "bot", text: reply, time: "À l'instant" }]);
      setIsTyping(false);
    }, 1000);
  };

  const filteredFaqs = activeCategory === "all" 
    ? FAQS 
    : FAQS.filter(f => f.category === activeCategory);

  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-12 md:py-16">
      
      {/* Support head info panel */}
      <div className="text-center md:text-left mb-10">
        <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">Assistance client</span>
        <h1 className="mt-1 font-sans text-3xl font-black tracking-tight text-slate-900 md:text-5xl uppercase leading-none">
          Centre de Support & Aide
        </h1>
        <p className="mt-2 text-xs md:text-sm text-slate-500 max-w-xl">
          Consultez nos réponses directes de vol ou entamez une discussion directe avec notre agent intelligent d'assistance à la clientèle.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left list options accordion faq */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Controls tabs */}
          <div className="flex flex-wrap items-center gap-2 pb-2">
            {[
              { id: "all", label: "Toutes les questions" },
              { id: "baggage", label: "🎒 Bagages & Cabine" },
              { id: "fees", label: "💳 Tarifs & Annulation" },
              { id: "checkin", label: "✈️ Enregistrement VIP" }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id as any);
                  setExpandedFaqIndex(null);
                }}
                className={`px-4 py-2 rounded-xl text-xxs font-bold transition-all cursor-pointer ${
                  activeCategory === cat.id 
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Accordion List render */}
          <div className="space-y-4">
            {filteredFaqs.map((faq, idx) => {
              const isExpanded = expandedFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden text-left"
                >
                  <button
                    onClick={() => setExpandedFaqIndex(isExpanded ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left font-sans text-xs font-extrabold text-slate-800 hover:bg-slate-50/50 transition-colors"
                  >
                    <span>{faq.question}</span>
                    {isExpanded ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
                  </button>
                  
                  {isExpanded && (
                    <div className="px-6 pb-5 pt-1 text-xxs text-slate-500 leading-relaxed border-t border-slate-50 animate-fade-in font-medium">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Emergency contacts cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            
            <div className="rounded-2xl border border-slate-100 p-5 bg-white text-left">
              <Phone className="h-5 w-5 text-blue-600 mb-2" />
              <h4 className="text-[10px] font-extrabold uppercase text-slate-450 tracking-wider">Ligne Clientèle</h4>
              <p className="text-xs font-black text-slate-800 mt-1 font-mono">0800 500 600</p>
              <span className="text-[9px] text-slate-450 font-bold">Appel gratuit, 8h - 22h</span>
            </div>

            <div className="rounded-2xl border border-slate-100 p-5 bg-white text-left">
              <Mail className="h-5 w-5 text-indigo-505 text-indigo-500 mb-2" />
              <h4 className="text-[10px] font-extrabold uppercase text-slate-450 tracking-wider">Support Courriel</h4>
              <p className="text-xs font-black text-slate-800 mt-1 font-mono truncate">support@skywings.com</p>
              <span className="text-[9px] text-slate-450 font-bold">Réponse moyenne en 2h</span>
            </div>

            <div className="rounded-2xl border border-slate-100 p-5 bg-white text-left">
              <Clock className="h-5 w-5 text-emerald-500 mb-2" />
              <h4 className="text-[10px] font-extrabold uppercase text-slate-450 tracking-wider">Aéroport direct</h4>
              <p className="text-xs font-black text-slate-800 mt-1">Guichet Standard 3A</p>
              <span className="text-[9px] text-slate-450 font-bold">Dépôt bagages prioritaire</span>
            </div>

          </div>

        </div>

        {/* Right smart companion chat widget */}
        <div className="lg:col-span-5">
          <div className="rounded-[32px] border border-slate-100 bg-white overflow-hidden shadow-lg flex flex-col h-[520px]">
            
            {/* Widget head */}
            <div className="bg-slate-900 p-5 text-white text-left flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 bg-blue-600 rounded-full flex items-center justify-center font-bold text-xs ring-2 ring-white/10 shadow-md">
                  <Sparkles className="h-4.5 w-4.5 text-white animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-black tracking-tight leading-none">Skycare Companion</h4>
                  <span className="text-[8px] font-extrabold text-blue-300 uppercase tracking-widest mt-1 block">Assistance active</span>
                </div>
              </div>

              <div className="rounded-full bg-emerald-500 px-2.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wide flex items-center gap-1 leading-none">
                <span className="h-1 w-1 bg-white rounded-full animate-ping" /> Live
              </div>
            </div>

            {/* Chat list history scroll Container */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/20 text-left">
              {messages.map((msg, index) => {
                const isBot = msg.sender === "bot";
                return (
                  <div
                    key={index}
                    className={`flex ${isBot ? "justify-start" : "justify-end"} animate-fade-in`}
                  >
                    <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-xxs font-semibold leading-relaxed ${
                      isBot 
                        ? "bg-white text-slate-700 border border-slate-100 shadow-sm" 
                        : "bg-blue-600 text-white"
                    }`}>
                      <p>{msg.text}</p>
                      <span className={`block text-[8px] mt-1 font-bold ${
                        isBot ? "text-slate-400" : "text-blue-100"
                      }`}>{msg.time}</span>
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex justify-start items-center gap-1.5 text-xxs text-slate-400 py-1">
                  <span className="h-1.5 w-1.5 bg-slate-450 bg-slate-400 rounded-full animate-bounce" />
                  <span className="h-1.5 w-1.5 bg-slate-450 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="h-1.5 w-1.5 bg-slate-450 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              )}
            </div>

            {/* Presets fast chips */}
            <div className="border-t border-slate-50 px-4 py-2.5 bg-white flex flex-wrap gap-1.5 text-left">
              {BOT_PRESETS.map((p) => (
                <button
                  key={p.tag}
                  onClick={() => handleSendMessage(p.q)}
                  className="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-blue-50 text-[10px] font-bold text-slate-500 hover:text-blue-600 transition-all border border-slate-100 cursor-pointer"
                >
                  {p.q}
                </button>
              ))}
            </div>

            {/* Inputs widget bottom send action */}
            <div className="border-t border-slate-100 p-4 bg-white">
              <div className="flex items-center gap-2 rounded-2xl border border-slate-100 bg-slate-50/50 px-3.5 py-2.5 focus-within:border-blue-500 focus-within:bg-white transition-all">
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSendMessage(inputVal);
                  }}
                  placeholder="Posez votre question logistique..."
                  className="w-full bg-transparent text-xxs font-semibold text-slate-800 outline-none"
                />
                <button
                  onClick={() => handleSendMessage(inputVal)}
                  className="p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors select-none cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
