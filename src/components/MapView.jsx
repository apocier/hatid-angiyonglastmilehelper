import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIconUrl from "leaflet/dist/images/marker-icon.png";
import markerIconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import markerShadowUrl from "leaflet/dist/images/marker-shadow.png";

const LITEX_MARKET = [14.7002482, 121.0875523];
const MAP_MARKER_ICON = L.icon({
  iconUrl: markerIconUrl,
  iconRetinaUrl: markerIconRetinaUrl,
  shadowUrl: markerShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});
const SAMPLE_FLOOD_ZONE = [
  [14.7017, 121.0858],
  [14.702, 121.0885],
  [14.7002, 121.0893],
  [14.6989, 121.0877],
  [14.6992, 121.0855],
];

function MapView({ activeCategory, onCopyShareLink }) {
  const mapElementRef = useRef(null);
  const mapRef = useRef(null);
  const userMarkerRef = useRef(null);
  const [locationStatus, setLocationStatus] = useState("");

  useEffect(() => {
    const map = L.map(mapElementRef.current).setView(LITEX_MARKET, 15);
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    L.marker(LITEX_MARKET, { icon: MAP_MARKER_ICON })
      .addTo(map)
      .bindPopup("Litex Market");

    L.polygon(SAMPLE_FLOOD_ZONE, {
      color: "#0284c7",
      weight: 2,
      dashArray: "6 6",
      fillColor: "#38bdf8",
      fillOpacity: 0.3,
    })
      .addTo(map)
      .bindPopup(
        "Illustrative flood zone near Litex Market. This is not a live or official advisory."
      );

    return () => {
      map.remove();
      mapRef.current = null;
      userMarkerRef.current = null;
    };
  }, []);

  function showUserLocation(location, centerMap = false) {
    const map = mapRef.current;
    if (!map) return;

    if (userMarkerRef.current) {
      userMarkerRef.current.setLatLng(location);
    } else {
      userMarkerRef.current = L.circleMarker(location, {
        radius: 8,
        color: "#ffffff",
        weight: 3,
        fillColor: "#041e57",
        fillOpacity: 1,
      })
        .addTo(map)
        .bindPopup("Your device location");
    }

    if (centerMap) {
      map.setView(location, 16);
    }
  }

  function locateMe() {
    if (!navigator.geolocation) {
      setLocationStatus("This browser does not support device location.");
      return;
    }

    setLocationStatus("Requesting your location…");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        showUserLocation([coords.latitude, coords.longitude], true);
        setLocationStatus("Your location is shown on this map.");
      },
      (error) => {
        const messages = {
          1: "Location permission was denied.",
          2: "Your location is currently unavailable.",
          3: "Location request timed out. Please try again.",
        };
        setLocationStatus(
          messages[error.code] ?? "Could not get your location."
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }

  return (
    <div className="relative isolate h-full w-full overflow-hidden">
      <div
        ref={mapElementRef}
        className="absolute inset-0 h-full w-full bg-slate-100"
        aria-label="Map centered on Litex Market in Quezon City"
      />

      <div className="pointer-events-none absolute left-4 top-4 z-[1000] rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-hatid shadow-md">
        🗺️ Showing: {activeCategory === "All" ? "All Transit & Alerts" : activeCategory}
      </div>

      <div className="absolute right-4 top-4 z-[1000] flex flex-col items-end gap-2">
        <button
          type="button"
          onClick={locateMe}
          className="rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-hatid shadow-md hover:bg-slate-50"
        >
          📍 Show my location
        </button>
        {locationStatus !== "" && (
          <p
            role="status"
            className="max-w-56 rounded-lg bg-white px-3 py-2 text-right text-xs text-slate-700 shadow-md"
          >
            {locationStatus}
          </p>
        )}
      </div>

      <div className="absolute bottom-4 left-4 z-[1000] max-w-64 rounded-xl bg-white/95 p-3 text-xs text-slate-700 shadow-lg">
        <div className="mb-1 font-bold text-hatid">Flood advisory zone</div>
        <p>
          Sample boundary near Litex Market for display only. Not live or
          official flood data; verify conditions with local authorities.
        </p>
      </div>

      <button
        type="button"
        onClick={onCopyShareLink}
        className="absolute bottom-4 right-4 z-[1000] hidden rounded-xl bg-hatid px-3.5 py-2 text-xs font-bold text-white shadow-lg hover:bg-hatid-dark lg:block"
      >
        🔗 Copy Map Link
      </button>
    </div>
  );
}

export default MapView;
