import { useState } from "react";
import { Award, Armchair, HelpCircle, CheckCircle } from "lucide-react";

interface SeatSelectorProps {
  onSelectSeat: (seatId: string, surcharge: number) => void;
  selectedSeatId: string | null;
  cabinClass: "economy" | "business" | "first";
}

export default function SeatSelector({ onSelectSeat, selectedSeatId, cabinClass }: SeatSelectorProps) {
  // Mock pre-occupied seats to make it feel authentic
  const occupiedSeats = ["1A", "1D", "3B", "4A", "6C", "7D", "8F", "10A", "10E", "12B", "14D", "15A"];

  const firstClassRows = [1, 2];
  const businessRows = [3, 4, 5];
  const economyRows = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

  const cols2x2 = ["A", "B", "C", "D"];
  const cols3x3 = ["A", "B", "C", "D", "E", "F"];

  const getSeatPremium = (rowNum: number, seatLetter: string) => {
    if (firstClassRows.includes(rowNum)) return 150;
    if (businessRows.includes(rowNum)) return 80;
    if (rowNum === 10) return 25; // Emergency exit rows with extra legroom
    return 0;
  };

  const [hoveredSeat, setHoveredSeat] = useState<{ id: string; surcharge: number } | null>(null);

  const handleSeatClick = (seatId: string, rowNum: number, seatLetter: string) => {
    if (occupiedSeats.includes(seatId)) return;
    const surcharge = getSeatPremium(rowNum, seatLetter);
    onSelectSeat(seatId, surcharge);
  };

  const renderSeat = (rowNum: number, seatLetter: string) => {
    const seatId = `${rowNum}${seatLetter}`;
    const sSurch = getSeatPremium(rowNum, seatLetter);
    const isOccupied = occupiedSeats.includes(seatId);
    const isSelected = selectedSeatId === seatId;

    let seatBg = "border-slate-200 bg-slate-50 text-slate-400 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600";
    if (isOccupied) {
      seatBg = "border-slate-100 bg-slate-100 text-slate-300 pointer-events-none";
    } else if (isSelected) {
      seatBg = "border-blue-500 bg-blue-600 text-white shadow shadow-blue-200";
    } else if (firstClassRows.includes(rowNum)) {
      seatBg = "border-amber-200 bg-amber-50/50 text-amber-600 hover:bg-amber-100";
    } else if (businessRows.includes(rowNum)) {
      seatBg = "border-indigo-200 bg-indigo-50/50 text-indigo-600 hover:bg-indigo-100";
    }

    return (
      <button
        key={seatId}
        type="button"
        disabled={isOccupied}
        onClick={() => handleSeatClick(seatId, rowNum, seatLetter)}
        onMouseEnter={() => !isOccupied && setHoveredSeat({ id: seatId, surcharge: sSurch })}
        onMouseLeave={() => setHoveredSeat(null)}
        className={`flex h-10 w-10 items-center justify-center rounded-xl border text-xxs font-extrabold transition-all cursor-pointer ${seatBg}`}
      >
        {isOccupied ? "✕" : seatLetter}
      </button>
    );
  };

  return (
    <div className="mx-auto w-full max-w-2xl rounded-3xl border border-slate-100 bg-white p-6 shadow-md shadow-slate-50/50">
      <div className="mb-6 text-center">
        <h3 className="text-lg font-bold text-slate-900">Plan de Cabine interactif</h3>
        <p className="text-xs text-slate-500">Choisissez votre siège préféré sur ce vol</p>
      </div>

      {/* Legend */}
      <div className="mb-8 flex flex-wrap items-center justify-center gap-6 rounded-2xl bg-slate-50 p-4 text-xs font-semibold text-slate-600">
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-lg border border-slate-200 bg-white" />
          <span>Disponible</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-lg border border-amber-200 bg-amber-50 text-amber-600 flex items-center justify-center text-[9px] font-extrabold">⭐️</div>
          <span>Première (Suppl.)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-lg bg-indigo-50 border-indigo-200 text-indigo-600 flex items-center justify-center text-[9px] font-extrabold">💼</div>
          <span>Affaire (Suppl.)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-lg bg-blue-600 border-blue-500" />
          <span>Sélectionné</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-lg bg-slate-100 text-slate-300 flex items-center justify-center text-[9px]">✕</div>
          <span>Réservé</span>
        </div>
      </div>

      {/* Plane fuselage layout container */}
      <div className="relative mx-auto max-w-sm rounded-[100px_100px_40px_40px] border-4 border-slate-200 bg-slate-50 px-6 py-12 shadow-inner">
        
        {/* Plane nose accent */}
        <div className="absolute -top-6 left-1/2 h-12 w-24 -translate-x-1/2 rounded-full border-4 border-b-0 border-slate-250 bg-slate-100" />
        
        {/* Cockpit representation */}
        <div className="mb-8 flex justify-center gap-2 opacity-60">
          <div className="h-4 w-10 -rotate-12 rounded bg-slate-300" />
          <div className="h-4 w-10 rotate-12 rounded bg-slate-300" />
        </div>

        {/* Rows of seats container */}
        <div className="space-y-4">
          
          {/* First Class Cabin Section */}
          <div className="border-b border-dashed border-slate-200 pb-4">
            <span className="mb-3 block text-center text-[9px] font-extrabold uppercase tracking-widest text-amber-500">Première Classe</span>
            <div className="space-y-2">
              {firstClassRows.map((row) => (
                <div key={row} className="flex items-center justify-between">
                  <span className="w-5 text-right text-xxs font-bold text-slate-400">{row}</span>
                  <div className="flex gap-2.5">
                    {renderSeat(row, "A")}
                    {renderSeat(row, "B")}
                  </div>
                  {/* Space representing the corridor corridor */}
                  <div className="w-8" />
                  <div className="flex gap-2.5">
                    {renderSeat(row, "C")}
                    {renderSeat(row, "D")}
                  </div>
                  <span className="w-5 text-left text-xxs font-bold text-slate-400">{row}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Business Class Cabin Section */}
          <div className="border-b border-dashed border-slate-200 pb-4">
            <span className="mb-3 block text-center text-[9px] font-extrabold uppercase tracking-widest text-indigo-500">Classe Affaires</span>
            <div className="space-y-2">
              {businessRows.map((row) => (
                <div key={row} className="flex items-center justify-between">
                  <span className="w-5 text-right text-xxs font-bold text-slate-400">{row}</span>
                  <div className="flex gap-2.5">
                    {renderSeat(row, "A")}
                    {renderSeat(row, "B")}
                  </div>
                  <div className="w-8" />
                  <div className="flex gap-2.5">
                    {renderSeat(row, "C")}
                    {renderSeat(row, "D")}
                  </div>
                  <span className="w-5 text-left text-xxs font-bold text-slate-400">{row}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Economy Class Cabin Section */}
          <div>
            <span className="mb-3 block text-center text-[9px] font-extrabold uppercase tracking-widest text-slate-400">Classe Économique</span>
            <div className="space-y-2.5">
              {economyRows.map((row) => (
                <div key={row} className="flex items-center justify-between">
                  <span className="w-5 text-right text-xxs font-bold text-slate-400">{row}</span>
                  <div className="flex gap-1.5">
                    {renderSeat(row, "A")}
                    {renderSeat(row, "B")}
                    {renderSeat(row, "C")}
                  </div>
                  <div className="w-6" />
                  <div className="flex gap-1.5">
                    {renderSeat(row, "D")}
                    {renderSeat(row, "E")}
                    {renderSeat(row, "F")}
                  </div>
                  <span className="w-5 text-left text-xxs font-bold text-slate-400">{row}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Live Seat Selector pricing indicator */}
      <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row">
        <div>
          {selectedSeatId ? (
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-emerald-500" />
              <div>
                <p className="text-xs font-semibold text-slate-500">Siège choisi</p>
                <p className="text-sm font-bold text-slate-800">
                  {selectedSeatId} (Surcharge de : +
                  {getSeatPremium(parseInt(selectedSeatId), selectedSeatId.replace(/[0-9]/g, ""))} €)
                </p>
              </div>
            </div>
          ) : hoveredSeat ? (
            <div>
              <p className="text-xs text-slate-400">Siège {hoveredSeat.id}</p>
              <p className="text-xs font-semibold text-slate-600">Surcharge: +{hoveredSeat.surcharge} €</p>
            </div>
          ) : (
            <p className="text-xs italic text-slate-400">Survolez un siège ou cliquez pour le choisir</p>
          )}
        </div>
      </div>
    </div>
  );
}
