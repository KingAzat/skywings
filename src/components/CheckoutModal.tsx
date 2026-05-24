import { useState, FormEvent } from "react";
import { CreditCard, Ticket, Percent, ArrowRight, ShieldCheck, Printer, Download, User, Mail, FileText } from "lucide-react";
import { Flight, BookingState } from "../types";

interface CheckoutModalProps {
  flight: Flight;
  cabinClass: "economy" | "business" | "first";
  passengerCount: number;
  seatId: string | null;
  seatSurcharge: number;
  onBookingComplete: (bookingDetails: Partial<BookingState>) => void;
  bookingState: BookingState;
}

export default function CheckoutModal({
  flight,
  cabinClass,
  passengerCount,
  seatId,
  seatSurcharge,
  onBookingComplete,
  bookingState
}: CheckoutModalProps) {
  // Input states
  const [passengerName, setPassengerName] = useState(bookingState.passengerName || "");
  const [passengerEmail, setPassengerEmail] = useState(bookingState.passengerEmail || "");
  const [passengerPassport, setPassengerPassport] = useState(bookingState.passengerPassport || "");
  
  // Card states
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  // Coupon promo state
  const [couponCode, setCouponCode] = useState(bookingState.discountCode || "");
  const [couponApplied, setCouponApplied] = useState(bookingState.discountValue > 0);
  const [discountPercent, setDiscountPercent] = useState(bookingState.discountValue || 0);
  const [couponError, setCouponError] = useState("");

  const [loading, setLoading] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<"billing" | "ticket">("billing");
  const [generatedBookingId, setGeneratedBookingId] = useState("");

  // Fare calculations
  const getMultiplier = () => {
    if (cabinClass === "first") return 3.5;
    if (cabinClass === "business") return 2.0;
    return 1.0;
  };

  const basePricePerTicket = Math.round(flight.price * getMultiplier());
  const ticketsSubtotal = basePricePerTicket * passengerCount;
  const surchargeTotal = seatSurcharge * passengerCount;
  
  const discountAmount = couponApplied ? Math.round(ticketsSubtotal * discountPercent) : 0;
  const taxesAndFees = Math.round((ticketsSubtotal + surchargeTotal) * 0.08); // 8% flat taxes
  const totalAmount = ticketsSubtotal + surchargeTotal + taxesAndFees - discountAmount;

  const handleApplyCoupon = () => {
    setCouponError("");
    if (couponCode.trim().toUpperCase() === "SKYWINGS20") {
      setCouponApplied(true);
      setDiscountPercent(0.20); // 20% discount
      setCouponError("");
    } else {
      setCouponError("Code promo invalide ! Essayez SKYWINGS20");
      setCouponApplied(false);
      setDiscountPercent(0);
    }
  };

  const handlePaySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!passengerName || !passengerEmail || !passengerPassport) {
      alert("Veuillez remplir toutes les informations passager.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const newBookingId = `SW-${Math.floor(100000 + Math.random() * 900000)}`;
      setGeneratedBookingId(newBookingId);
      setCheckoutStep("ticket");
      onBookingComplete({
        passengerName,
        passengerEmail,
        passengerPassport,
        discountCode: couponApplied ? "SKYWINGS20" : "",
        discountValue: discountPercent,
        bookingId: newBookingId,
        currentStep: "ticket"
      });
    }, 2000); // Simulated security check
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      {checkoutStep === "billing" ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Left Panel: Passenger Details & Billing */}
          <div className="space-y-6 lg:col-span-7">
            
            {/* Passenger Info Form */}
            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-slate-900 md:text-lg">
                <User className="h-5 w-5 text-blue-600" /> Information Passager Principal
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-xxs font-bold uppercase tracking-wider text-slate-400">Nom Complet (Identique Passeport)</label>
                  <div className="flex items-center rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3 focus-within:border-blue-500 focus-within:bg-white transition-all">
                    <User className="mr-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                      required
                      placeholder="M. Azaria Tiendrebeogo"
                      className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xxs font-bold uppercase tracking-wider text-slate-400 font-sans">Adresse Email</label>
                    <div className="flex items-center rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3 focus-within:border-blue-500 focus-within:bg-white transition-all">
                      <Mail className="mr-3 h-4 w-4 text-slate-400" />
                      <input
                        type="email"
                        value={passengerEmail}
                        onChange={(e) => setPassengerEmail(e.target.value)}
                        required
                        placeholder="nom@exemple.com"
                        className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xxs font-bold uppercase tracking-wider text-slate-400 font-sans">Numéro de Passeport</label>
                    <div className="flex items-center rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3 focus-within:border-blue-500 focus-within:bg-white transition-all">
                      <FileText className="mr-3 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={passengerPassport}
                        onChange={(e) => setPassengerPassport(e.target.value)}
                        required
                        placeholder="A12345678"
                        className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Payment details */}
            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-slate-900 md:text-lg">
                <CreditCard className="h-5 w-5 text-blue-600" /> Paiement Sécurisé de Voyage
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-xxs font-bold uppercase tracking-wider text-slate-400 font-sans">Numéro de Carte de Crédit</label>
                  <div className="flex items-center rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3 focus-within:border-blue-500 focus-within:bg-white transition-all">
                    <CreditCard className="mr-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                      required
                      placeholder="4000 1234 5678 9010"
                      className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-xxs font-bold uppercase tracking-wider text-slate-400 font-sans">Date d'expiration</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value.slice(0, 5))}
                      required
                      placeholder="MM/AA"
                      className="w-full rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3 text-sm font-semibold text-slate-800 outline-none focus:border-blue-500 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xxs font-bold uppercase tracking-wider text-slate-400 font-sans">CVV / CVC</label>
                    <input
                      type="password"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                      required
                      placeholder="123"
                      className="w-full rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3 text-sm font-semibold text-slate-800 outline-none focus:border-blue-500 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xxs text-slate-400">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <span>Vos données de paiement sont cryptées de bout en bout sous les normes de sécurité PCI-DSS de Skywings.</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Panel: Receipt summary */}
          <div className="space-y-6 lg:col-span-5">
            
            <div className="rounded-3xl border border-slate-100 bg-slate-50 p-6">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500 font-sans">Détails du paiement</h3>
              
              <div className="mb-6 rounded-2xl bg-white p-4 shadow-sm">
                <span className="text-xxs font-bold text-slate-400 uppercase">Vol sélectionné</span>
                <p className="text-sm font-bold text-slate-800 leading-tight">{flight.airline} ({flight.id})</p>
                <div className="mt-2 flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span>{flight.fromCity} › {flight.toCity}</span>
                  <span>{flight.departureTime}</span>
                </div>
                <div className="mt-1 flex items-center justify-between text-xxs text-slate-400">
                  <span className="capitalize">{cabinClass} Class</span>
                  <span>{passengerCount} Voyageur{passengerCount > 1 ? "s" : ""}</span>
                </div>
                {seatId && (
                  <div className="mt-2 border-t border-slate-50 pt-2 flex items-center justify-between text-xxs text-blue-600 font-bold">
                    <span>Siège sélectionné : {seatId}</span>
                    <span>Surcharge incluse</span>
                  </div>
                )}
              </div>

              {/* Coupon Code Section */}
              <div className="mb-6">
                <label className="mb-1 block text-xxs font-bold uppercase tracking-wider text-slate-400">Code Coupon</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Saisissez SKYWINGS20"
                    disabled={couponApplied}
                    className="w-full rounded-2xl border border-slate-150 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 outline-none focus:border-blue-500 uppercase disabled:bg-slate-100 disabled:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    disabled={couponApplied || !couponCode}
                    className="rounded-2xl bg-slate-900 px-4 text-xs font-extrabold text-white transition-all hover:bg-slate-800 disabled:opacity-55"
                  >
                    Appliquer
                  </button>
                </div>
                {couponApplied && (
                  <span className="mt-1.5 flex items-center gap-1 text-xxs font-bold text-emerald-600">
                    <Percent className="h-3 w-3" /> Coupon de 20% déduit avec succès !
                  </span>
                )}
                {couponError && (
                  <span className="mt-1.5 block text-xxs font-medium text-rose-500">
                    {couponError}
                  </span>
                )}
              </div>

              {/* Math list */}
              <div className="space-y-2 border-b border-slate-200 pb-4 text-xs font-semibold text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Billets ({passengerCount}x)</span>
                  <span>{ticketsSubtotal} €</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Surcharge de siège</span>
                  <span>{surchargeTotal} €</span>
                </div>
                {couponApplied && (
                  <div className="flex items-center justify-between text-emerald-600">
                    <span>Remise de 20% coupon</span>
                    <span>-{discountAmount} €</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span>Frais de réservation & taxes</span>
                  <span>{taxesAndFees} €</span>
                </div>
              </div>

              {/* Total block */}
              <div className="pt-4">
                <div className="flex items-end justify-between">
                  <span className="text-sm font-bold text-slate-800">Montant Total</span>
                  <span className="text-2xl font-black text-slate-900 leading-none">{totalAmount} €</span>
                </div>
              </div>

              {/* Button pay */}
              <button
                type="button"
                onClick={handlePaySubmit}
                disabled={loading}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-4 text-sm font-black uppercase text-white shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all select-none cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <span className="flex items-center gap-2 animate-pulse">
                    Vérification bancaire...
                  </span>
                ) : (
                  <>
                    Payer {totalAmount} € <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

            </div>

          </div>

        </div>
      ) : (
        /* Step Ticket: Pure gorgeous downloadable boarding pass output! */
        <div className="mx-auto max-w-2xl text-center">
          
          <div className="mb-6 rounded-2xl bg-emerald-50 p-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 animate-bounce">
            <ShieldCheck className="h-5 w-5" /> Votre réservation a été validée avec succès !
          </div>
          
          <h3 className="text-xl font-bold text-slate-900 mb-1">Votre Boarding Pass Skywings</h3>
          <p className="text-xs text-slate-500 mb-8">Veuillez sauvegarder ou imprimer votre titre de transport officiel ci-dessous</p>

          {/* Majestic Boarding Pass Ticket layout */}
          <div id="skywings-ticket" className="mx-auto rounded-[32px] border border-slate-200 bg-white overflow-hidden shadow-2xl relative">
            
            {/* Round notches on the side representing paper perforation */}
            <div className="absolute left-0 top-1/2 -mt-4 h-8 w-4 -translate-x-1/2 rounded-full bg-slate-50 border border-slate-200" />
            <div className="absolute right-0 top-1/2 -mt-4 h-8 w-4 translate-x-1/2 rounded-full bg-slate-50 border border-slate-200" />

            {/* Boarding Pass Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-5 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-sans text-lg font-black tracking-tight uppercase">skywings</span>
              </div>
              <span className="rounded bg-white/20 px-3 py-1 text-xxs font-black tracking-widest uppercase">CARTE D'EMBARQUEMENT</span>
            </div>

            {/* Main Flight Path layout */}
            <div className="px-8 py-6 border-b border-dashed border-slate-100 flex items-center justify-between bg-slate-50/40">
              <div className="text-left">
                <span className="text-2xl font-black text-slate-800">{flight.from}</span>
                <p className="text-xxs font-semibold text-slate-400 capitalize">{flight.fromCity}</p>
              </div>

              {/* Center icon flow line */}
              <div className="flex flex-col items-center flex-1 px-4">
                <span className="text-[10px] font-bold text-blue-600 mb-1">Vol Direct {flight.id}</span>
                <div className="relative w-full flex items-center">
                  <div className="h-[2px] w-full bg-slate-200" />
                  <div className="absolute left-1/2 -translate-x-1/2 bg-white px-2">
                    <span className="text-[12px] rotate-45 inline-block text-blue-600 select-none">✈️</span>
                  </div>
                </div>
                <span className="text-[9px] text-slate-400 mt-1">Durée : {flight.duration}</span>
              </div>

              <div className="text-right">
                <span className="text-2xl font-black text-slate-800">{flight.to}</span>
                <p className="text-xxs font-semibold text-slate-400 capitalize">{flight.toCity}</p>
              </div>
            </div>

            {/* Passenger Info Grid */}
            <div className="px-8 py-6 grid grid-cols-2 gap-y-4 gap-x-6 text-left text-xs bg-white">
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Passager</span>
                <span className="font-extrabold text-slate-800">{passengerName}</span>
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Classe</span>
                <span className="font-extrabold text-slate-800 uppercase capitalize">{cabinClass}</span>
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Départ National</span>
                <span className="font-extrabold text-slate-800">{flight.departureTime}</span>
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Numéro Passeport</span>
                <span className="font-extrabold text-slate-800 uppercase">{passengerPassport}</span>
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Siège assigné</span>
                <span className="font-extrabold text-blue-600 text-sm">{seatId || "12B"}</span>
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block font-sans">Code Réservation</span>
                <span className="font-extrabold text-slate-800 uppercase">{generatedBookingId}</span>
              </div>
            </div>

            {/* Perforated design line + Barcode simulation */}
            <div className="bg-slate-50 px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
              {/* Fake barcode bars layout */}
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Référence bagages automatisée</span>
                <div className="flex h-12 gap-0.5 mt-1 bg-white p-1 rounded border border-slate-100 items-stretch">
                  <div className="w-1.5 bg-slate-800" />
                  <div className="w-0.5 bg-slate-800" />
                  <div className="w-1.5 bg-slate-800" />
                  <div className="w-0.5 bg-slate-800" />
                  <div className="w-1 bg-slate-800" />
                  <div className="w-1.5 bg-slate-800" />
                  <div className="w-0.5 bg-slate-800" />
                  <div className="w-1.5 bg-slate-800" />
                  <div className="w-1.5 bg-slate-800" />
                  <div className="w-0.5 bg-slate-800" />
                  <div className="w-1 bg-slate-800" />
                  <div className="w-0.5 bg-slate-800" />
                  <div className="w-1.5 bg-slate-800" />
                  <div className="w-0.5 bg-slate-800" />
                  <div className="w-1 bg-slate-800" />
                  <div className="w-1.5 bg-slate-800" />
                  <div className="w-0.5 bg-slate-800" />
                  <div className="w-1 bg-slate-800" />
                </div>
                <span className="text-[8px] font-mono text-slate-400 mt-1 select-all">{generatedBookingId}-8471-SKY</span>
              </div>

              <div className="text-center sm:text-right flex flex-col justify-center">
                <span className="text-[8px] font-black tracking-widest text-slate-400 uppercase">Aéroport d'embarquement</span>
                <span className="font-extrabold text-slate-800 uppercase">Porte d'embarquement : G-24</span>
                <span className="text-xxs text-blue-600 font-bold mt-1">E-Ticket validé par Skywings</span>
              </div>
            </div>

          </div>

          {/* Call to print actions */}
          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-slate-800 transition-all hover:bg-slate-50 cursor-pointer shadow-sm"
            >
              <Printer className="h-4 w-4" /> Imprimer le billet
            </button>
            <button
              onClick={() => alert("Billet enregistré localement avec succès !")}
              className="flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-xs font-bold text-white transition-all hover:bg-slate-800 cursor-pointer shadow-sm"
            >
              <Download className="h-4 w-4" /> Sauvegarder PDF
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
