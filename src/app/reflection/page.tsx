"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  CloudRain,
  Compass,
  Copy,
  Feather,
  Heart,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Sun,
  Wind,
} from "lucide-react";

const COMPANION_NAME = "Lumi";

const MOOD_OPTIONS = [
  { id: "tenang", label: "Tenang", emoji: "🌿" },
  { id: "capek", label: "Capek", emoji: "😮‍💨" },
  { id: "rame", label: "Pikiran rame", emoji: "🌀" },
  { id: "sedih", label: "Sedih", emoji: "🌧️" },
  { id: "lega", label: "Lega", emoji: "☀️" },
];

const PROMPT_STARTERS = [
  {
    icon: Wind,
    title: "Kepalaku rame banget",
    prompt: "Hari ini kepalaku rame banget, rasanya banyak hal yang muter terus dan bikin capek.",
    bg: "#E6F1FA",
    color: "#346890",
  },
  {
    icon: CloudRain,
    title: "Capek tapi nggak tahu kenapa",
    prompt: "Aku lagi ngerasa capek banget akhir-akhir ini, padahal nggak yakin apa penyebab pastinya.",
    bg: "#EDF3EE",
    color: "#43634C",
  },
  {
    icon: Compass,
    title: "Bantu rapiin isi pikiran",
    prompt: "Bantu aku ngerapiin isi pikiran pelan-pelan dong. Aku bingung mau mulai dari mana.",
    bg: "#FBF0E9",
    color: "#8C5236",
  },
  {
    icon: Sun,
    title: "Ada hal kecil yang bikin seneng",
    prompt: "Hari ini sebenernya ada hal kecil yang bikin aku seneng dan pengin aku ceritain.",
    bg: "#FAF2DF",
    color: "#7A5B22",
  },
  {
    icon: Heart,
    title: "Susah mulai istirahat",
    prompt: "Aku pengin istirahat tapi selalu ngerasa bersalah kalau nggak ngapa-ngapain.",
    bg: "#F6ECF0",
    color: "#7D485F",
  },
  {
    icon: Feather,
    title: "Pengin didengerin aja",
    prompt: "Aku cuma pengin cerita tanpa dikasih saran dulu. Boleh kan?",
    bg: "#EFEAE1",
    color: "#475569",
  },
];

// ── Decorative helpers ──────────────────────────────────

function BreathingDots() {
  return (
    <div className="flex items-center gap-1.5 py-0.5" aria-label="Lumi lagi nyiapin balasan">
      {[0, 160, 320].map((delay) => (
        <span
          key={delay}
          className="w-2 h-2 rounded-full animate-soft-pulse"
          style={{
            background: "#4A84B0",
            animationDelay: `${delay}ms`,
          }}
        />
      ))}
    </div>
  );
}

// ── Message Bubbles ─────────────────────────────────────

function JournalEntry({
  content,
  timestamp,
}: {
  content: string;
  timestamp: string;
}) {
  return (
    <div className="flex flex-col items-end gap-1.5 animate-fadeInUp">
      <div
        className="relative px-5 py-4 md:px-6 md:py-5 max-w-[88%] md:max-w-[78%]"
        style={{
          background: "#FFFDFA",
          border: "1px solid #E4DFD6",
          borderRadius: "1.5rem 1.5rem 0.4rem 1.5rem",
          boxShadow: "0 4px 18px rgba(36, 48, 63, 0.04)",
        }}
      >
        <p
          className="font-journal whitespace-pre-wrap"
          style={{ color: "#24303F", fontSize: "0.975rem", lineHeight: 1.75 }}
        >
          {content}
        </p>
      </div>
      <span className="text-[11px] pr-2" style={{ color: "#64748B" }}>
        Kamu · {timestamp}
      </span>
    </div>
  );
}

