import { useState } from "react";

function LoginScreen({ onLogin }) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [commuterType, setCommuterType] = useState("regular");
  const [avatar, setAvatar] = useState("👤");
  const [error, setError] = useState("");

  const avatars = ["👤", "🧑‍🎓", "🎒", "🕶️", "💼"];

  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "") {
      setError("Pakilagay ang iyong pangalan bago magpatuloy.");
      return;
    }

    setError("");
    onLogin({
      name: name.trim(),
      contact: contact.trim() || "0912-345-6789",
      commuterType: commuterType,
      avatar: avatar
    });
  }

  function handleStudentDemo() {
    onLogin({
      name: "Juan",
      contact: "0917-123-4567",
      commuterType: "student",
      avatar: "🧑‍🎓"
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-hatid to-hatid-dark p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-hatid text-2xl text-white shadow-md">
            📍
          </div>
          <h1 className="text-2xl font-black text-hatid">Welcome to Hatid</h1>
          <p className="mt-1 text-xs text-slate-500">
            Mag-sign in upang i-customize ang iyong ruta at pamasahe
          </p>
        </div>

        {error !== "" && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-center text-xs font-bold uppercase text-slate-400">
              Pumili ng Commuter Avatar
            </label>
            <div className="flex justify-center gap-2">
              {avatars.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setAvatar(item)}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border text-xl ${
                    avatar === item
                      ? "border-hatid bg-hatid/15 scale-110"
                      : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-500">
              Pangalan (Display Name)
            </label>
            <input
              type="text"
              placeholder="e.g. Juan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-hatid focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-500">
              Mobile Number / Email (Optional)
            </label>
            <input
              type="text"
              placeholder="09XX-XXX-XXXX"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-hatid focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-500">
              Uri ng Commuter (Discount Eligibility)
            </label>
            <select
              value={commuterType}
              onChange={(e) => setCommuterType(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-hatid focus:outline-none"
            >
              <option value="regular">Regular Commuter (Standard Fare)</option>
              <option value="student">Estudyante (20% Jeep/Bus • 50% Rail)</option>
              <option value="senior">Senior Citizen / PWD (20% Jeep/Bus • 50% Rail)</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-hatid py-3 text-sm font-bold text-white shadow-md hover:bg-hatid-dark"
          >
            Simulan ang Biyahe
          </button>
        </form>

        <div className="mt-4 border-t border-slate-100 pt-4 text-center">
          <button
            type="button"
            onClick={handleStudentDemo}
            className="text-xs font-bold text-hatid hover:underline"
          >
            Login as Sample Student (Juan)
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginScreen;
