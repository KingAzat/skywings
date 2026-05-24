import { Plane, Sparkles, Navigation, Menu, X, Ticket, Laptop } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: "home" | "planner" | "bookings" | "support") => void;
  onScrollToBooking?: () => void;
}

export default function Navbar({ activeTab, onTabChange, onScrollToBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Accueil", icon: Navigation },
    { id: "planner", label: "Planificateur IA", icon: Sparkles },
    { id: "bookings", label: "Mes Réf / Billets", icon: Ticket },
    { id: "support", label: "Support & Aide", icon: Laptop }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        
        {/* Brand Logo with dynamic custom image created via generate_image */}
        <div 
          onClick={() => {
            onTabChange("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex cursor-pointer items-center gap-2"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-slate-200 shadow-sm p-1 transition-transform hover:scale-105 duration-300">
            <img
              src="/src/assets/images/skywings_logo_new_1779612465647.png"
              alt="Skywings Emblem Logo"
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain rounded-xl"
            />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-slate-950 uppercase">
            sky<span className="text-blue-600 font-black">wings</span>
          </span>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1.5 p-1 bg-slate-100 rounded-full border border-slate-200">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button 
                key={item.id}
                onClick={() => {
                  onTabChange(item.id as any);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`flex items-center gap-1.5 rounded-full px-4.5 py-2.5 text-xs font-bold transition-all cursor-pointer select-none ${
                  isActive 
                    ? "bg-white text-blue-600 shadow-sm font-black scale-[1.03]" 
                    : "text-slate-550 hover:text-slate-900 text-slate-500"
                }`}
              >
                {item.id === "planner" && <Sparkles className="h-3.5 w-3.5 text-blue-500 fill-blue-500 animate-pulse" />}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right side desk CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => {
              onTabChange("home");
              setTimeout(() => {
                const searchEl = document.getElementById("booking-engine");
                if (searchEl) {
                  searchEl.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }, 100);
            }}
            className="rounded-full bg-blue-650 font-sans text-xs font-black tracking-tight text-white bg-blue-600 px-6 py-3 hover:bg-blue-700 transition-all shadow-md shadow-blue-200 select-none cursor-pointer"
          >
            Réservez mon Envol
          </button>
        </div>

        {/* Mobile menu action selector */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-xl border border-slate-100 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer menu list drops */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white shadow-xl animate-fade-in text-left">
          <div className="px-6 py-4 space-y-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id as any);
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`w-full text-left px-5 py-4 rounded-2xl text-xs font-black block transition-all ${
                    isActive
                      ? "bg-blue-50 text-blue-600 shadow-sm"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-2">
              <button
                onClick={() => {
                  onTabChange("home");
                  setMobileMenuOpen(false);
                  setTimeout(() => {
                    const searchEl = document.getElementById("booking-engine");
                    if (searchEl) {
                      searchEl.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }, 150);
                }}
                className="w-full text-center py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-xs font-black shadow-md shadow-blue-100"
              >
                Réserver Vol Direct
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
