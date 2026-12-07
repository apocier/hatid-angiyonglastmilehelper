function ProfileModal({
  isOpen,
  onClose,
  commuterName,
  setCommuterName,
  commuterContact,
  setCommuterContact,
  commuterType,
  setCommuterType,
  commuterAvatar,
  setCommuterAvatar,
  onLogout
}) {
  if (!isOpen) {
    return null;
  }

  const avatars = ["👤", "🧑‍🎓", "🎒", "🕶️", "💼"];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-lg font-extrabold text-hatid">Commuter Profile</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            ✕
          </button>
        </div>

        <div className="mb-4 text-center">
          <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-hatid text-3xl text-white shadow-md">
            {commuterAvatar}
          </div>
          <p className="text-xs font-bold uppercase text-slate-400">
            Pumili ng Avatar
          </p>
          <div className="mt-2 flex justify-center gap-2">
            {avatars.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCommuterAvatar(item)}
                className={`flex h-10 w-10 items-center justify-center rounded-full border text-lg ${
                  commuterAvatar === item
                    ? "border-hatid bg-hatid/15 scale-110"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-500">
              Pangalan (Display Name)
            </label>
            <input
              type="text"
              value={commuterName}
              onChange={(e) => setCommuterName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-hatid focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-500">
              Contact / Mobile
            </label>
            <input
              type="text"
              value={commuterContact}
              onChange={(e) => setCommuterContact(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-hatid focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-500">
              Uri ng Commuter (Fare Discount)
            </label>
            <select
              value={commuterType}
              onChange={(e) => setCommuterType(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-hatid focus:outline-none"
            >
              <option value="regular">Regular Commuter</option>
              <option value="student">Estudyante (20% Jeep/Bus • 50% Rail)</option>
              <option value="senior">Senior Citizen / PWD (20% Jeep/Bus • 50% Rail)</option>
            </select>
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onLogout();
            }}
            className="w-1/2 rounded-xl border border-red-200 bg-red-50 py-2.5 text-sm font-bold text-red-700 hover:bg-red-100"
          >
            I-Logout
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-1/2 rounded-xl bg-hatid py-2.5 text-sm font-bold text-white hover:bg-hatid-dark"
          >
            I-Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfileModal;
