"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/session";

export default function Home() {
  const router = useRouter();
  const { name, setName, likes, passes } = useSession();
  const [temp, setTemp] = useState(name ?? "");

  useEffect(() => {
    if (name && name.trim().length > 0) {
      router.replace("/swipe");
    }
  }, [name, router]);

  return (
    <main className="mx-auto mt-12 max-w-xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h1 className="mb-2 text-2xl font-bold">Welcome to Flame</h1>
      <p className="mb-6 text-zinc-600">A simple dating app demo. Enter your name to get started.</p>
      <form
        className="flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          const n = temp.trim();
          if (n.length === 0) return;
          setName(n);
          router.push("/swipe");
        }}
      >
        <input
          value={temp}
          onChange={(e) => setTemp(e.target.value)}
          placeholder="Your name"
          className="w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:border-zinc-900"
        />
        <button
          type="submit"
          className="mt-2 rounded-xl bg-black px-4 py-3 font-medium text-white hover:bg-zinc-800"
        >
          Start swiping
        </button>
      </form>
      {(likes.length > 0 || passes.length > 0) && (
        <div className="mt-6 text-sm text-zinc-500">Progress saved locally on this device.</div>
      )}
    </main>
  );
}
