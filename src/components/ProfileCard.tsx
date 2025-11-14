"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Profile } from "@/lib/profiles";

export type SwipeDirection = "left" | "right" | null;

export default function ProfileCard({
  profile,
  onSwipe,
}: {
  profile: Profile;
  onSwipe: (dir: Exclude<SwipeDirection, null>) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [swiped, setSwiped] = useState<SwipeDirection>(null);

  const reset = () => {
    setOffset({ x: 0, y: 0 });
    setIsDragging(false);
    setSwiped(null);
  };

  const threshold = 120; // px

  function onPointerDown(e: React.PointerEvent) {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    setOffset({ x: dx, y: dy });
    if (Math.abs(dx) > threshold) setSwiped(dx > 0 ? "right" : "left");
    else setSwiped(null);
  }
  function onPointerUp() {
    if (!start.current) return;
    if (Math.abs(offset.x) > threshold) {
      const dir = offset.x > 0 ? "right" : "left";
      // animate out
      setOffset({ x: dir === "right" ? 1000 : -1000, y: offset.y });
      setSwiped(dir);
      setTimeout(() => onSwipe(dir), 160);
    } else {
      reset();
    }
    start.current = null;
  }

  return (
    <div
      ref={cardRef}
      className="relative h-[560px] w-full touch-none select-none overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-lg"
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px) rotate(${offset.x * 0.04}deg)`,
        transition: isDragging ? "none" : "transform 180ms ease",
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <div className="relative h-full w-full">
        <Image
          src={profile.photos[0]}
          alt={profile.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 700px"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 text-white">
          <div className="flex items-end gap-2">
            <h3 className="text-2xl font-bold">{profile.name}</h3>
            <span className="text-xl">{profile.age}</span>
          </div>
          <div className="text-sm opacity-90">{profile.location}</div>
          <p className="mt-2 max-w-[42ch] text-sm opacity-90">{profile.bio}</p>
        </div>
      </div>
      {/* Like / Nope labels */}
      <div
        className={`pointer-events-none absolute left-3 top-3 rounded-md border-4 px-3 py-1 text-2xl font-extrabold ${
          swiped === "left" ? "border-red-500 text-red-500" : "opacity-0"
        }`}
      >
        NOPE
      </div>
      <div
        className={`pointer-events-none absolute right-3 top-3 rounded-md border-4 px-3 py-1 text-2xl font-extrabold ${
          swiped === "right" ? "border-green-400 text-green-400" : "opacity-0"
        }`}
      >
        LIKE
      </div>
    </div>
  );
}
