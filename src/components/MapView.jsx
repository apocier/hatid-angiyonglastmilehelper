function MapView({ activeCategory, onCopyShareLink }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#d8e2dc]">
      {/* Simulated City Roads */}
      <div className="absolute left-[22%] top-0 h-full w-7 bg-white shadow-sm"></div>
      <div className="absolute right-[20%] top-0 h-full w-5 bg-white shadow-sm"></div>
      <div className="absolute left-0 top-[30%] h-6 w-full bg-white shadow-sm"></div>
      <div className="absolute left-0 top-[65%] h-8 w-full bg-white shadow-sm"></div>

      {/* Flood Hazard Zone */}
      <div className="absolute left-[22%] top-[30%] z-10 h-28 w-44 rounded-xl border-2 border-dashed border-blue-500 bg-blue-500/20 p-2">
        <span className="inline-block rounded-md bg-blue-600 px-2 py-0.5 text-[11px] font-bold text-white">
          🌊 Baha (Ankle High)
        </span>
        <p className="mt-1 hidden text-[11px] font-semibold text-blue-950 md:block">
          Litex - Manggahan Area
        </p>
      </div>

      {/* User GPS Pin */}
      <div
        title="Your Current GPS Location"
        className="absolute left-[48%] top-[52%] z-20 h-4 w-4 rounded-full border-2 border-white bg-blue-600 shadow-lg"
      ></div>

      {/* Active Filter Pill Overlay */}
      <div className="absolute left-4 top-4 z-20 flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-hatid shadow-md">
        <span>
          🗺️ Showing: {activeCategory === "All" ? "All Transit & Alerts" : activeCategory}
        </span>
      </div>

      {/* Floating Map Legend (Desktop) */}
      <div className="absolute bottom-4 right-4 z-20 hidden w-60 rounded-2xl bg-white p-3.5 text-xs shadow-lg lg:block">
        <div className="mb-2 font-bold text-hatid">Map Legend</div>
        <div className="mb-1.5 flex items-center gap-2 text-slate-700">
          <span className="inline-block h-3 w-3 rounded-full bg-blue-600"></span>
          <span>Your Current GPS</span>
        </div>
        <div className="mb-3 flex items-center gap-2 text-slate-700">
          <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px]">🌊</span>
          <span>Flood Advisory Zone</span>
        </div>
        <button
          type="button"
          onClick={onCopyShareLink}
          className="w-full rounded-xl bg-hatid py-1.5 text-center font-bold text-white hover:bg-hatid-dark"
        >
          🔗 Share Live Location
        </button>
      </div>
    </div>
  );
}

export default MapView;
