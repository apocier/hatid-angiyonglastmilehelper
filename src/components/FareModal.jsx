import { useState } from "react";
import { FARE_MATRIX, RAIL_LINES } from "../data/commuteData";

function FareModal({ isOpen, onClose, commuterType }) {
  const [tab, setTab] = useState("road");
  const [distanceKm, setDistanceKm] = useState(5);

  const [selectedLine, setSelectedLine] = useState("MRT-3");
  const [originIndex, setOriginIndex] = useState(1);
  const [destIndex, setDestIndex] = useState(11);

  if (!isOpen) {
    return null;
  }

  const hasDiscount = commuterType === "student" || commuterType === "senior";

  // figuring out jeepney (first 4 km) and bus (first 5 km) fares
  function calculateRoadFare(item) {
    const extraKm = distanceKm > item.baseKm ? distanceKm - item.baseKm : 0;
    const total = item.regular + extraKm * item.succeeding;
    return hasDiscount ? (total * 0.8).toFixed(2) : total.toFixed(2);
  }

  // looking up the rail fare between stations for mrt-3, lrt-1, or lrt-2
  function handleLineChange(lineName) {
    setSelectedLine(lineName);
    setOriginIndex(0);
    setDestIndex(4);
  }

  const currentLine = RAIL_LINES[selectedLine];
  const baseRailFare = currentLine.fares[originIndex][destIndex];
  // students, seniors, and pwd folks get 50% off mrt-3/lrt-1/lrt-2, and 20% off jeep/bus
  const finalRailFare = hasDiscount
    ? (baseRailFare * 0.5).toFixed(2)
    : baseRailFare.toFixed(2);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-lg font-extrabold text-hatid">Official Fare Matrix</h3>
            <p className="text-xs text-slate-500">
              Active Mode:{" "}
              <span className="font-bold text-hatid">
                {hasDiscount
                  ? "Discounted (20% Jeep/Bus • 50% MRT/LRT)"
                  : "Regular Passenger"}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            ✕
          </button>
        </div>

        {/* let folks switch between jeep/bus and mrt/lrt */}
        <div className="mb-4 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setTab("road")}
            className={`rounded-xl py-2 text-xs font-bold ${
              tab === "road"
                ? "bg-hatid text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            🚌 Jeepney & City Bus
          </button>
          <button
            type="button"
            onClick={() => setTab("rail")}
            className={`rounded-xl py-2 text-xs font-bold ${
              tab === "rail"
                ? "bg-hatid text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            🚆 MRT-3 / LRT-1 / LRT-2
          </button>
        </div>

        {tab === "road" ? (
          <div>
            <div className="mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Trip Distance:</span>
                <span className="rounded-full bg-hatid px-2.5 py-0.5 text-white">
                  {distanceKm} km
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                value={distanceKm}
                onChange={(e) => setDistanceKm(Number(e.target.value))}
                className="w-full cursor-pointer accent-hatid"
              />
              <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                <span>1 km</span>
                <span>4 km (Jeep Min)</span>
                <span>5 km (Bus Min)</span>
                <span>20 km</span>
              </div>
            </div>

            <div className="space-y-2">
              {FARE_MATRIX.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 p-3"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-800">{item.mode}</div>
                    <div className="text-[11px] text-slate-500">
                      {item.baseLabel}: ₱{item.regular.toFixed(2)} (+₱
                      {item.succeeding.toFixed(2)}/km)
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-black text-hatid">
                      ₱{calculateRoadFare(item)}
                    </div>
                    {hasDiscount && (
                      <div className="text-[10px] font-semibold text-emerald-600">
                        20% Off
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* train line picker */}
            <div className="flex gap-2">
              {Object.keys(RAIL_LINES).map((lineKey) => (
                <button
                  key={lineKey}
                  type="button"
                  onClick={() => handleLineChange(lineKey)}
                  className={`flex-1 rounded-xl border py-2 text-xs font-bold ${
                    selectedLine === lineKey
                      ? "border-hatid bg-hatid text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {lineKey}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
              <div className="text-xs font-bold text-hatid">
                {currentLine.label}
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">
                  Origin Station (Sakay)
                </label>
                <select
                  value={originIndex}
                  onChange={(e) => setOriginIndex(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                >
                  {currentLine.stations.map((station, idx) => (
                    <option key={station} value={idx}>
                      {station}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">
                  Destination Station (Baba)
                </label>
                <select
                  value={destIndex}
                  onChange={(e) => setDestIndex(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                >
                  {currentLine.stations.map((station, idx) => (
                    <option key={station} value={idx}>
                      {station}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-white p-3.5 border border-slate-200">
                <div>
                  <div className="text-xs font-bold text-slate-700">
                    {currentLine.stations[originIndex]} →{" "}
                    {currentLine.stations[destIndex]}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Stored Value Base Fare: ₱{baseRailFare.toFixed(2)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-black text-hatid">
                    ₱{finalRailFare}
                  </div>
                  {hasDiscount && (
                    <div className="text-[10px] font-bold text-emerald-600">
                      50% Student / Senior / PWD Off
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-xl bg-hatid py-2.5 text-sm font-bold text-white hover:bg-hatid-dark"
        >
          Close Fare Matrix
        </button>
      </div>
    </div>
  );
}

export default FareModal;
