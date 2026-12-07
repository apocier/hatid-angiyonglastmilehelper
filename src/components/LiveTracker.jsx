import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIconUrl from "leaflet/dist/images/marker-icon.png";
import markerIconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import markerShadowUrl from "leaflet/dist/images/marker-shadow.png";

const MAP_CENTER = [14.7002482, 121.0875523];
const MAP_MARKER_ICON = L.icon({
  iconUrl: markerIconUrl,
  iconRetinaUrl: markerIconRetinaUrl,
  shadowUrl: markerShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function formatDuration(totalSeconds) {
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}

function LiveTracker({ route, commuterName, commuterAvatar, onBack }) {
  const mapElementRef = useRef(null);
  const mapRef = useRef(null);
  const locationMarkerRef = useRef(null);
  const watchIdRef = useRef(null);
  const startedAtRef = useRef(null);
  const [tripState, setTripState] = useState("idle");
  const [startedAt, setStartedAt] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");
  const [safetyChecked, setSafetyChecked] = useState(false);

  useEffect(() => {
    const map = L.map(mapElementRef.current).setView(MAP_CENTER, 15);
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    L.marker(MAP_CENTER, { icon: MAP_MARKER_ICON })
      .addTo(map)
      .bindPopup("Litex Market");

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
      map.remove();
      mapRef.current = null;
      locationMarkerRef.current = null;
      startedAtRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (startedAt === null) return undefined;

    const timerId = window.setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [startedAt]);

  function startTrip() {
    if (!navigator.geolocation) {
      setStatusMessage("This browser does not support device location.");
      return;
    }

    setTripState("starting");
    setElapsedSeconds(0);
    setStartedAt(null);
    startedAtRef.current = null;
    setStatusMessage("Waiting for location permission and a GPS fix…");

    watchIdRef.current = navigator.geolocation.watchPosition(
      ({ coords }) => {
        const location = [coords.latitude, coords.longitude];
        const map = mapRef.current;
        if (!map) return;

        const isFirstFix = startedAtRef.current === null;
        if (isFirstFix) {
          startedAtRef.current = Date.now();
          setStartedAt(startedAtRef.current);
          map.setView(location, 16);
        }

        if (locationMarkerRef.current) {
          locationMarkerRef.current.setLatLng(location);
        } else {
          locationMarkerRef.current = L.circleMarker(location, {
            radius: 9,
            color: "#ffffff",
            weight: 3,
            fillColor: "#2563eb",
            fillOpacity: 1,
          })
            .addTo(map)
            .bindPopup("Your device location");
        }

        setTripState("active");
        setStatusMessage("GPS location is displayed on this device only.");
      },
      (error) => {
        const messages = {
          1: "Location permission was denied.",
          2: "Your location is currently unavailable.",
          3: "Location request timed out. Please try again.",
        };
        const message =
          messages[error.code] ?? "Could not get your location.";

        if (startedAtRef.current === null || error.code === 1) {
          if (watchIdRef.current !== null) {
            navigator.geolocation.clearWatch(watchIdRef.current);
            watchIdRef.current = null;
          }
          startedAtRef.current = null;
          setStartedAt(null);
          setTripState("idle");
          setStatusMessage(message);
        } else {
          setStatusMessage(`Location update failed; timer continues. ${message}`);
        }
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  }

  function stopTrip() {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }

    const wasStarting = tripState === "starting";
    startedAtRef.current = null;
    setStartedAt(null);
    setTripState("idle");
    setStatusMessage(
      wasStarting
        ? "Trip start canceled."
        : `Trip ended. Duration: ${formatDuration(elapsedSeconds)}.`
    );
  }

  const isTracking = tripState === "active";
  const isStarting = tripState === "starting";

  return (
    <main className="min-h-0 flex-1 overflow-y-auto bg-slate-50 p-4 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-hatid shadow-sm hover:bg-slate-50"
          >
            ← Back to routes
          </button>
          <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Live Trip Tracker
          </span>
        </div>

        <div className="grid overflow-hidden rounded-3xl bg-white shadow-md lg:min-h-[620px] lg:grid-cols-[1.35fr_1fr]">
          <section className="relative min-h-[360px] lg:min-h-[620px]">
            <div
              ref={mapElementRef}
              className="absolute inset-0"
              aria-label={`Live map for ${route.name}`}
            />
            <div
              className={`absolute left-5 top-5 z-[1000] rounded-full px-4 py-2 text-xs font-extrabold text-white shadow-lg ${
                isTracking ? "bg-rose-600" : "bg-slate-600"
              }`}
            >
              {isTracking
                ? "● LIVE GPS TRACKING"
                : isStarting
                ? "WAITING FOR GPS"
                : "TRIP NOT STARTED"}
            </div>
            <div className="absolute bottom-4 left-4 z-[1000] max-w-xs rounded-xl bg-white/95 p-3 text-xs text-slate-600 shadow-md">
              The map shows your GPS location when tracking is active. Route
              paths and live arrival estimates aren’t available for this route.
            </div>
          </section>

          <section className="flex flex-col p-5 sm:p-7">
            <div className="mb-7 flex items-center justify-between gap-3 rounded-3xl bg-slate-50 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-slate-200 text-2xl">
                  {commuterAvatar}
                </span>
                <div className="min-w-0">
                  <h1 className="truncate text-lg font-extrabold text-slate-900">
                    {commuterName}
                  </h1>
                  <p className="text-sm text-slate-600">{route.via}</p>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-xl font-black text-hatid">
                  {isTracking ? formatDuration(elapsedSeconds) : "—"}
                </div>
                <div className="text-[10px] font-bold uppercase text-slate-500">
                  {isTracking ? "Trip elapsed" : "ETA unavailable"}
                </div>
              </div>
            </div>

            <div className="mb-2 text-xs font-extrabold uppercase text-slate-500">
              Route Progression
            </div>
            <ol className="mb-7 flex-1 divide-y divide-slate-200">
              <li className="flex gap-3 py-4">
                <span
                  className={`mt-1 h-3 w-3 shrink-0 rounded-full ${
                    isTracking ? "bg-emerald-600" : "bg-slate-400"
                  }`}
                />
                <div>
                  <div className="font-bold text-slate-900">Starting point</div>
                  <p className="text-sm text-slate-600">
                    {isTracking
                      ? "GPS location received"
                      : "Start the trip to get your location"}
                  </p>
                </div>
              </li>
              <li className="flex gap-3 py-4">
                <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-blue-600" />
                <div>
                  <div className="font-bold text-slate-900">Selected route</div>
                  <p className="text-sm text-slate-600">{route.via}</p>
                </div>
              </li>
              <li className="flex gap-3 py-4">
                <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-slate-400" />
                <div>
                  <div className="font-bold text-slate-900">Destination</div>
                  <p className="text-sm text-slate-600">{route.name}</p>
                </div>
              </li>
            </ol>

            {statusMessage !== "" && (
              <p role="status" className="mb-4 rounded-xl bg-slate-100 p-3 text-sm text-slate-700">
                {statusMessage}
              </p>
            )}

            {safetyChecked && (
              <p role="status" className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">
                Safety check marked on this device.
              </p>
            )}

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  if (isTracking || isStarting) {
                    stopTrip();
                  } else {
                    startTrip();
                  }
                }}
                className={`w-full rounded-xl py-3 text-sm font-extrabold text-white ${
                  isTracking
                    ? "bg-rose-600 hover:bg-rose-700"
                    : "bg-hatid hover:bg-hatid-dark"
                }`}
              >
                {isTracking
                  ? `End Trip · ${formatDuration(elapsedSeconds)}`
                  : isStarting
                  ? "Cancel Start"
                  : "Start Trip"}
              </button>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled
                  title="No driver contact is configured for this route."
                  className="rounded-xl border border-slate-200 bg-slate-50 py-3 text-sm font-extrabold text-slate-400 disabled:cursor-not-allowed"
                >
                  📞 Call
                </button>
                <button
                  type="button"
                  onClick={() => setSafetyChecked((checked) => !checked)}
                  className="rounded-xl bg-hatid py-3 text-sm font-extrabold text-white hover:bg-hatid-dark"
                >
                  🛡️ {safetyChecked ? "Safety Checked" : "Safety Check"}
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default LiveTracker;
