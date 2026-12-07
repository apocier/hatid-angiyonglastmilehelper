function RouteCard({
  route,
  commuterType,
  isSaved,
  onToggleSave,
  onStartRoute,
  startLabel = "Start Route",
}) {
  const { id, name, via, category, waitTime, baseFare, status, icon } = route;

  const hasDiscount = commuterType === "student" || commuterType === "senior";
  const isTrain = category === "Train";

  // students, seniors, and pwd folks get 50% off mrt-3/lrt-1/lrt-2, and 20% off jeep/bus
  const discountRate = isTrain ? 0.5 : 0.2;
  const finalFare = hasDiscount
    ? (baseFare * (1 - discountRate)).toFixed(2)
    : baseFare.toFixed(2);

  const isAlert = status !== "Normal";

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm hover:border-hatid/40">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${
            isAlert ? "bg-amber-100 text-amber-700" : "bg-hatid/10 text-hatid"
          }`}
        >
          {icon}
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <h4 className="text-sm font-bold text-slate-800">{name}</h4>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
              {category}
            </span>
          </div>
          <p className="text-xs text-slate-500">{via}</p>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px]">
            <span
              className={`rounded-full px-2 py-0.5 font-bold ${
                isAlert
                  ? "bg-red-100 text-red-700"
                  : "bg-emerald-100 text-emerald-700"
              }`}
            >
              {isAlert ? `🌊 ${status}` : `🟢 ${waitTime}`}
            </span>
            <span className="font-semibold text-hatid">
              ₱{finalFare}{" "}
              {hasDiscount && (
                <span className="text-[10px] text-emerald-600">
                  ({isTrain ? "50% off" : "20% off"})
                </span>
              )}
            </span>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 flex-col gap-1.5">
        <button
          type="button"
          onClick={() => onStartRoute(route)}
          className="rounded-xl bg-hatid px-2.5 py-1.5 text-xs font-bold text-white hover:bg-hatid-dark"
        >
          {startLabel}
        </button>
        <button
          type="button"
          onClick={() => onToggleSave(id)}
          className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold ${
            isSaved
              ? "border-hatid bg-hatid text-white"
              : "border-slate-200 bg-slate-50 text-slate-600 hover:border-hatid hover:text-hatid"
          }`}
        >
          {isSaved ? "★ Saved" : "☆ Save"}
        </button>
      </div>
    </div>
  );
}

export default RouteCard;
