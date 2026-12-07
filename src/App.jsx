import { useState } from "react";
import { INITIAL_ROUTES } from "./data/commuteData";
import SplashScreen from "./components/SplashScreen";
import LoginScreen from "./components/LoginScreen";
import Navbar from "./components/Navbar";
import RouteCard from "./components/RouteCard";
import LiveTracker from "./components/LiveTracker";
import AddRouteForm from "./components/AddRouteForm";
import MapView from "./components/MapView";
import ProfileModal from "./components/ProfileModal";
import FareModal from "./components/FareModal";

function App() {
  // splash -> login -> dashboard, that is the screen flow
  const [screen, setScreen] = useState("splash");

  // route stuff and filters for the dashboard
  const [routes, setRoutes] = useState(INITIAL_ROUTES);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [savedIds, setSavedIds] = useState([1]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState(null);

  // controls whether the mobile bottom sheet is tucked away
  const [drawerMinimized, setDrawerMinimized] = useState(false);

  // commuter profile stuff (juan is the sample student)
  const [commuterName, setCommuterName] = useState("Juan");
  const [commuterContact, setCommuterContact] = useState("0917-123-4567");
  const [commuterType, setCommuterType] = useState("student");
  const [commuterAvatar, setCommuterAvatar] = useState("🧑‍🎓");

  // modals and the little toast notification
  const [profileOpen, setProfileOpen] = useState(false);
  const [fareOpen, setFareOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const categories = ["All", "Jeep", "Bus", "Train", "Alerts"];

  function showToast(msg) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage("");
    }, 2500);
  }

  function handleLogin(userData) {
    setCommuterName(userData.name);
    setCommuterContact(userData.contact);
    setCommuterType(userData.commuterType);
    setCommuterAvatar(userData.avatar);
    setScreen("dashboard");
    showToast("Maligayang pagdating, " + userData.name + "!");
  }

  function handleLogout() {
    setSelectedRoute(null);
    setScreen("login");
  }

  function handleToggleSave(routeId) {
    if (savedIds.includes(routeId)) {
      setSavedIds(savedIds.filter((id) => id !== routeId));
    } else {
      setSavedIds([...savedIds, routeId]);
    }
  }

  function handleAddRoute(newRoute) {
    setRoutes([newRoute, ...routes]);
    showToast('Added "' + newRoute.name + '" to routes!');
  }

  function handleStartRoute(route) {
    setSelectedRoute(route);
  }

  function handleCopyShareLink() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
    }
    showToast("Map link copied!");
  }

  if (screen === "splash") {
    return <SplashScreen onFinish={() => setScreen("login")} />;
  }

  if (screen === "login") {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const filteredRoutes = routes.filter((route) => {
    const matchesCategory =
      activeCategory === "All" || route.category === activeCategory;
    const matchesSearch =
      route.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      route.via.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSaved = !showSavedOnly || savedIds.includes(route.id);

    return matchesCategory && matchesSearch && matchesSaved;
  });

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-100">
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={(category) => {
          setSelectedRoute(null);
          setActiveCategory(category);
        }}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenFareMatrix={() => setFareOpen(true)}
        onLogout={handleLogout}
        commuterName={commuterName}
        commuterAvatar={commuterAvatar}
      />

      {selectedRoute ? (
        <LiveTracker
          route={selectedRoute}
          commuterName={commuterName}
          commuterAvatar={commuterAvatar}
          onBack={() => setSelectedRoute(null)}
        />
      ) : (
      <div className="relative flex flex-1 overflow-hidden">
        {/* the control panel / mobile bottom sheet */}
        <aside
          className={`fixed inset-x-0 bottom-0 z-30 flex flex-col rounded-t-3xl bg-white shadow-2xl transition-transform duration-300 lg:static lg:z-10 lg:h-full lg:w-[400px] lg:shrink-0 lg:translate-y-0 lg:rounded-none lg:border-r lg:border-slate-200 lg:shadow-none ${
            drawerMinimized
              ? "translate-y-[calc(100%-135px)]"
              : "max-h-[78vh] translate-y-0 lg:max-h-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2 lg:hidden">
            <span className="text-[11px] font-semibold text-slate-400">
              Hatid Commute Panel
            </span>
            <button
              type="button"
              onClick={() => setDrawerMinimized(!drawerMinimized)}
              className="rounded-full bg-hatid/10 px-3 py-1 text-xs font-bold text-hatid"
            >
              {drawerMinimized ? "Expand Menu ↑" : "Minimize Map View ↓"}
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-4 lg:p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-hatid">
                  Magandang Araw, {commuterName || "Commuter"}!
                </h2>
                <p className="text-xs text-slate-500">
                  Fare Mode:{" "}
                  <span className="font-semibold text-hatid">
                    {commuterType === "student"
                      ? "Estudyante (20% Road • 50% Rail)"
                      : commuterType === "senior"
                      ? "Senior / PWD (20% Road • 50% Rail)"
                      : "Regular Commuter"}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProfileOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-hatid text-lg text-white shadow-sm hover:bg-hatid-dark"
              >
                {commuterAvatar}
              </button>
            </div>

            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-2.5 text-sm">
                🔍
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Saan ka papunta? (Search place or route...)"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-8 text-sm text-slate-800 focus:border-hatid focus:bg-white focus:outline-none"
              />
              {searchQuery !== "" && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-2.5 text-xs font-bold text-slate-400 hover:text-slate-700"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFareOpen(true)}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-left hover:border-hatid/40 hover:bg-white"
              >
                <div className="text-lg">🧮</div>
                <div className="text-xs font-bold text-slate-800">Fare Matrix</div>
                <div className="text-[11px] text-slate-500">Jeep, Bus & Rail</div>
              </button>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-left hover:border-hatid/40 hover:bg-white"
              >
                <div className="text-lg">🔗</div>
                <div className="text-xs font-bold text-slate-800">Share Status</div>
                <div className="text-[11px] text-slate-500">Live Tracking</div>
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    activeCategory === cat
                      ? "bg-hatid text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setShowSavedOnly(!showSavedOnly)}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  showSavedOnly
                    ? "bg-hatid-orange text-slate-950"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                ★ Saved ({savedIds.length})
              </button>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-[11px] font-bold uppercase text-slate-400">
                  Available Routes & Advisories ({filteredRoutes.length})
                </h3>
              </div>

              {filteredRoutes.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">
                  Walang nahanap na ruta para sa "{searchQuery}".
                </div>
              ) : (
                <div className="space-y-2.5">
                  {filteredRoutes.map((route) => (
                    <RouteCard
                      key={route.id}
                      route={route}
                      commuterType={commuterType}
                      isSaved={savedIds.includes(route.id)}
                      onToggleSave={handleToggleSave}
                      onStartRoute={handleStartRoute}
                      startLabel={searchQuery.trim() === "" ? "Start Route" : "Start Trip"}
                    />
                  ))}
                </div>
              )}
            </div>

            <AddRouteForm onAddRoute={handleAddRoute} />
          </div>
        </aside>

        {/* the interactive map view */}
        <main className="h-full flex-1">
          <MapView
            activeCategory={activeCategory}
            onCopyShareLink={handleCopyShareLink}
          />
        </main>
      </div>
      )}

      <ProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        commuterName={commuterName}
        setCommuterName={setCommuterName}
        commuterContact={commuterContact}
        setCommuterContact={setCommuterContact}
        commuterType={commuterType}
        setCommuterType={setCommuterType}
        commuterAvatar={commuterAvatar}
        setCommuterAvatar={setCommuterAvatar}
        onLogout={handleLogout}
      />

      <FareModal
        isOpen={fareOpen}
        onClose={() => setFareOpen(false)}
        commuterType={commuterType}
      />

      {toastMessage !== "" && (
        <div className="fixed bottom-5 right-5 z-50 rounded-full bg-hatid px-4 py-2 text-xs font-bold text-white shadow-lg">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
