"use client";

import { createLaunchPlan } from "@/src/lib/external-browser";

export default function Home() {
  function openInExternalBrowser() {
    const plan = createLaunchPlan(window.navigator.userAgent);

    window.location.replace(plan.url);
  }

  return (
    <main className="grid min-h-[100svh] place-items-center bg-white px-6 py-[max(1.5rem,env(safe-area-inset-top))]">
      <button
        type="button"
        onClick={openInExternalBrowser}
        className="min-h-14 w-full max-w-sm touch-manipulation select-none rounded-2xl bg-emerald-600 px-6 py-4 text-center text-base font-semibold text-white shadow-[0_12px_32px_rgba(5,150,105,0.24)] transition active:scale-[0.98] active:bg-emerald-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-200"
      >
        Ücretsiz Başla
      </button>
    </main>
  );
}
