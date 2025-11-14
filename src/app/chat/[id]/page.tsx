"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PROFILES } from "@/lib/profiles";
import { addMessage, useSession } from "@/lib/session";

export default function ChatPage() {
  const params = useParams<{ id: string }>();
  const whoId = params.id;
  const profile = useMemo(() => PROFILES.find((p) => p.id === whoId), [whoId]);
  const { chats, setChats, name } = useSession();
  const [text, setText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats, whoId]);

  if (!profile) {
    return (
      <main className="mx-auto max-w-xl">
        <div className="rounded-xl border border-zinc-200 bg-white p-6">Chat not found.</div>
      </main>
    );
  }

  function send() {
    const t = text.trim();
    if (!t) return;
    addMessage(chats, setChats, whoId, { from: "me", text: t });
    setText("");
    // simple bot reply
    setTimeout(() => {
      if (!profile) return;
      const reply = `Hey${name ? ` ${name}` : ""}! ${profile.name} here. Nice to match!`;
      addMessage(chats, setChats, whoId, { from: "them", text: reply });
    }, 600);
  }

  const thread = chats[whoId] ?? [];

  return (
    <main className="mx-auto max-w-xl">
      <div className="mb-3 flex items-center gap-3">
        <Link href="/matches" className="rounded-lg border px-2 py-1 text-sm hover:bg-zinc-100">
          ? Back
        </Link>
        <div className="relative h-10 w-10 overflow-hidden rounded-full">
          <Image src={profile.photos[0]} alt={profile.name} fill className="object-cover" />
        </div>
        <div className="font-semibold">{profile.name}</div>
      </div>

      <div className="h-[60vh] w-full overflow-y-auto rounded-xl border border-zinc-200 bg-white p-4">
        {thread.map((m) => (
          <div key={m.id} className={`mb-2 flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm ${
                m.from === "me" ? "bg-black text-white" : "bg-zinc-100 text-zinc-900"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form
        className="mt-3 flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message"
          className="flex-1 rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:border-zinc-900"
        />
        <button type="submit" className="rounded-xl bg-black px-4 py-3 font-medium text-white hover:bg-zinc-800">
          Send
        </button>
      </form>
    </main>
  );
}
