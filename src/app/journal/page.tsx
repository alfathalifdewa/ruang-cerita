"use client";

import { useState } from "react";
import { ArrowRight, PenLine, Search, Sparkles } from "lucide-react";
import Link from "next/link";

// ── Decorative SVGs ─────────────────────────────────────

function LeafAccent({ size = 10 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round(size * 1.4)} viewBox="0 0 10 14" fill="none" aria-hidden="true">
      <path d="M5 1C5 1 1 4.5 1 8.5C1 11.142 2.791 13 5 13C7.209 13 9 11.142 9 8.5C9 4.5 5 1 5 1Z"
        fill="#B7C9BE" opacity="0.55" />
      <line x1="5" y1="13" x2="5" y2="6" stroke="#5B7B64" strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

// ── Mood options ────────────────────────────────────────

const moods = [
  { emoji: "🌟", label: "Cerah", bg: "#FEF9C3" },
  { emoji: "😊", label: "Baik", bg: "#DCFCE7" },
  { emoji: "🌿", label: "Tenang", bg: "#F0F7ED" },
  { emoji: "☁️", label: "Biasa aja", bg: "#F1F5F9" },
  { emoji: "🌧️", label: "Berat", bg: "#EFF6FF" },
];

// ── Sidebar filter tabs ─────────────────────────────────

const filters = [
  { id: "all", label: "Semua Catatan", icon: "📖" },
  { id: "favorites", label: "Favorit", icon: "🌸" },
  { id: "archived", label: "Arsip", icon: "🗂️" },
];

// ── Mock data ───────────────────────────────────────────

const mockJournalEntries = [
  {
    id: "1",
    date: "24 Juni 2026",
    time: "08:15",
    title: "Ngopi pagi",
    preview: "Duduk di dekat jendela hari ini sambil liatin daun bergerak. Aneh sih betapa susahnya cuma diam doang, tapi rasanya enak banget.",
    mood: "Tenang",
    emoji: "🌿",
    moodBg: "#EDF3EE",
    favorite: true,
    archived: false,
  },
  {
    id: "2",
    date: "22 Juni 2026",
    time: "21:30",
    title: "Malam yang agak berat",
    preview: "Lagi ngerasa kewalahan sama semua yang harus dikerjain minggu ini. Perlu diingetin lagi buat jalanin satu per satu aja.",
    mood: "Berat",
    emoji: "🌧️",
    moodBg: "#E6F1FA",
    favorite: false,
    archived: false,
  },
  {
    id: "3",
    date: "20 Juni 2026",
    time: "10:00",
    title: "Jalan santai",
    preview: "Sempet jalan keluar tanpa bawa HP. Udaranya kerasa seger banget. Kayaknya harus lebih sering begini deh.",
    mood: "Baik",
    emoji: "😊",
    moodBg: "#E8F5EB",
    favorite: true,
    archived: true,
  }
];

// ══════════════════════════════════════════════════════════
// JOURNAL PAGE
// ══════════════════════════════════════════════════════════

export default function JournalPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeMood, setActiveMood] = useState<string | null>(null);

  const filteredEntries = mockJournalEntries.filter(entry => {
    if (activeFilter === "favorites" && !entry.favorite) return false;
    if (activeFilter === "archived" && !entry.archived) return false;
    if (activeFilter === "all" && entry.archived) return false;
    if (activeMood && entry.mood !== activeMood) return false;
    if (searchQuery && !entry.title.toLowerCase().includes(searchQuery.toLowerCase()) && !entry.preview.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div
      className="min-h-screen"
      style={{ background: "#FAF7F2" }}
    >
      <div className="container mx-auto px-6 py-12 max-w-[1100px]">

        {/* ── Page Header ─────────────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 animate-fadeInUp">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <LeafAccent size={12} />
              <p
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: "#43634C" }}
              >
                Ruang pribadimu
              </p>
            </div>
            <h1
              className="font-heading font-semibold"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "#334155" }}
            >
              Jurnalmu
            </h1>
            <p className="mt-2 text-sm" style={{ color: "#64748B" }}>
              Tempat aman buat nyimpen isi pikiran dan refleksimu.
            </p>
          </div>

          <Link
            href="/reflection"
            id="journal-new-entry-btn"
            className="ruang-btn-primary flex-shrink-0"
          >
            <PenLine className="w-4 h-4" aria-hidden="true" />
            Catatan Baru
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* ── Sidebar ───────────────────────────────── */}
          <aside className="space-y-6 animate-fadeInUp" style={{ animationDelay: "100ms" }}>
            {/* Search */}
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                style={{ color: "#94A3B8" }}
              />
              <input
                id="journal-search-input"
                type="text"
                placeholder="Cari catatan…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full outline-none text-sm"
                style={{
                  background: "#FDFAF6",
                  border: "1px solid #E8E5DF",
                  borderRadius: "1.25rem",
                  padding: "12px 16px 12px 44px",
                  color: "#334155",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
                  transition: "border-color 0.3s ease",
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#7FAFD4"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "#E8E5DF"; }}
              />
            </div>

            {/* Filters */}
            <nav className="flex flex-col gap-1" aria-label="Filter jurnal">
              {filters.map((f) => (
                <button
                  key={f.id}
                  id={`journal-filter-${f.id}`}
                  onClick={() => setActiveFilter(f.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-left transition-all duration-200"
                  style={{
                    background: activeFilter === f.id ? "#E6F1FA" : "transparent",
                    color: activeFilter === f.id ? "#2D5F86" : "#526171",
                    borderRadius: "1rem",
                    border: activeFilter === f.id ? "1px solid #C6DDF0" : "1px solid transparent",
                  }}
                  onMouseEnter={(e) => {
                    if (activeFilter !== f.id) {
                      e.currentTarget.style.background = "rgba(0,0,0,0.02)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeFilter !== f.id) {
                      e.currentTarget.style.background = "transparent";
                    }
                  }}
                >
                  <span>{f.icon}</span>
                  {f.label}
                </button>
              ))}
            </nav>

            {/* Mood tracker */}
            <div
              className="p-5"
              style={{
                background: "#FDFAF6",
                border: "1px solid #E8E5DF",
                borderRadius: "1.5rem",
                boxShadow: "0 4px 16px rgba(0,0,0,0.03)",
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <LeafAccent />
                <h3
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "#526171" }}
                >
                  Mood hari ini
                </h3>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {moods.map((mood) => (
                  <button
                    key={mood.label}
                    id={`journal-mood-${mood.label.toLowerCase()}`}
                    onClick={() => setActiveMood(activeMood === mood.label ? null : mood.label)}
                    title={mood.label}
                    className="transition-all duration-200"
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: activeMood === mood.label ? mood.bg : "transparent",
                      border: activeMood === mood.label
                        ? `2px solid rgba(0,0,0,0.08)`
                        : "2px solid #E8E5DF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 16,
                      cursor: "pointer",
                      transform: activeMood === mood.label ? "scale(1.15)" : "scale(1)",
                      boxShadow: activeMood === mood.label ? "0 2px 8px rgba(0,0,0,0.08)" : "none",
                    }}
                  >
                    {mood.emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Lumi AI helper card */}
            <div
              className="p-5 rounded-3xl flex flex-col gap-3"
              style={{
                background: "linear-gradient(145deg, #E8F2FA 0%, #EDF3EE 100%)",
                border: "1px solid #CFDDE9",
              }}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" style={{ color: "#346890" }} aria-hidden="true" />
                <p className="text-sm font-semibold" style={{ color: "#24303F" }}>
                  Bingung mau nulis apa?
                </p>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "#526171" }}>
                Ngobrol dulu aja sama Lumi AI biar isi pikiranmu lebih kerasa rapi.
              </p>
              <Link
                href="/reflection"
                className="inline-flex items-center gap-1 text-xs font-semibold"
                style={{ color: "#2D5F86" }}
              >
                Buka Lumi AI
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>

          {/* ── Entries Area ──────────────────────────── */}
            <main className="md:col-span-3 animate-fadeInUp" style={{ animationDelay: "200ms" }}>

              {filteredEntries.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center text-center py-20"
                  style={{
                    background: "#FDFAF6",
                    border: "1.5px dashed #E8E5DF",
                    borderRadius: "2rem",
                    minHeight: 360,
                  }}
                >
                  {/* Decorative journal icon */}
                  <div
                    className="flex flex-col items-center mb-6 animate-float"
                    style={{ opacity: 0.7 }}
                  >
                    <div className="flex gap-1 mb-1">
                      <LeafAccent size={14} />
                      <LeafAccent size={18} />
                      <LeafAccent size={14} />
                    </div>
                    <div
                      style={{
                        width: 56,
                        height: 68,
                        background: "linear-gradient(135deg, #C9E4F6 0%, #DDEEF8 100%)",
                        borderRadius: "0.5rem 1rem 1rem 0.5rem",
                        border: "1px solid #E8E5DF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <div className="flex flex-col gap-1.5 px-2">
                        {[1, 0.7, 0.85].map((w, i) => (
                          <div
                            key={i}
                            style={{
                              height: 4,
                              background: "rgba(127,175,212,0.4)",
                              borderRadius: 2,
                              width: `${w * 100}%`,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <h3
                    className="font-heading font-semibold text-lg mb-2"
                    style={{ color: "#334155" }}
                  >
                    Belum ada catatan yang ketemu
                  </h3>
                  <p
                    className="text-sm leading-relaxed max-w-xs mb-8"
                    style={{ color: "#64748B" }}
                  >
                    Tarik napas dulu, terus mulai nulis pas kamu udah siap.
                  </p>
                  <Link
                    href="/reflection"
                    id="journal-start-writing-btn"
                    className="font-medium text-sm transition-colors duration-200"
                    style={{ color: "#7FAFD4" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "#6FA0C8"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "#7FAFD4"; }}
                  >
                    ✦ Mulai nulis
                  </Link>
                </div>
              ) : (
                <div className="grid gap-6">
                  {filteredEntries.map((entry) => (
                    <div
                      key={entry.id}
                      className="p-6 md:p-8 transition-all duration-300 hover:-translate-y-1"
                      style={{
                        background: "#FDFAF6",
                        border: "1px solid #E8E5DF",
                        borderRadius: "1.5rem",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
                        cursor: "pointer"
                      }}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex items-center justify-center rounded-full"
                            style={{
                              width: 32,
                              height: 32,
                              background: entry.moodBg,
                              fontSize: "14px"
                            }}
                          >
                            {entry.emoji}
                          </div>
                          <div>
                            <p className="font-heading text-lg font-medium" style={{ color: "#334155" }}>{entry.title}</p>
                            <p className="text-xs mt-0.5" style={{ color: "#64748B" }}>{entry.date} jam {entry.time}</p>
                          </div>
                        </div>
                      </div>
                      <p className="font-journal leading-relaxed text-[1.05rem]" style={{ color: "#475569" }}>
                        &ldquo;{entry.preview}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </main>
        </div>
      </div>
    </div>
  );
}