function ReflectionCard({
  content,
  timestamp,
  canCopy = true,
}: {
  content: string;
  timestamp?: string;
  canCopy?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures on unsupported contexts
    }
  };

  return (
    <div className="flex items-start gap-3 animate-fadeInUp max-w-[92%] md:max-w-[82%] group">
      <div
        className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 mt-1 border border-[#D8E2EB]"
        style={{ background: "#DCECF7" }}
      >
        <Image
          src="/companion-illustration.png"
          alt="Lumi"
          width={32}
          height={32}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col gap-1.5 flex-1 min-w-0">
        <div
          className="px-5 py-4 md:px-6 md:py-5 relative"
          style={{
            background: "linear-gradient(135deg, #EEF6FC 0%, #F7F2EB 100%)",
            border: "1px solid #D9E4ED",
            borderRadius: "0.4rem 1.5rem 1.5rem 1.5rem",
            boxShadow: "0 4px 18px rgba(36, 48, 63, 0.035)",
          }}
        >
          <p
            className="whitespace-pre-wrap"
            style={{ color: "#24303F", lineHeight: 1.8, fontSize: "0.96rem" }}
          >
            {content}
          </p>
        </div>

        <div className="flex items-center gap-3 pl-1">
          <span className="text-[11px] font-medium" style={{ color: "#52735B" }}>
            {COMPANION_NAME}
            {timestamp ? ` · ${timestamp}` : ""}
          </span>

          {canCopy && content.trim().length > 0 && (
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full transition-colors cursor-pointer opacity-75 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 hover:bg-[#EAE4DA]"
              style={{ color: "#526171" }}
              aria-label="Salin balasan Lumi"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3" style={{ color: "#43634C" }} aria-hidden="true" />
                  Disalin
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" aria-hidden="true" />
                  Salin
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// REFLECTION PAGE (AI CHAT STUDIO)
// ══════════════════════════════════════════════════════════

export default function ReflectionPage() {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const timestampsRef = useRef<Record<string, string>>({});

  const [inputValue, setInputValue] = useState("");
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const {
    messages,
    sendMessage,
    stop,
    regenerate,
    setMessages,
    clearError,
    status,
    error,
  } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  const isLoading = status === "streaming" || status === "submitted";
  const hasMessages = messages.length > 0;

  const getMessageTime = (id: string) => {
    if (!timestampsRef.current[id]) {
      timestampsRef.current[id] = new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    return timestampsRef.current[id];
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleTextareaInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    const textarea = e.target;
    textarea.style.height = "auto";
    textarea.style.height = Math.min(textarea.scrollHeight, 168) + "px";
  };

  const sendPrompt = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;
    if (error) clearError();
    sendMessage(
      { role: "user", parts: [{ type: "text", text: trimmed }] },
      selectedMood ? { body: { mood: selectedMood } } : undefined
    );
    setInputValue("");
    setTimeout(() => {
      if (inputRef.current) inputRef.current.style.height = "auto";
    }, 0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendPrompt(inputValue);
    }
  };

  const handleNewChat = () => {
    if (isLoading) stop();
    setMessages([]);
    clearError();
    timestampsRef.current = {};
    setInputValue("");
    inputRef.current?.focus();
  };

  const todayFormatted = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div
      className="flex flex-col flex-1 h-[calc(100dvh-68px)] overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 90% 8%, rgba(201,228,246,0.28) 0%, transparent 40%), radial-gradient(circle at 8% 92%, rgba(246,209,190,0.2) 0%, transparent 40%), #FAF7F2",
      }}
    >
      {/* ── Studio Header ──────────────────────────────── */}
      <div
        className="flex-shrink-0 px-4 md:px-6 py-3.5"
        style={{
          background: "rgba(250, 247, 242, 0.9)",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid #E4DFD6",
        }}
      >
        <div className="max-w-[820px] mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative flex-shrink-0">
              <div
                className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#FFFDFA] shadow-sm"
                style={{ background: "#DCECF7" }}
              >
                <Image
                  src="/companion-illustration.png"
                  alt="Avatar Lumi AI"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <span
                className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#FAF7F2]"
                style={{ background: isLoading ? "#4A84B0" : "#5B7B64" }}
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-heading font-semibold text-base truncate" style={{ color: "#24303F" }}>
                  {COMPANION_NAME}
                </h1>
                <span
                  className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: "#E6F1FA", color: "#2D5F86", border: "1px solid #C6DDF0" }}
                >
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  AI Chat
                </span>
              </div>
              <p className="text-xs truncate" style={{ color: "#526171" }}>
                {isLoading ? "lagi nyimak dan nulis balasan…" : "teman refleksimu · ditenagai DeepSeek"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <span
              className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full"
              style={{ background: "#EDF3EE", color: "#43634C" }}
            >
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Privat
            </span>

            {hasMessages && (
              <button
                type="button"
                onClick={handleNewChat}
                id="reflection-new-chat-btn"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-full transition-colors cursor-pointer hover:bg-[#EFEAE1]"
                style={{
                  background: "#FFFDFA",
                  color: "#24303F",
                  border: "1px solid #DDD6CA",
                }}
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Obrolan baru</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Conversation Area ──────────────────────────── */}
      <div className="flex-1 overflow-y-auto ruang-scroll px-4 md:px-6 py-6 md:py-8">
        <div className="max-w-[820px] mx-auto flex flex-col gap-6">
          {/* Date pill */}
          <div className="flex justify-center">
            <span
              className="text-xs font-medium px-3.5 py-1 rounded-full"
              style={{
                background: "#F0EBE3",
                color: "#526171",
              }}
            >
              {todayFormatted}
            </span>
          </div>

          {/* Opening greeting card */}
          <ReflectionCard
            content={`Hai. Pelan-pelan aja di sini.\n\nKalau ada yang lagi numpuk di kepala atau sekadar pengin cerita hal kecil hari ini, aku siap dengerin.`}
            canCopy={false}
          />

          {/* Smart Prompt Starters (when chat hasn't started) */}
          {!hasMessages && (
            <div className="pt-2 animate-fadeInUp animation-delay-100">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3 pl-1" style={{ color: "#556476" }}>
                Bingung mulai dari mana? Pilih salah satu:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {PROMPT_STARTERS.map((starter) => {
                  const Icon = starter.icon;
                  return (
                    <button
                      key={starter.title}
                      type="button"
                      onClick={() => sendPrompt(starter.prompt)}
                      disabled={isLoading}
                      className="text-left p-4 rounded-2xl transition-all duration-200 cursor-pointer hover:-translate-y-0.5 hover:border-[#7FAFD4] focus-visible:outline-2 focus-visible:outline-[#4A84B0] disabled:opacity-60"
                      style={{
                        background: "#FFFDFA",
                        border: "1px solid #E4DFD6",
                        boxShadow: "0 4px 14px rgba(36, 48, 63, 0.03)",
                      }}
                    >
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center mb-2.5"
                        style={{ background: starter.bg }}
                      >
                        <Icon className="w-4 h-4" style={{ color: starter.color }} aria-hidden="true" />
                      </div>
                      <p className="text-sm font-semibold mb-1" style={{ color: "#24303F" }}>
                        {starter.title}
                      </p>
                      <p className="text-xs leading-relaxed line-clamp-2" style={{ color: "#526171" }}>
                        {starter.prompt}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Conversation messages */}
          {messages.map((msg) => {
            const content =
              msg.parts
                ?.filter((p) => p.type === "text")
                .map((p) => p.text ?? "")
                .join("") ?? "";
            const time = getMessageTime(msg.id);

            return msg.role === "user" ? (
              <JournalEntry key={msg.id} content={content} timestamp={time} />
            ) : (
              <ReflectionCard key={msg.id} content={content} timestamp={time} />
            );
          })}

          {/* Thinking / typing state */}
          {status === "submitted" && (
            <div className="flex items-start gap-3 animate-fadeIn">
              <div
                className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-[#D8E2EB]"
                style={{ background: "#DCECF7" }}
              >
                <Image
                  src="/companion-illustration.png"
                  alt="Lumi"
                  width={32}
                  height={32}
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="px-5 py-3.5"
                style={{
                  background: "linear-gradient(135deg, #EEF6FC 0%, #F7F2EB 100%)",
                  border: "1px solid #D9E4ED",
                  borderRadius: "0.4rem 1.5rem 1.5rem 1.5rem",
                }}
              >
                <BreathingDots />
              </div>
            </div>
          )}

          {/* Actionable Error State */}
          {error && (
            <div
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl animate-fadeIn"
              style={{
                background: "#FDF1F1",
                border: "1px solid #EFCACA",
              }}
              role="alert"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  className="w-4 h-4 flex-shrink-0 mt-0.5"
                  style={{ color: "#B83B3B" }}
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed" style={{ color: "#7F2929" }}>
                  <p className="font-semibold">Ups, koneksi ke Lumi sempat terputus.</p>
                  <p>Coba kirim ulang ya, atau pastiin API key DeepSeek di `.env` sudah benar.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => regenerate()}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full cursor-pointer flex-shrink-0"
                style={{
                  background: "#FFFFFF",
                  color: "#7F2929",
                  border: "1px solid #E5B4B4",
                }}
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Coba lagi
              </button>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* ── Composer Footer ────────────────────────────── */}
      <div
        className="flex-shrink-0 px-4 md:px-6 pt-3 pb-4"
        style={{
          background: "rgba(250, 247, 242, 0.94)",
          backdropFilter: "blur(14px)",
          borderTop: "1px solid #E4DFD6",
        }}
      >
        <div className="max-w-[820px] mx-auto flex flex-col gap-2.5">
          {/* Quick mood context selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <span className="text-[11px] font-medium flex-shrink-0 mr-1" style={{ color: "#556476" }}>
              Moodmu:
            </span>
            {MOOD_OPTIONS.map((mood) => {
              const active = selectedMood === mood.label;
              return (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() => setSelectedMood(active ? null : mood.label)}
                  className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full flex-shrink-0 transition-all cursor-pointer"
                  style={{
                    background: active ? "#E6F1FA" : "#FFFDFA",
                    color: active ? "#2D5F86" : "#526171",
                    border: active ? "1px solid #7FAFD4" : "1px solid #E4DFD6",
                  }}
                >
                  <span aria-hidden="true">{mood.emoji}</span>
                  {mood.label}
                </button>
              );
            })}
          </div>

          {/* Input card */}
          <div
            className="relative flex items-end rounded-3xl transition-all"
            style={{
              background: "#FFFDFA",
              border: "1px solid #DDD6CA",
              boxShadow: "0 6px 22px rgba(36, 48, 63, 0.05)",
            }}
          >
            <textarea
              ref={inputRef}
              value={inputValue}
              onChange={handleTextareaInput}
              onKeyDown={handleKeyDown}
              id="reflection-input"
              placeholder={
                selectedMood
                  ? `Lagi ngerasa ${selectedMood.toLowerCase()} ya… mau cerita apa?`
                  : "Tulis apa aja yang lagi di pikiranmu…"
              }
              rows={1}
              disabled={isLoading}
              className="w-full bg-transparent outline-none resize-none overflow-y-auto font-journal py-4 pl-5 pr-16"
              style={{
                color: "#24303F",
                fontSize: "0.975rem",
                lineHeight: 1.65,
                minHeight: 56,
                maxHeight: 168,
              }}
            />

            {isLoading ? (
              <button
                type="button"
                onClick={() => stop()}
                id="reflection-stop-btn"
                aria-label="Hentikan balasan"
                className="absolute right-2.5 bottom-2.5 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-[#3B6F99]"
                style={{
                  background: "#4A84B0",
                  color: "#FFFFFF",
                }}
              >
                <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => sendPrompt(inputValue)}
                disabled={!inputValue.trim()}
                id="reflection-send-btn"
                aria-label="Kirim refleksi"
                className="absolute right-2.5 bottom-2.5 w-10 h-10 rounded-full flex items-center justify-center transition-all"
                style={{
                  background: inputValue.trim() ? "#4A84B0" : "#EAE4DA",
                  color: inputValue.trim() ? "#FFFFFF" : "#64748B",
                  cursor: inputValue.trim() ? "pointer" : "not-allowed",
                  boxShadow: inputValue.trim()
                    ? "0 4px 12px rgba(74, 132, 176, 0.3)"
                    : "none",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M8 13V3M8 3L3.5 7.5M8 3L12.5 7.5"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-1 text-[11px] px-1" style={{ color: "#64748B" }}>
            <p>
              <kbd className="px-1.5 py-0.5 rounded bg-[#EAE4DA] text-[#334155]">Enter</kbd> kirim ·{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-[#EAE4DA] text-[#334155]">Shift+Enter</kbd> baris baru
            </p>
            <p>
              Bukan pengganti bantuan profesional ·{" "}
              <Link href="/disclaimer" className="underline hover:text-[#2D5F86]">
                Baca disclaimer
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
