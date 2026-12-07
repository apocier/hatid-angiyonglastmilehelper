import { useEffect } from "react";

function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2200);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-between bg-gradient-to-br from-hatid to-[#082d37] p-6 text-center text-white">
      <div className="pt-4"></div>

      <main className="my-auto flex flex-col items-center px-4">
        <div className="mb-6 flex h-24 w-24 items-center justify-center">
          <div className="flex h-20 w-20 -rotate-45 items-center justify-center rounded-tl-full rounded-tr-full rounded-br-full bg-white shadow-2xl">
            <div className="relative flex h-10 w-10 rotate-45 items-center justify-center rounded-full border-4 border-hatid">
              <span className="absolute bottom-1 h-1 w-5 rounded-full bg-hatid-orange"></span>
            </div>
          </div>
        </div>

        <h1 className="mb-2 text-5xl font-black tracking-tight">hatid</h1>
        <p className="max-w-xs text-sm text-white/75">
          Ang Iyong Last-Mile Commute Companion
        </p>

        <button
          type="button"
          onClick={onFinish}
          className="mt-6 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-xs font-bold text-white hover:bg-white/20"
        >
          Skip Intro
        </button>
      </main>

      <footer className="flex flex-col items-center gap-2 pb-6">
        <div className="h-7 w-7 animate-spin rounded-full border-4 border-white/20 border-t-white"></div>
        <span className="text-xs text-white/60">Preparing your commute dashboard...</span>
      </footer>
    </div>
  );
}

export default SplashScreen;
