"use client";

import { useLocalStorage } from "@/lib/useLocalStorage";

export type Message = { id: string; from: "me" | "them"; text: string; timestamp: number };
export type ChatMap = Record<string, Message[]>; // key: profileId

export function useSession() {
  const [name, setName] = useLocalStorage<string>("flame:name", "");
  const [likes, setLikes] = useLocalStorage<string[]>("flame:likes", []);
  const [passes, setPasses] = useLocalStorage<string[]>("flame:passes", []);
  const [chats, setChats] = useLocalStorage<ChatMap>("flame:chats", {});

  return {
    name,
    setName,
    likes,
    setLikes,
    passes,
    setPasses,
    chats,
    setChats,
  };
}

export function addMessage(
  chats: ChatMap,
  setChats: (next: ChatMap) => void,
  profileId: string,
  message: Omit<Message, "id" | "timestamp"> & Partial<Pick<Message, "timestamp">>
) {
  const now = message.timestamp ?? Date.now();
  const id = `${now}-${Math.random().toString(36).slice(2, 8)}`;
  const entry: Message = { id, timestamp: now, from: message.from, text: message.text };
  const next = { ...chats };
  next[profileId] = [...(next[profileId] ?? []), entry];
  setChats(next);
}
