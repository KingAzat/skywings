import { useState, useRef } from "react";
import { Sparkles, ArrowRight, Plane, Heart, Star, Sparkle, Calendar, Users, ChevronRight, RefreshCw, Undo2 } from "lucide-react";
import Navbar from "./components/Navbar";
import FlightSearch from "./components/FlightSearch";
import FlightResults from "./components/FlightResults";
import SeatSelector from "./components/SeatSelector";
import CheckoutModal from "./components/CheckoutModal";
import DestinationSection from "./components/DestinationSection";
import StepsSection from "./components/StepsSection";
import BannerPromo from "./components/BannerPromo";
import Footer from "./components/Footer";
import AiPlannerDrawer from "./components/AiPlannerDrawer";

// Lazy Pages Import
import MyBookingsPage, { SavedBooking } from "./components/MyBookingsPage";
import AiPlannerPage from "./components/AiPlannerPage";
import SupportPage from "./components/SupportPage";

import { BookingState, Flight, Destination } from "./types";
import { generateMockFlights, PARTNERS } from "./data";

export default function App() {
  const [activeTab, setActiveTab] = useState<"home" | "planner" | "bookings" | "support">("home");

  const [bookingState, setBookingState] = useState<BookingState>({
    currentStep: "search",
    flightType: "oneWay",
    fromCity: "Paris (PAR)",
    toCity: "Athènes (ATH)",
    departureDate: "",
    passengerCount: 1,
    cabinClass: "economy",
    selectedFlight: null,
    passengerName: "",
    passengerEmail: "",
    passengerPassport: "",
    selectedSeat: null,
    discountCode: "",
    discountValue: 0,
    bookingId: null
  });

  const [flightsList, setFlightsList] = useState<Flight[]>([]);
  const [seatSurcharge, setSeatSurcharge] = useState(0);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiPreDestination, setAiPreDestination] = useState("");

  const resultsSectionRef = useRef<HTMLDivElement>(null);

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSearchFlights = (searchData: Partial<BookingState>) => {
    const from = searchData.fromCity || "Paris (PAR)";
    const to = searchData.toCity || "Athènes (ATH)";
    const date = searchData.departureDate || "";

    const available = generateMockFlights(from, to, date);
    setFlightsList(available);
    
    setBookingState((prev) => ({
      ...prev,
      ...searchData,
      fromCity: from,
      toCity: to,
      selectedFlight: null, // Reset previous progress
      selectedSeat: null,
      currentStep: "results"
    }));
    setSeatSurcharge(0);

    // Smooth scroll down to results after search
    setTimeout(() => {
      resultsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  };

  const handleSelectFlight = (flight: Flight) => {
    setBookingState((prev) => ({
      ...prev,
      selectedFlight: flight,
      currentStep: "seat"
    }));
  };

  const handleSelectSeat = (seatId: string, surcharge: number) => {
    setBookingState((prev) => ({
      ...prev,
      selectedSeat: seatId
    }));
    setSeatSurcharge(surcharge);
  };

  const handleConfirmSeat = () => {
    setBookingState((prev) => ({
      ...prev,
      currentStep: "passenger"
    }));
  };

  const handleBookingComplete = (bookingDetails: Partial<BookingState>) => {
    setBookingState((prev) => {
      const updated = {
        ...prev,
        ...bookingDetails
      };

      // Real integration: append to local storage bookings list
      if (updated.bookingId && updated.selectedFlight) {
        const baseMultiplier = updated.cabinClass === "first" ? 3.5 : updated.cabinClass === "business" ? 2.0 : 1.0;
        const subtotal = Math.round(updated.selectedFlight.price * baseMultiplier) * updated.passengerCount;
        const discountVal = updated.discountValue ? subtotal * updated.discountValue : 0;
        const seatCharge = seatSurcharge * updated.passengerCount;
        const totalPaid = subtotal + seatCharge + Math.round((subtotal + seatCharge) * 0.08) - discountVal;

        const record: SavedBooking = {
          bookingId: updated.bookingId,
          flight: updated.selectedFlight,
          passengerName: updated.passengerName || "Azaria Tiendrebeogo",
          passengerEmail: updated.passengerEmail || "tiendrebeogo@skywings.com",
          passengerPassport: updated.passengerPassport || "FR9948210",
          selectedSeat: updated.selectedSeat || "01A",
          cabinClass: updated.cabinClass,
          bookingDate: updated.departureDate || new Date().toISOString().split("T")[0],
          passengerCount: updated.passengerCount,
          totalPaid: Math.round(totalPaid)
        };

        try {
          const raw = localStorage.getItem("skywings_bookings");
          const arr: SavedBooking[] = raw ? JSON.parse(raw) : [];
          // Avoid duplicating same booking ID
          if (!arr.some(b => b.bookingId === record.bookingId)) {
            const newArr = [record, ...arr];
            localStorage.setItem("skywings_bookings", JSON.stringify(newArr));
          }
        } catch (e) {
          console.error("Failed to append booking to localStorage", e);
        }
      }

      return updated;
    });
  };

  const handleSelectDestination = (dest: Destination) => {
    // Extract formatted city code
    const mockParam = {
      fromCity: "Paris (PAR)",
      toCity: `${dest.location.split(",")[0]} (${dest.location.slice(0, 3).toUpperCase()})`,
      currentStep: "search" as const
    };

    setBookingState((prev) => ({
      ...prev,
      ...mockParam
    }));

    handleScrollToSection("booking-engine");
  };

  const handleOpenAiPlanner = (destName?: string) => {
    if (destName) {
      setAiPreDestination(destName);
    }
    // Switch to planner workspace page for a superior integrated layout!
    setActiveTab("planner");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleResetSearch = () => {
    setBookingState((prev) => ({
      ...prev,
      currentStep: "search",
      selectedFlight: null,
      selectedSeat: null,
      bookingId: null
    }));
    setFlightsList([]);
    setSeatSurcharge(0);
    handleScrollToSection("booking-engine");
  };

  const progressSteps = [
    { key: "results", label: "Sélection" },
    { key: "seat", label: "Sièges" },
    { key: "passenger", label: "Paiement" },
    { key: "ticket", label: "Carte" }
  ];

  return (
    <div className="min-h-screen bg-slate-50/20 font-sans text-slate-800 selection:bg-blue-500 selection:text-white">
      
      {/* Navigation Topbar */}
      <Navbar 
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          // If switching back up, reset stepper gracefully if search completed
          if (tab === "home" && bookingState.currentStep === "ticket") {
            handleResetSearch();
          }
        }}
      />

      {/* Pages Router View switcher */}
      {activeTab === "home" && (
        <div className="animate-fade-in">
          
          {/* Main Hero Banner Layout */}
          <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-white py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              
              {/* Left Hero text and controls */}
              <div className="text-left lg:col-span-6 space-y-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-550/10 border border-blue-550/25 px-3 py-1.5 text-xxs font-extrabold uppercase tracking-widest text-blue-600">
                  <Sparkles className="h-3.5 w-3.5 fill-blue-500 text-blue-500" />
                  Voyager Autrement avec la Technologie
                </span>

                <h1 className="font-display text-4xl font-black tracking-tight text-slate-900 sm:text-5xl md:text-6xl leading-tight">
                  Découvrez la <br className="hidden sm:block"/>
                  Magie du Vol <br className="hidden sm:block"/>
                  en <span className="text-blue-605 text-blue-600">Un Clic</span>
                </h1>

                <p className="max-w-xl text-xs sm:text-sm text-slate-500 font-sans leading-relaxed">
                  Planifiez, personnalisez et réservez des vols d'exception. Configurez votre itinéraire guidé par notre assistant IA hautement qualifié sous l'élégance de Skywings.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => handleScrollToSection("booking-engine")}
                    className="rounded-full bg-blue-600 hover:bg-blue-700 font-sans text-xs font-black tracking-tight text-white px-8 py-4 shadow-lg shadow-blue-200 transition-all flex items-center gap-2 cursor-pointer select-none duration-250"
                  >
                    Réserver mon Billet <ArrowRight className="h-4 w-4" />
                  </button>
                  
                  <button
                    onClick={() => handleOpenAiPlanner()}
                    className="rounded-full border border-slate-200 hover:border-blue-600 hover:bg-blue-50 px-6 py-4 text-xs font-bold text-slate-600 hover:text-blue-605 bg-white transition-all cursor-pointer flex items-center gap-2 select-none"
                  >
                    <Sparkle className="h-4 w-4 text-blue-600 animate-pulse" />
                    Planifier avec l'IA
                  </button>
                </div>

                {/* Micro details: reviews/avatars badge as in mockup */}
                <div className="pt-6 flex items-center gap-4">
                  <div className="flex -space-x-2.5">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256"
                      alt="Avis 1"
                      referrerPolicy="no-referrer"
                      className="h-9 w-9 rounded-full border-2 border-white object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256"
                      alt="Avis 2"
                      referrerPolicy="no-referrer"
                      className="h-9 w-9 rounded-full border-2 border-white object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256"
                      alt="Avis 3"
                      referrerPolicy="no-referrer"
                      className="h-9 w-9 rounded-full border-2 border-white object-cover"
                    />
                  </div>
                  <div className="text-left text-xxs font-semibold text-slate-500 leading-tight">
                    <div className="flex items-center text-amber-500 gap-0.5">
                      <Star className="h-3 w-3 fill-amber-500" />
                      <Star className="h-3 w-3 fill-amber-500" />
                      <Star className="h-3 w-3 fill-amber-500" />
                      <Star className="h-3 w-3 fill-amber-500" />
                      <Star className="h-3 w-3 fill-amber-500" />
                      <span className="text-slate-700 ml-1">4.9/5</span>
                    </div>
                    <span>4,800+ Passagers Heureux ce mois-ci</span>
                  </div>
                </div>
              </div>

              {/* Right Hero Image visual representation as in mock */}
              <div className="relative lg:col-span-6 h-64 sm:h-96 w-full rounded-[48px] overflow-hidden shadow-2xl bg-sky-200/20">
                <img
                  src="/src/assets/images/skywings_hero_plane_1779610699690.png"
                  alt="Vol de prestige Skywings"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover select-none"
                />
              </div>

            </div>
          </section>

          {/* Partners section bar */}
          <section className="bg-white border-y border-slate-100 py-8">
            <div className="mx-auto max-w-7xl px-6 flex flex-wrap items-center justify-center md:justify-between gap-8 md:gap-4">
              <span className="text-xxs font-extrabold uppercase tracking-widest text-slate-400 font-sans">
                Partenaires Certifiés :
              </span>
              <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
                {PARTNERS.map((p) => (
                  <span
                    key={p.name}
                    className="text-sm font-black tracking-tighter text-slate-350 hover:text-slate-600 transition-colors uppercase select-none cursor-default font-display font-bold text-slate-400"
                  >
                    {p.name}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Booking Form Search Section (Anchored via ID) */}
          <section id="booking-engine" className="relative z-20 px-6 pb-12 bg-white">
            <FlightSearch 
              onSearch={handleSearchFlights} 
              initialFromCity={bookingState.fromCity} 
              initialToCity={bookingState.toCity} 
            />
          </section>

          {/* Booking State and Multi-Step Path container */}
          {bookingState.currentStep !== "search" && (
            <section ref={resultsSectionRef} className="mx-auto max-w-5xl px-6 py-12 scroll-mt-24">
              
              {/* Header Reset Option */}
              <div className="mb-8 flex items-center justify-between">
                <button
                  onClick={handleResetSearch}
                  className="flex items-center gap-1.5 rounded-full border border-slate-205 hover:border-slate-300 px-4 py-2 text-xxs font-bold text-slate-500 hover:text-slate-800 transition-all cursor-pointer bg-white animate-fade-in"
                >
                  <Undo2 className="h-3.5 w-3.5" /> Nouvelle Recherche
                </button>

                {/* Stepper Wizard Visual indicator */}
                <div className="flex items-center gap-2 text-xxs font-bold">
                  {progressSteps.map((step, idx) => {
                    const isActive = bookingState.currentStep === step.key || 
                      (step.key === "passenger" && bookingState.currentStep === "checkout");
                    
                    return (
                      <div key={step.key} className="flex items-center gap-2">
                        <span className={`rounded-full px-3 py-1 text-xxs ${
                          isActive 
                            ? "bg-blue-605 bg-blue-600 text-white font-black" 
                            : "bg-slate-100 text-slate-400 font-semibold"
                        }`}>
                          {step.label}
                        </span>
                        {idx < progressSteps.length - 1 && (
                          <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Conditional Steps Screens router */}
              {bookingState.currentStep === "results" && flightsList.length > 0 && (
                <div className="animate-fade-in">
                  <FlightResults 
                    flights={flightsList}
                    selectedFlightId={bookingState.selectedFlight?.id || null}
                    onSelectFlight={handleSelectFlight}
                    cabinClass={bookingState.cabinClass}
                  />
                </div>
              )}

              {bookingState.currentStep === "seat" && bookingState.selectedFlight && (
                <div className="animate-fade-in space-y-6">
                  <div className="bg-slate-50 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs font-semibold text-slate-700 border border-slate-100">
                    <span>Vol choisi : <strong className="text-slate-905 text-slate-900">{bookingState.selectedFlight.airline} ({bookingState.selectedFlight.id})</strong></span>
                    <span>Itinéraire : <strong className="text-slate-905 text-slate-900">{bookingState.selectedFlight.fromCity} ({bookingState.selectedFlight.from}) › {bookingState.selectedFlight.toCity} ({bookingState.selectedFlight.to})</strong></span>
                  </div>
                  
                  <SeatSelector 
                    onSelectSeat={handleSelectSeat}
                    selectedSeatId={bookingState.selectedSeat}
                    cabinClass={bookingState.cabinClass}
                  />

                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      onClick={handleConfirmSeat}
                      disabled={!bookingState.selectedSeat}
                      className="rounded-full bg-blue-600 hover:bg-blue-700 text-xs font-black text-white px-8 py-4 shadow-lg shadow-blue-200 transition-all select-none cursor-pointer disabled:opacity-50"
                    >
                      Confirmer et continuer vers l'embarquement
                    </button>
                  </div>
                </div>
              )}

              {/* Checkout Steps (Passenger inputs, secure credit card, coupon apply and visual Boarding pass generation) */}
              {(bookingState.currentStep === "passenger" || bookingState.currentStep === "ticket") && bookingState.selectedFlight && (
                <div className="animate-fade-in">
                  <CheckoutModal 
                    flight={bookingState.selectedFlight}
                    cabinClass={bookingState.cabinClass}
                    passengerCount={bookingState.passengerCount}
                    seatId={bookingState.selectedSeat}
                    seatSurcharge={seatSurcharge}
                    onBookingComplete={handleBookingComplete}
                    bookingState={bookingState}
                  />
                </div>
              )}

            </section>
          )}

          {/* Destinations browser */}
          <section id="destinations" className="px-6 py-12">
            <DestinationSection onSelectDestination={handleSelectDestination} />
          </section>

          {/* Steps process details */}
          <section className="px-6 py-6 bg-white overflow-hidden">
            <StepsSection onScrollToBooking={() => handleScrollToSection("booking-engine")} />
          </section>

          {/* Specials promotion banner */}
          <section className="px-6 py-12 bg-slate-50/10">
            <BannerPromo onScrollToBooking={() => handleScrollToSection("booking-engine")} />
          </section>

        </div>
      )}

      {/* Pages Router Switch rendering */}
      {activeTab === "planner" && (
        <div className="animate-fade-in bg-white min-h-[600px]">
          <AiPlannerPage />
        </div>
      )}

      {activeTab === "bookings" && (
        <div className="animate-fade-in bg-white min-h-[600px]">
          <MyBookingsPage />
        </div>
      )}

      {activeTab === "support" && (
        <div className="animate-fade-in bg-white min-h-[600px]">
          <SupportPage />
        </div>
      )}

      {/* AI sliding floating widget button (Quick helper anywhere) */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => handleOpenAiPlanner()}
          className="flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 px-5 py-4 text-xs font-black text-white shadow-xl shadow-blue-300 hover:-translate-y-1 transition-all cursor-pointer select-none ring-4 ring-white"
        >
          <Sparkles className="h-4.5 w-4.5 text-white fill-white animate-pulse" />
          <span>Planificateur IA</span>
        </button>
      </div>

      {/* AI planner panel drawer (Quick Drawer accessible anywhere) */}
      <AiPlannerDrawer 
        isOpen={isAiOpen} 
        onClose={() => setIsAiOpen(false)}
        defaultDestination={aiPreDestination || bookingState.toCity.split(" (")[0]}
      />

      {/* Footer minimal section */}
      <Footer />

    </div>
  );
}
