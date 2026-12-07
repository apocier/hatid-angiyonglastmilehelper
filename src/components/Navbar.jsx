import { useState } from "react";

function Navbar({
  activeCategory,
  onSelectCategory,
  onOpenProfile,
  onOpenFareMatrix,
  onLogout,
  commuterName,
  commuterAvatar
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Live Map", value: "All", icon: "🗺️" },
    { label: "Jeep Routes", value: "Jeep", icon: "🚌" },
    { label: "City Buses", value: "Bus", icon: "🚍" },
    { label: "Train Lines", value: "Train", icon: "🚆" },
    { label: "Alert Map", value: "Alerts", icon: "⚠️" }
  ];

  function handleMenuClick(val) {
    onSelectCategory(val);
    setMenuOpen(false);
  }

  return (
    <nav className="sticky top-0 z-40 bg-hatid text-white shadow-md">
      <div className="mx-auto flex h-16 max-w-full items-center justify-between px-4 lg:px-6">
        <button
          type="button"
          onClick={() => handleMenuClick("All")}
          className="flex items-center gap-2 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-base text-hatid shadow-sm">
            📍
          </span>
          <span className="text-xl font-extrabold tracking-tight">hatid</span>
          <span className="hidden rounded bg-hatid-orange px-2 py-0.5 text-[10px] font-bold text-slate-950 sm:inline-block">
            Commute Companion
          </span>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => handleMenuClick(item.value)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${
                activeCategory === item.value
                  ? "bg-white/20 font-bold text-white"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onOpenFareMatrix}
            className="rounded-full px-3.5 py-1.5 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white"
          >
            🧮 Fare Matrix
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenProfile}
            className="flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20"
          >
            <span>{commuterAvatar}</span>
            <span className="hidden sm:inline">{commuterName}</span>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="hidden rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold text-white/90 hover:bg-red-500/80 sm:inline-block"
          >
            Logout
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-white hover:bg-white/10 lg:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/15 bg-hatid-dark px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => handleMenuClick(item.value)}
                className={`flex items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium ${
                  activeCategory === item.value
                    ? "bg-white/20 font-bold text-white"
                    : "text-white/80 hover:bg-white/10"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenFareMatrix();
              }}
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-white/80 hover:bg-white/10"
            >
              <span>🧮</span>
              <span>Fare Matrix</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onLogout();
              }}
              className="mt-1 flex items-center gap-2 rounded-xl bg-red-500/20 px-3 py-2 text-left text-sm font-bold text-red-200 hover:bg-red-500/30"
            >
              <span>🚪</span>
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
