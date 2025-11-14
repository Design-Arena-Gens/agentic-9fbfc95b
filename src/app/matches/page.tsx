"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";
import { PROFILES } from "@/lib/profiles";
import { useSession } from "@/lib/session";

export default function MatchesPage() {
  const { likes, chats } = useSession();

  const matches = useMemo(() => {
    return PROFILES.filter((p) => likes.includes(p.id) && p.likesYou);
  }, [likes]);

  if (matches.length === 0) {
    return (
      <main className="mx-auto max-w-xl">
        <h2 className="mb-2 text-xl font-semibold">Matches</h2>
        <div className="rounded-xl border border-zinc-200 bg-white p-6 text-zinc-600">
          No matches yet. Keep swiping!
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-xl">
      <h2 className="mb-4 text-xl font-semibold">Matches</h2>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {matches.map((m) => {
          const latest = chats[m.id]?.at(-1);
          return (
            <li key={m.id} className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
              <Link href={`/chat/${m.id}`} className="block">
                <div className="relative h-40 w-full">
                  <Image src={m.photos[0]} alt={m.name} fill className="object-cover" />
                </div>
                <div className="p-3">
                  <div className="font-semibold">{m.name}</div>
                  <div className="truncate text-sm text-zinc-600">
                    {latest ? `${latest.from === "them" ? m.name : "You"}: ${latest.text}` : "Say hi ??"}
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
