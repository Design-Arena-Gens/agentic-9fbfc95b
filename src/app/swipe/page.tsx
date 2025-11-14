"use client";

import SwipeDeck from "@/components/SwipeDeck";
import { useSession } from "@/lib/session";

export default function SwipePage() {
  const { name } = useSession();
  return (
    <main className="mx-auto max-w-xl">
      {!name ? (
        <div className="mb-4 rounded-xl bg-yellow-50 p-4 text-sm text-yellow-900">
          Set your name on the <span className="font-medium">You</span> tab for a better experience.
        </div>
      ) : (
        <h2 className="mb-4 text-xl font-semibold">Hi {name} ??</h2>
      )}
      <SwipeDeck />
    </main>
  );
}
