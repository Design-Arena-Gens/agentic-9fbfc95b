"use client";

import { useMemo, useState } from "react";
import ProfileCard from "@/components/ProfileCard";
import { PROFILES, isMatchAfterLike, type Profile } from "@/lib/profiles";
import { useSession } from "@/lib/session";
import { FaTimes, FaHeart } from "react-icons/fa";

export default function SwipeDeck() {
  const { likes, setLikes, passes, setPasses } = useSession();

  const remaining = useMemo(() => {
    const decided = new Set([...likes, ...passes]);
    return PROFILES.filter((p) => !decided.has(p.id));
  }, [likes, passes]);

  const [index, setIndex] = useState(0);
  const current: Profile | undefined = remaining[index];

  function handleSwipe(dir: "left" | "right") {
    if (!current) return;
    const id = current.id;
    if (dir === "right") {
      const nextLikes = [...likes, id];
      setLikes(nextLikes);
      if (isMatchAfterLike(id)) {
        // optionally, show some celebratory UI (skip for brevity)
      }
    } else {
      setPasses([...passes, id]);
    }
    setIndex((i) => i + 1);
  }

  if (!current) {
    return (
      <div className="flex h-[560px] w-full items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white text-zinc-600">
        You're all caught up! Check back later.
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="w-full">
        <ProfileCard profile={current} onSwipe={handleSwipe} />
      </div>
      <div className="mt-2 flex items-center gap-6">
        <button
          aria-label="Pass"
          onClick={() => handleSwipe("left")}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-red-500 shadow-md ring-1 ring-zinc-200 hover:scale-105"
        >
          <FaTimes />
        </button>
        <button
          aria-label="Like"
          onClick={() => handleSwipe("right")}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-green-500 shadow-md ring-1 ring-zinc-200 hover:scale-105"
        >
          <FaHeart />
        </button>
      </div>
      <div className="text-sm text-zinc-500">
        {index + 1} / {remaining.length}
      </div>
    </div>
  );
}
