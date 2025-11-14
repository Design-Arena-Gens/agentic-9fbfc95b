"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaFire, FaComments, FaUser } from "react-icons/fa";

export default function NavBar() {
  const pathname = usePathname();
  const linkClass = (href: string) =>
    `flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${
      pathname === href ? "bg-black text-white" : "bg-zinc-100 text-zinc-800 hover:bg-zinc-200"
    }`;

  return (
    <header className="sticky top-0 z-20 w-full border-b border-zinc-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <Link href="/swipe" className="flex items-center gap-2">
          <FaFire className="text-pink-600" />
          <span className="text-lg font-bold">Flame</span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/swipe" className={linkClass("/swipe")}>
            <FaFire /> Swipe
          </Link>
          <Link href="/matches" className={linkClass("/matches")}>
            <FaComments /> Matches
          </Link>
          <Link href="/" className={linkClass("/")}>
            <FaUser /> You
          </Link>
        </nav>
      </div>
    </header>
  );
}
