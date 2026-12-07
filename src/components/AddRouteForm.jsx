import { useState } from "react";

function AddRouteForm({ onAddRoute }) {
  const [name, setName] = useState("");
  const [via, setVia] = useState("");
  const [category, setCategory] = useState("Jeep");
  const [baseFare, setBaseFare] = useState("14");
  const [error, setError] = useState("");

  function getIcon(cat) {
    if (cat === "Train") return "🚆";
    if (cat === "Bus") return "🚍";
    if (cat === "Alerts") return "⚠️";
    return "🚌";
  }

  function handleCategoryChange(newCat) {
    setCategory(newCat);
    if (newCat === "Jeep") setBaseFare("14");
    else if (newCat === "Bus") setBaseFare("15");
    else if (newCat === "Train") setBaseFare("13");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "" || via.trim() === "") {
      setError("Please enter both a destination name and route signboard.");
      return;
    }

    const fareNumber = parseFloat(baseFare);
    if (isNaN(fareNumber) || fareNumber <= 0) {
      setError("Please enter a valid fare amount.");
      return;
    }

    onAddRoute({
      id: Date.now(),
      name: name.trim(),
      via: via.trim(),
      category: category,
      waitTime: "2m wait",
      baseFare: fareNumber,
      status: category === "Alerts" ? "Reported Hazard" : "Normal",
      icon: getIcon(category)
    });

    setName("");
    setVia("");
    setBaseFare("14");
    setError("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5"
    >
      <div className="mb-2">
        <span className="text-xs font-bold uppercase text-hatid">
          + Report / Add Custom Route
        </span>
      </div>

      {error !== "" && (
        <p className="mb-2 rounded-lg bg-red-100 px-2.5 py-1.5 text-xs font-medium text-red-700">
          {error}
        </p>
      )}

      <div className="space-y-2">
        <input
          type="text"
          placeholder="Destination / Terminal (e.g. SM Fairview)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs focus:border-hatid focus:outline-none"
        />
        <input
          type="text"
          placeholder="Via / Signboard (e.g. Commonwealth - Litex)"
          value={via}
          onChange={(e) => setVia(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs focus:border-hatid focus:outline-none"
        />
        <div className="grid grid-cols-2 gap-2">
          <select
            value={category}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs focus:border-hatid focus:outline-none"
          >
            <option value="Jeep">🚌 Jeep (₱14 min)</option>
            <option value="Bus">🚍 Bus (₱15 min)</option>
            <option value="Train">🚆 Train (₱13 min)</option>
            <option value="Alerts">⚠️ Alerts</option>
          </select>
          <input
            type="number"
            min="1"
            step="1"
            placeholder="Base Fare (₱)"
            value={baseFare}
            onChange={(e) => setBaseFare(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs focus:border-hatid focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-hatid py-2 text-xs font-bold text-white hover:bg-hatid-dark"
        >
          Add to Commute List
        </button>
      </div>
    </form>
  );
}

export default AddRouteForm;
