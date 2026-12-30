"use client";
/**
 * @registry
 * name="full-chat"
 * type="block"
 * title="FullChat"
 * description="Multi-room optical AI workspace chat featuring a frosted channel sidebar, model badge, quick prompt chips, and live interactive conversation."
 */
import * as React from "react";
import { HashIcon, MessageIcon, SendIcon, SparklesIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  time: string;
}

interface ChatRoom {
  id: string;
  name: string;
  model: string;
  messages: ChatMessage[];
}

const INITIAL_ROOMS: ChatRoom[] = [
  {
    id: "design",
    name: "Optical System",
    model: "prism-4-neon",
    messages: [
      {
        id: "m1",
        role: "assistant",
        text: "Connected to Prism UI MCP Server. Ask me to compose liquid-glass layouts or verify contrast.",
        time: "10:02",
      },
      {
        id: "m2",
        role: "user",
        text: "Draft a ceramic & obsidian dual-surface billing card.",
        time: "10:03",
      },
      {
        id: "m3",
        role: "assistant",
        text: "Ready — using <OpticalCard elevation='md'> with var(--prism-surface) and 4.5:1 verified typography.",
        time: "10:03",
      },
    ],
  },
  {
    id: "registry",
    name: "Registry Ops",
    model: "prism-cli-mcp",
    messages: [
      {
        id: "r1",
        role: "assistant",
        text: "Registry holds 101 typed items across 5 architectural materials. Ready to emit snippets.",
        time: "09:41",
      },
    ],
  },
];

export interface FullChatProps {
  className?: string;
}

export function FullChat({ className }: FullChatProps) {
  const { playSound } = usePrism();
  const [rooms, setRooms] = React.useState<ChatRoom[]>(INITIAL_ROOMS);
  const [activeRoomId, setActiveRoomId] = React.useState<string>("design");
  const [draft, setDraft] = React.useState("");

  const activeRoom = rooms.find((r) => r.id === activeRoomId) ?? rooms[0];

  const sendMessage = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    playSound("confirm");
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setRooms((prev) =>
      prev.map((room) =>
        room.id === activeRoom.id
          ? {
              ...room,
              messages: [
                ...room.messages,
                { id: `u-${Date.now()}`, role: "user", text: clean, time: now },
                {
                  id: `a-${Date.now() + 1}`,
                  role: "assistant",
                  text: `Synthesized optical response for "${clean}" using active Light Rig tokens.`,
                  time: now,
                },
              ],
            }
          : room,
      ),
    );
    setDraft("");
  };

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card grid overflow-hidden rounded-[var(--prism-radius-xl)] md:grid-cols-12",
        className,
      )}
    >
      {/* Frosted sidebar */}
      <aside className="flex flex-col gap-2 border-b border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] p-3.5 md:col-span-4 md:border-r md:border-b-0">
        <div className="flex items-center justify-between px-1 pb-1">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--prism-fg)]">
            <MessageIcon size={14} className="text-[var(--prism-accent)]" />
            <span>Rooms</span>
          </span>
          <Badge variant="glass">{rooms.length}</Badge>
        </div>
        {rooms.map((room) => {
          const active = room.id === activeRoom.id;
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => {
                playSound("soft");
                setActiveRoomId(room.id);
              }}
              className={cn(
                "flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-[transform,opacity,background-color,border-color,box-shadow]",
                active
                  ? "bg-[var(--prism-accent-soft)] font-semibold text-[var(--prism-accent)]"
                  : "text-[var(--prism-fg-secondary)] hover:bg-[var(--prism-surface-inset)]",
              )}
            >
              <span className="flex items-center gap-1.5 truncate">
                <HashIcon size={12} />
                <span className="truncate">{room.name}</span>
              </span>
              <span className="prism-mono text-[11px] opacity-70">
                {room.messages.length}
              </span>
            </button>
          );
        })}
      </aside>

      {/* Main chat viewport */}
      <div className="flex flex-col justify-between p-4 md:col-span-8">
        <div className="mb-3 flex items-center justify-between border-b border-[var(--prism-border)] pb-2.5">
          <div className="flex items-center gap-2">
            <SparklesIcon size={15} className="text-[var(--prism-accent)]" />
            <span className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
              {activeRoom.name}
            </span>
          </div>
          <Badge variant="accent">{activeRoom.model}</Badge>
        </div>

        <div className="flex max-h-60 flex-col gap-2.5 overflow-y-auto pr-1">
          {activeRoom.messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed",
                msg.role === "user"
                  ? "ml-auto bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]"
                  : "prism-inset text-[var(--prism-fg)]",
              )}
            >
              <p>{msg.text}</p>
              <span className="prism-mono mt-1 block text-[11px] opacity-70">
                {msg.time}
              </span>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(draft);
          }}
          className="mt-3 flex items-center gap-2"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Message #${activeRoom.name}...`}
            className="prism-inset h-9.5 flex-1 rounded-xl px-3 text-base sm:text-xs text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="prism-interactive inline-flex h-9.5 w-9.5 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]"
          >
            <SendIcon size={14} />
          </button>
        </form>
      </div>
    </div>
  );
}
