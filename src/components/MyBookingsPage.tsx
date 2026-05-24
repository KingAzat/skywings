import { useState, useEffect, FormEvent } from "react";
import { 
  Ticket, Plane, Calendar, User, Search, RefreshCw, X, ShieldAlert, CheckCircle2, 
  MapPin, Printer, Download, CreditCard, ChevronRight, Laptop, Award, ShieldCheck 
} from "lucide-react";
import { Flight } from "../types";

export interface SavedBooking {
  bookingId: string;
  flight: Flight;
  passengerName: string;
  passengerEmail: string;
  passengerPassport: string;
  selectedSeat: string;
  cabinClass: "economy" | "business" | "first";
  bookingDate: string;
  passengerCount: number;
  totalPaid: number;
}

// Initial mock bookings loaded as placeholders if none exist in localStorage yet
const INITIAL_MOCKS: SavedBooking[] = [
  {
    bookingId: "SW-851296",
    flight: {
      id: "SW-402",
      airline: "Skywings Standard",
      logo: "✈️",
      from: "CDG",
      fromCity: "Paris (PAR)",
      to: "ATH",
      toCity: "Athènes (ATH)",
      departureTime: "10:45",
      arrivalTime: "14:50",
      duration: "3h 05",
      stops: 0,
      price: 189
    },
    passengerName: "Azaria Tiendrebeogo",
    passengerEmail: "azaria@skywings.com",
    passengerPassport: "FR9948210",
    selectedSeat: "12A",
    cabinClass: "business",
    bookingDate: "2026-05-24",
    passengerCount: 1,
    totalPaid: 378
  },
  {
    bookingId: "SW-302914",
    flight: {
      id: "SW-911",
      airline: "Skywings Imperial",
      logo: "✈️",
      from: "CDG",
      fromCity: "Paris (PAR)",
      to: "HND",
      toCity: "Tokyo (TYO)",
      departureTime: "15:20",
      arrivalTime: "10:15",
      duration: "11h 55",
      stops: 0,
      price: 840
    },
    passengerName: "Sophie Laurent",
    passengerEmail: "sophie.l@elite.fr",
    passengerPassport: "FR1029411",
    selectedSeat: "02F",
    cabinClass: "first",
    bookingDate: "2026-05-20",
    passengerCount: 1,
    totalPaid: 2940
  }
];

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<SavedBooking[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<SavedBooking | null>(null);
  const [successMsg, setSuccessMsg] = useState("");
  const [isChangingSeat, setIsChangingSeat] = useState(false);
  const [tempSeat, setTempSeat] = useState("");

  useEffect(() => {
    // Load existing bookings from storage
    const stored = localStorage.getItem("skywings_bookings");
    if (stored) {
      try {
        setBookings(JSON.parse(stored));
      } catch (e) {
        setBookings(INITIAL_MOCKS);
      }
    } else {
      setBookings(INITIAL_MOCKS);
      localStorage.setItem("skywings_bookings", JSON.stringify(INITIAL_MOCKS));
    }
  }, []);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
  };

  const handleCancelBooking = (bookingId: string) => {
    if (window.confirm("Êtes-vous sûr de vouloir annuler ce vol ? Cette action est irréversible.")) {
      const updated = bookings.filter(b => b.bookingId !== bookingId);
      setBookings(updated);
      localStorage.setItem("skywings_bookings", JSON.stringify(updated));
      setSelectedBooking(null);
      setSuccessMsg("Votre réservation a été annulée avec succès. Le remboursement sera crédité sous 3 jours.");
      setTimeout(() => setSuccessMsg(""), 5000);
    }
  };

  const handleSaveSeat = () => {
    if (!tempSeat.trim()) return;
    if (selectedBooking) {
      const updated = bookings.map(b => {
        if (b.bookingId === selectedBooking.bookingId) {
          return { ...b, selectedSeat: tempSeat.toUpperCase() };
        }
        return b;
      });
      setBookings(updated);
      localStorage.setItem("skywings_bookings", JSON.stringify(updated));
      setSelectedBooking({ ...selectedBooking, selectedSeat: tempSeat.toUpperCase() });
      setIsChangingSeat(false);
      setSuccessMsg(`Siège modifié avec succès pour la place ${tempSeat.toUpperCase()} !`);
      setTimeout(() => setSuccessMsg(""), 4000);
    }
  };

  const filteredBookings = bookings.filter(b => 
    b.bookingId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.passengerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.flight.toCity.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-12 md:py-16">
      
      {/* Page Header */}
      <div className="text-center md:text-left mb-10">
        <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">Espace Passager</span>
        <h1 className="mt-1 font-sans text-3xl font-black tracking-tight text-slate-900 md:text-5xl uppercase leading-none">
          Mes Réservations & Billets
        </h1>
        <p className="mt-2 text-xs md:text-sm text-slate-500 max-w-xl">
          Gérez vos vols actifs, modifiez vos choix de cabine et téléchargez instantanément vos cartes d'embarquement Skywings.
        </p>
      </div>

      {successMsg && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-550/10 border border-emerald-100 text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          <span className="font-bold">{successMsg}</span>
        </div>
      )}

      {/* Main Grid: List left, Detailed Card Ticket right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left column: search and items */}
        <div className="md:col-span-5 space-y-6">
          
          {/* Searching form box */}
          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Rechercher un dossier</h3>
            <div className="flex items-center gap-2 rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3 focus-within:border-blue-500 focus-within:bg-white transition-all">
              <Search className="h-4 w-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ex: SW-851296 ou Azaria..."
                className="w-full bg-transparent text-xs font-semibold text-slate-800 outline-none"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="p-0.5 rounded-full hover:bg-slate-200">
                  <X className="h-4.5 w-4.5 text-slate-400" />
                </button>
              )}
            </div>
          </div>

          {/* Bookings items listing */}
          <div className="space-y-4">
            {filteredBookings.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-200 p-8 text-center bg-white">
                <Ticket className="h-10 w-10 text-slate-350 mx-auto mb-3" />
                <h4 className="text-xs font-bold text-slate-800 mb-1">Aucun dossier trouvé</h4>
                <p className="text-[10px] text-slate-400">Essayez de modifier votre recherche ou réservez un nouveau vol sur la page d'accueil.</p>
              </div>
            ) : (
              filteredBookings.map((b) => {
                const isSelected = selectedBooking?.bookingId === b.bookingId;
                return (
                  <div
                    key={b.bookingId}
                    onClick={() => {
                      setSelectedBooking(b);
                      setIsChangingSeat(false);
                    }}
                    className={`rounded-3xl border p-5 text-left cursor-pointer transition-all flex flex-col justify-between h-40 relative group overflow-hidden ${
                      isSelected 
                        ? "border-blue-600 bg-blue-50/30 shadow-md shadow-blue-50" 
                        : "border-slate-100 bg-white hover:border-slate-300 hover:shadow-sm"
                    }`}
                  >
                    {/* Badge cabin */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 font-mono">
                        RÉF : {b.bookingId}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                        b.cabinClass === "first" ? "bg-amber-100 text-amber-800 border border-amber-200" :
                        b.cabinClass === "business" ? "bg-indigo-100 text-indigo-800 border border-indigo-200" :
                        "bg-slate-100 text-slate-700"
                      }`}>
                        {b.cabinClass}
                      </span>
                    </div>

                    <div className="flex justify-between items-center my-2">
                      <div>
                        <h4 className="text-sm font-black text-slate-800 tracking-tight">
                          {b.flight.fromCity.split(" (")[0]} › {b.flight.toCity.split(" (")[0]}
                        </h4>
                        <p className="text-xxs text-slate-500 font-medium">Passager: {b.passengerName}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] font-mono font-bold text-slate-805 block">{b.flight.departureTime}</span>
                        <span className="text-[10px] text-slate-400 block font-sans">Siège {b.selectedSeat}</span>
                      </div>
                    </div>

                    <div className="border-t border-slate-50 pt-2 flex items-center justify-between text-[10px] font-semibold text-slate-400">
                      <span>Départ : {b.bookingDate}</span>
                      <span className="text-blue-600 group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                        Gérer mon vol →
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>

        {/* Right column: active booking ticket detailed preview */}
        <div className="md:col-span-7">
          {selectedBooking ? (
            <div className="space-y-6">
              
              {/* Boarding Pass design */}
              <div className="rounded-[36px] overflow-hidden bg-gradient-to-tr from-blue-700 to-indigo-900 text-white shadow-xl shadow-blue-900/10 p-1 relative">
                
                {/* Header card info */}
                <div className="px-6 py-5 flex items-center justify-between border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center">
                      <Plane className="h-4 w-4 -rotate-45" />
                    </div>
                    <span className="text-xs font-sans font-black tracking-widest text-white uppercase">SKYWINGS BILLET</span>
                  </div>
                  <div className="rounded-full bg-emerald-500 px-3 py-1 text-[9px] font-black uppercase tracking-wide flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" /> Confirmé & Actif
                  </div>
                </div>

                {/* Main Pass visual with mock punch holes */}
                <div className="p-6 md:p-8 space-y-6 relative bg-slate-900/15">
                  
                  {/* Fly directions */}
                  <div className="flex items-center justify-between">
                    <div className="text-left">
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/50 font-mono">ORIGINE</span>
                      <h4 className="text-3xl font-display font-black tracking-tighter leading-none text-white">{selectedBooking.flight.from}</h4>
                      <p className="text-[10px] font-bold text-white/80 mt-1">{selectedBooking.flight.fromCity.split(" (")[0]}</p>
                    </div>

                    <div className="flex-1 flex flex-col items-center px-4 relative">
                      <div className="w-full border-t border-dashed border-white/20 relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-750 p-1.5 rounded-full border border-white/10 bg-indigo-950">
                          <Plane className="h-4.5 w-4.5 text-blue-400" />
                        </div>
                      </div>
                      <span className="text-[9px] font-bold text-white/50 mt-4 tracking-wider">{selectedBooking.flight.duration} DIRECT</span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/50 font-mono">DESTINATION</span>
                      <h4 className="text-3xl font-display font-black tracking-tighter leading-none text-white">{selectedBooking.flight.to}</h4>
                      <p className="text-[10px] font-bold text-white/80 mt-1">{selectedBooking.flight.toCity.split(" (")[0]}</p>
                    </div>
                  </div>

                  {/* Visual Dotted Divider Line with left/right punch indentation holes */}
                  <div className="h-[1px] w-full border-t border-dashed border-white/20 relative my-6">
                    <div className="absolute -left-10 -top-2.5 h-6 w-6 rounded-full bg-slate-50 border-r border-slate-100" />
                    <div className="absolute -right-10 -top-2.5 h-6 w-6 rounded-full bg-slate-50 border-l border-slate-100" />
                  </div>

                  {/* Grid tickets stats */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                    <div>
                      <span className="text-[9px] font-bold text-white/50 uppercase tracking-widest font-sans">PASSAGER</span>
                      <p className="text-xs font-extrabold text-white tracking-tight leading-tight uppercase mt-0.5">{selectedBooking.passengerName}</p>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-white/50 uppercase tracking-widest font-sans">VOL</span>
                      <p className="text-xs font-black text-white font-mono mt-0.5">{selectedBooking.flight.id}</p>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-white/50 uppercase tracking-widest font-sans">SIÈGE</span>
                      <p className="text-xs font-black text-white font-mono mt-0.5">{selectedBooking.selectedSeat}</p>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-white/50 uppercase tracking-widest font-sans">CABINE</span>
                      <p className="text-xs font-black text-white uppercase mt-0.5">{selectedBooking.cabinClass}</p>
                    </div>
                  </div>

                  {/* Grid stats row 2 */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left pt-2 border-t border-white/5">
                    <div>
                      <span className="text-[9px] font-bold text-white/50 uppercase tracking-widest font-sans">DATE DÉPART</span>
                      <p className="text-xs font-extrabold text-white mt-0.5">{selectedBooking.bookingDate}</p>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-white/50 uppercase tracking-widest font-sans">EMBARQUEMENT</span>
                      <p className="text-xs font-black text-white font-mono mt-0.5">{selectedBooking.flight.departureTime}</p>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-white/50 uppercase tracking-widest font-sans">PASSEPORT</span>
                      <p className="text-xs font-bold text-white mt-0.5">{selectedBooking.passengerPassport}</p>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-white/50 uppercase tracking-widest font-sans">BARCODE REF</span>
                      <p className="text-xs font-mono font-bold text-white mt-0.5">{selectedBooking.bookingId}</p>
                    </div>
                  </div>

                </div>

                {/* Footer Barcode Area */}
                <div className="bg-white text-slate-900 px-6 py-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-left">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider font-sans">ASSISTANCE BAGAGE</span>
                    <span className="text-xxs text-amber-600 font-extrabold flex items-center gap-1 mt-0.5">
                      <Award className="h-3.5 w-3.5" /> Lounge VIP & Bagage Cabine Inclus
                    </span>
                  </div>

                  {/* Inline custom drawn SVG Barcode */}
                  <div className="flex flex-col items-center">
                    <svg className="w-48 h-10" viewBox="0 0 100 20" preserveAspectRatio="none">
                      <rect width="1" height="20" fill="currentColor" x="2" />
                      <rect width="2" height="20" fill="currentColor" x="4" />
                      <rect width="1" height="20" fill="currentColor" x="7" />
                      <rect width="1" height="20" fill="currentColor" x="9" />
                      <rect width="3" height="20" fill="currentColor" x="11" />
                      <rect width="1" height="20" fill="currentColor" x="15" />
                      <rect width="2" height="20" fill="currentColor" x="17" />
                      <rect width="1" height="20" fill="currentColor" x="20" />
                      <rect width="4" height="20" fill="currentColor" x="22" />
                      <rect width="1" height="20" fill="currentColor" x="27" />
                      <rect width="1" height="20" fill="currentColor" x="29" />
                      <rect width="2" height="20" fill="currentColor" x="31" />
                      <rect width="3" height="20" fill="currentColor" x="34" />
                      <rect width="1" height="20" fill="currentColor" x="38" />
                      <rect width="1" height="20" fill="currentColor" x="40" />
                      <rect width="2" height="20" fill="currentColor" x="42" />
                      <rect width="1" height="20" fill="currentColor" x="45" />
                      <rect width="3" height="20" fill="currentColor" x="47" />
                      <rect width="1" height="20" fill="currentColor" x="51" />
                      <rect width="4" height="20" fill="currentColor" x="53" />
                      <rect width="2" height="20" fill="currentColor" x="58" />
                      <rect width="1" height="20" fill="currentColor" x="61" />
                      <rect width="1" height="20" fill="currentColor" x="63" />
                      <rect width="3" height="20" fill="currentColor" x="65" />
                      <rect width="1" height="20" fill="currentColor" x="69" />
                      <rect width="2" height="20" fill="currentColor" x="71" />
                      <rect width="1" height="20" fill="currentColor" x="74" />
                      <rect width="4" height="20" fill="currentColor" x="76" />
                      <rect width="1" height="20" fill="currentColor" x="81" />
                      <rect width="1" height="20" fill="currentColor" x="83" />
                      <rect width="2" height="20" fill="currentColor" x="85" />
                      <rect width="3" height="20" fill="currentColor" x="88" />
                      <rect width="1" height="20" fill="currentColor" x="92" />
                      <rect width="1" height="20" fill="currentColor" x="94" />
                      <rect width="3" height="20" fill="currentColor" x="96" />
                    </svg>
                    <span className="text-[9px] font-mono tracking-widest text-slate-400 mt-1 font-bold">*{selectedBooking.bookingId}*</span>
                  </div>
                </div>

              </div>

              {/* Action tools row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-2">
                <button
                  onClick={() => window.print()}
                  className="p-3.5 rounded-2xl border border-slate-100 bg-white hover:border-slate-300 transition-all font-semibold text-xxs text-slate-600 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Printer className="h-4 w-4 text-slate-400" /> Imprimer Ticket
                </button>
                
                <button
                  onClick={() => {
                    setTempSeat(selectedBooking.selectedSeat);
                    setIsChangingSeat(true);
                  }}
                  className="p-3.5 rounded-2xl border border-slate-100 bg-white hover:border-slate-300 transition-all font-semibold text-xxs text-slate-650 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4 text-blue-500" /> Changer Siège
                </button>

                <button
                  className="p-3.5 rounded-2xl border border-slate-100 bg-white hover:border-slate-300 transition-all font-semibold text-xxs text-slate-650 flex items-center justify-center gap-1.5 cursor-pointer"
                  onClick={() => {
                    alert(`Un SMS d'enregistrement VIP a été envoyé sur les coordonnées sécurisées du passager.`);
                  }}
                >
                  <Laptop className="h-4 w-4 text-indigo-505 text-indigo-550" /> S'enregistrer en ligne
                </button>

                <button
                  onClick={() => handleCancelBooking(selectedBooking.bookingId)}
                  className="p-3.5 rounded-2xl border border-rose-100 bg-rose-50/50 hover:bg-rose-50 transition-all font-bold text-xxs text-rose-600 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <X className="h-4 w-4" /> Annuler Flight
                </button>
              </div>

              {/* Changing seat input subpart panel */}
              {isChangingSeat && (
                <div className="bg-slate-550/10 rounded-3xl p-5 border border-slate-100 text-left animate-fade-in space-y-3">
                  <span className="text-xxs font-black uppercase text-slate-400 block tracking-widest">Modification Rapide Place</span>
                  <p className="text-xxs text-slate-500 leading-relaxed md:max-w-md">Entrez la référence de votre nouvelle rangée de siège. Exemple: 04F, 12A, 14C.</p>
                  
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      maxLength={3}
                      value={tempSeat}
                      onChange={(e) => setTempSeat(e.target.value.toUpperCase())}
                      placeholder="Ex: 08C"
                      className="w-24 rounded-2xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-black uppercase text-slate-800 outline-none text-center focus:border-blue-500"
                    />
                    <button
                      onClick={handleSaveSeat}
                      className="rounded-2xl bg-blue-600 hover:bg-blue-700 text-xxs font-black text-white px-5 py-2.5 shadow-sm transition-all cursor-pointer"
                    >
                      Enregistrer
                    </button>
                    <button
                      onClick={() => setIsChangingSeat(false)}
                      className="text-xxs font-bold text-slate-500 hover:text-slate-700"
                    >
                      Annuler
                    </button>
                  </div>
                </div>
              )}

              {/* Additional VIP details card */}
              <div className="rounded-[28px] border border-slate-100 bg-white p-6 text-left">
                <h4 className="text-xs font-black text-slate-800 tracking-tight mb-2 uppercase select-none">Consignes Bagages d'Envol</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-2 text-xxs text-slate-500">
                    <div className="p-1 rounded-lg bg-indigo-50 text-indigo-500 mt-0.5">
                      <ShieldCheck className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <span className="font-extrabold text-slate-750">Bagages enregistrés autorisés </span>
                      <p className="mt-0.5 leading-relaxed">Vous disposez d'un quota de 1 valise (23 kg max) en soute et de 1 bagage à main (12 kg max) incluant un accessoire personnel.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 text-xxs text-slate-500">
                    <div className="p-1 rounded-lg bg-amber-50 text-amber-500 mt-0.5">
                      <ShieldAlert className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <span className="font-extrabold text-slate-750 font-sans">Enregistrement Obligatoire</span>
                      <p className="mt-0.5 leading-relaxed">Le comptoir de dépôt bagages ferme 60 minutes avant l'heure de décollage officielle du vol. Présentez-vous muni de ce passe et d'un passeport valide.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            <div className="rounded-[36px] bg-white border border-dashed border-slate-200 p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
              <Ticket className="h-16 w-16 text-slate-200 stroke-1 mb-4" />
              <h3 className="text-sm font-black text-slate-700 mb-1">Aucune carte d'embarquement sélectionnée</h3>
              <p className="max-w-xs text-xxs text-slate-400">Veuillez sélectionner l'une de vos lignes de vol à gauche pour charger la carte d'embarquement complète, modifier les positions ou annuler le voyage.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
