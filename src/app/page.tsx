import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Feather,
  HeartHandshake,
  Lock,
  MessageCircleHeart,
  PenLine,
  Sparkles,
  Zap,
} from "lucide-react";

// ── Decorative SVG elements ─────────────────────────────

function LeafSmall({ className }: { className?: string }) {
  return (
    <svg
      width="14"
      height="20"
      viewBox="0 0 14 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 1C7 1 1 6 1 12C1 15.866 3.686 19 7 19C10.314 19 13 15.866 13 12C13 6 7 1 7 1Z"
        fill="#B7C9BE"
        opacity="0.55"
      />
      <line
        x1="7"
        y1="19"
        x2="7"
        y2="9"
        stroke="#5B7B64"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}

function SoftDot({ size = 6, color = "#C9E4F6" }: { size?: number; color?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        opacity: 0.8,
      }}
    />
  );
}

function QuoteMark() {
  return (
    <svg width="36" height="28" viewBox="0 0 40 32" fill="none" aria-hidden="true">
      <path
        d="M0 32V20C0 13.333 2.667 7.333 8 2L12 6C9.333 8.667 8 12 8 16H16V32H0ZM24 32V20C24 13.333 26.667 7.333 32 2L36 6C33.333 8.667 32 12 32 16H40V32H24Z"
        fill="#C9E4F6"
      />
    </svg>
  );
}

// ── Data ────────────────────────────────────────────────

const aiHighlights = [
  {
    icon: HeartHandshake,
    title: "Dengerin dulu, nggak menghakimi",
    desc: "Lumi selalu validasi perasaanmu dulu sebelum ngasih pertanyaan balik yang lembut.",
    bg: "#E6F1FA",
    color: "#346890",
  },
  {
    icon: Zap,
    title: "Cepat & kerasa natural",
    desc: "Ditenagai DeepSeek — balasannya pendek, hangat, dan ngalir kayak temen beneran.",
    bg: "#EDF3EE",
    color: "#43634C",
  },
  {
    icon: MessageCircleHeart,
    title: "Pemantik obrolan & mood",
    desc: "Lagi bingung mau mulai cerita dari mana? Pilih mood atau klik topik buat langsung mulai.",
    bg: "#FBF0E9",
    color: "#8C5236",
  },
  {
    icon: Lock,
    title: "Ruang yang aman & tenang",
    desc: "Tanpa like, tanpa feed, tanpa keramaian. Fokus cuma buat ngerapiin isi kepalamu.",
    bg: "#F2EFE9",
    color: "#475569",
  },
];

const starterChips = [
  "Kepalaku lagi rame banget",
  "Lagi capek tapi nggak tahu kenapa",
  "Mau cerita hal kecil hari ini",
];

const features = [
  {
    id: "reflect",
    step: "01",
    href: "/reflection",
    icon: Sparkles,
    iconBg: "#E6F1FA",
    iconColor: "#346890",
    title: "Ngobrol bareng Lumi",
    desc: "Ceritain apa aja yang lagi ganjel. Lumi bantu kamu ngurai pikiran pelan-pelan lewat obrolan santai.",
    cta: "Buka Lumi AI",
    badge: "Update Baru",
  },
  {
    id: "write",
    step: "02",
    href: "/journal",
    icon: PenLine,
    iconBg: "#EDF3EE",
    iconColor: "#43634C",
    title: "Tulis jurnal bebas",
    desc: "Simpan pikiranmu di ruang pribadi yang bersih. Bebas nulis panjang atau pendek, kapan pun siap.",
    cta: "Buka jurnal",
  },
  {
    id: "read",
    step: "03",
    href: "/stories",
    icon: BookOpen,
    iconBg: "#FBF0E9",
    iconColor: "#8C5236",
    title: "Baca cerita sesama",
    desc: "Temukan refleksi anonim dari orang lain yang mungkin lagi ngerasain hal yang sama.",
    cta: "Jelajahi cerita",
  },
];

const stories = [
  {
    id: "1",
    tag: "Tenang",
    tagColor: "#43634C",
    tagBg: "#EDF3EE",
    readTime: "5 menit",
    title: "Pagi yang Tenang",
    excerpt: "Sepuluh menit tanpa HP di dekat jendela bikin hariku kerasa balik jadi milikku lagi.",
    gradientFrom: "#DCECF7",
    gradientTo: "#EEF6FC",
  },
  {
    id: "2",
    tag: "Jernih",
    tagColor: "#2D5F86",
    tagBg: "#E6F1FA",
    readTime: "4 menit",
    title: "Beban dari Ekspektasi",
    excerpt: "Nulis semuanya bikin aku sadar betapa jarangnya aku sisain waktu buat ritmeku sendiri.",
    gradientFrom: "#F9E2D4",
    gradientTo: "#FDF3EC",
  },
  {
    id: "3",
    tag: "Lega",
    tagColor: "#526171",
    tagBg: "#EFEAE1",
    readTime: "6 menit",
    title: "Ngelepas yang Kemarin",
    excerpt: "Kesalahan kecil yang tadinya kerasa gede di kepala, pelan-pelan reda setelah ditulis.",
    gradientFrom: "#E8ECE8",
    gradientTo: "#F4F6F4",
  },
];

// ══════════════════════════════════════════════════════════
// HOMEPAGE
// ══════════════════════════════════════════════════════════

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center">
      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        className="w-full relative overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 82% 20%, rgba(201,228,246,0.45) 0%, transparent 45%), radial-gradient(circle at 10% 85%, rgba(246,209,190,0.32) 0%, transparent 45%), linear-gradient(165deg, #FAF7F2 0%, #F5EFE6 100%)",
        }}
      >
        {/* Floating leaves */}
        <LeafSmall className="hidden md:block absolute top-[14%] left-[6%] animate-float animation-delay-500 opacity-40 pointer-events-none" />
        <LeafSmall className="hidden md:block absolute bottom-[18%] left-[44%] animate-float-slow animation-delay-1000 opacity-30 pointer-events-none" />

        <div className="container mx-auto px-5 md:px-6 max-w-[1200px] w-full py-16 md:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left — Copy */}
            <div className="lg:col-span-6 flex flex-col gap-6 items-start">
              {/* Highlight badge pointing to AI Chat update */}
              <a
                href="#lumi-update"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 hover:bg-[#D8EAF8] animate-fadeInUp"
                style={{
                  background: "#E6F1FA",
                  color: "#2D5F86",
                  border: "1px solid #C6DDF0",
                }}
              >
                <span
                  className="inline-flex items-center gap-1 font-semibold px-2 py-0.5 rounded-full text-[11px]"
                  style={{ background: "#4A84B0", color: "#FFFFFF" }}
                >
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  Update
                </span>
                <span>Lumi AI Chat sudah makin nyaman diajak ngobrol</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <h1
                className="font-heading font-semibold tracking-tight animate-fadeInUp animation-delay-100"
                style={{
                  fontSize: "clamp(2.4rem, 4.8vw, 3.75rem)",
                  color: "#24303F",
                  lineHeight: 1.12,
                }}
              >
                Kamu nggak harus
                <br />
                <span style={{ color: "#3B6F99" }}>nanggung semuanya</span>
                <br />
                sendirian.
              </h1>

              <p
                className="text-base md:text-lg leading-relaxed max-w-[46ch] animate-fadeInUp animation-delay-200"
                style={{ color: "#526171" }}
              >
                Curhat santai bareng <strong className="font-semibold" style={{ color: "#24303F" }}>Lumi AI</strong>, tulis jurnal pribadi, atau baca cerita sesama. Di RUANG, semua isi pikiranmu selalu disambut tanpa dihakimi.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1 animate-fadeInUp animation-delay-300">
                <Link href="/reflection" id="hero-start-chat-btn" className="ruang-btn-primary">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  Ngobrol sama Lumi
                </Link>
                <Link href="/journal" id="hero-start-writing-btn" className="ruang-btn-secondary">
                  <PenLine className="w-4 h-4" aria-hidden="true" />
                  Tulis jurnal
                </Link>
              </div>

              {/* Trust / vibe indicators */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-medium animate-fadeInUp animation-delay-500" style={{ color: "#556476" }}>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: "#5B7B64" }} />
                  Bahasa Indonesia santai
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: "#4A84B0" }} />
                  Ditenagai DeepSeek
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: "#C99752" }} />
                  Tanpa iklan & feed
                </span>
              </div>
            </div>

            {/* Right — Illustration + Floating Live Chat Preview */}
            <div className="lg:col-span-6 relative flex justify-center items-center animate-fadeIn animation-delay-200">
              <div
                className="relative w-full max-w-[440px] aspect-square"
                style={{
                  borderRadius: "2.25rem",
                  overflow: "hidden",
                  border: "1px solid rgba(228, 223, 214, 0.9)",
                  boxShadow: "0 20px 50px rgba(36, 48, 63, 0.08)",
                }}
              >
                <Image
                  src="/hero-illustration.png"
                  alt="Ilustrasi santai seseorang lagi baca di kamar hangat dengan lampu jamur"
                  fill
                  style={{ objectFit: "cover" }}
                  priority
                  sizes="(max-width: 1024px) 90vw, 440px"
                />
              </div>

              {/* Floating AI Chat Preview Card */}
              <Link
                href="/reflection"
                className="ruang-glass absolute -bottom-5 left-2 sm:left-4 md:-left-2 max-w-[290px] rounded-3xl p-4 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#4A84B0]"
              >
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center relative"
                      style={{ background: "linear-gradient(135deg, #DCECF7 0%, #EDF3EE 100%)" }}
                    >
                      <Feather className="w-3.5 h-3.5" style={{ color: "#346890" }} aria-hidden="true" />
                      <span
                        className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#FFFDFA]"
                        style={{ background: "#5B7B64" }}
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold leading-tight" style={{ color: "#24303F" }}>
                        Lumi AI
                      </p>
                      <p className="text-[11px] leading-tight" style={{ color: "#52735B" }}>
                        Online · siap dengerin
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5" style={{ color: "#346890" }} aria-hidden="true" />
                </div>
                <p
                  className="text-xs leading-relaxed rounded-2xl rounded-tl-md px-3 py-2"
                  style={{
                    background: "linear-gradient(135deg, #EEF6FC 0%, #F6F0E8 100%)",
                    color: "#24303F",
                  }}
                >
                  &ldquo;Kedengerannya hari ini berat ya. Mau pelan-pelan cerita bagian mana yang paling bikin capek?&rdquo;
                </p>
              </Link>

              {/* Floating mood pill */}
              <div
                className="ruang-glass hidden sm:flex absolute top-5 right-2 md:-right-2 rounded-2xl px-3.5 py-2.5 items-center gap-2.5 animate-float"
              >
                <span className="text-lg" aria-hidden="true">🌿</span>
                <div>
                  <p className="text-xs font-semibold leading-tight" style={{ color: "#24303F" }}>
                    Suasana tenang
                  </p>
                  <p className="text-[11px] leading-tight" style={{ color: "#556476" }}>
                    Balasan hangat & singkat
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── AI CHAT UPDATE SPOTLIGHT (BENTO) ─────────────── */}
      <section
        id="lumi-update"
        className="w-full ruang-section scroll-mt-16"
        style={{ background: "#FAF7F2" }}
      >
        <div className="container mx-auto px-5 md:px-6 max-w-[1200px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest mb-3"
                style={{ color: "#346890" }}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Sorotan Update
              </div>
              <h2
                className="font-heading font-semibold tracking-tight"
                style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.6rem)", color: "#24303F" }}
              >
                Kenalan lagi sama Lumi AI Chat
              </h2>
              <p className="mt-2.5 text-base max-w-[52ch] leading-relaxed" style={{ color: "#526171" }}>
                Sekarang ngobrol refleksi jadi jauh lebih ringan — pakai pemantik obrolan, pilihan mood, dan model DeepSeek yang responsif.
              </p>
            </div>
            <Link
              href="/reflection"
              className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-75 flex-shrink-0"
              style={{ color: "#346890" }}
            >
              Coba Lumi sekarang
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Large Interactive-Looking Chat Preview */}
            <div
              className="lg:col-span-7 rounded-[2rem] p-6 md:p-8 flex flex-col justify-between gap-6 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(145deg, #EDF5FC 0%, #F7F2EB 55%, #F0F5F1 100%)",
                border: "1px solid #D8E2EB",
                boxShadow: "0 16px 40px rgba(36, 48, 63, 0.05)",
              }}
            >
              {/* Mock Window Header */}
              <div
                className="flex items-center justify-between pb-4"
                style={{ borderBottom: "1px solid rgba(200, 212, 224, 0.55)" }}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <span
                      className="absolute inset-0 rounded-full animate-gentle-ring"
                      style={{ background: "rgba(74, 132, 176, 0.25)" }}
                    />
                    <div
                      className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#FFFDFA]"
                      style={{ background: "#DCECF7" }}
                    >
                      <Image
                        src="/companion-illustration.png"
                        alt="Avatar Lumi AI"
                        fill
                        style={{ objectFit: "cover" }}
                        sizes="40px"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-sm" style={{ color: "#24303F" }}>
                      Lumi
                    </p>
                    <p className="text-xs" style={{ color: "#43634C" }}>
                      Teman refleksi AI · DeepSeek V4.1
                    </p>
                  </div>
                </div>
                <span
                  className="text-[11px] font-medium px-3 py-1 rounded-full"
                  style={{
                    background: "rgba(255, 253, 250, 0.85)",
                    color: "#2D5F86",
                    border: "1px solid #D2E1EE",
                  }}
                >
                  Privat & santai
                </span>
              </div>

              {/* Sample Conversation */}
              <div className="flex flex-col gap-4 py-1">
                {/* User message */}
                <div className="flex justify-end">
                  <div
                    className="max-w-[85%] px-4 py-3 text-sm font-journal leading-relaxed"
                    style={{
                      background: "#FFFDFA",
                      color: "#24303F",
                      border: "1px solid #E4DFD6",
                      borderRadius: "1.25rem 1.25rem 0.35rem 1.25rem",
                      boxShadow: "0 4px 14px rgba(36, 48, 63, 0.04)",
                    }}
                  >
                    Hari ini kepalaku rame banget, rasanya nggak sempet napas.
                  </div>
                </div>

                {/* Lumi reply */}
                <div className="flex items-start gap-2.5">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                    style={{ background: "#DCECF7" }}
                  >
                    <Sparkles className="w-3.5 h-3.5" style={{ color: "#346890" }} aria-hidden="true" />
                  </div>
                  <div
                    className="max-w-[85%] px-4 py-3.5 text-sm leading-relaxed"
                    style={{
                      background: "rgba(255, 253, 250, 0.92)",
                      color: "#24303F",
                      border: "1px solid #D7E4EE",
                      borderRadius: "0.35rem 1.25rem 1.25rem 1.25rem",
                      boxShadow: "0 4px 14px rgba(36, 48, 63, 0.04)",
                    }}
                  >
                    Wajar banget kalau kerasa penuh kalau semuanya numpuk barengan. Pelan-pelan aja di sini.
                    <br />
                    <span className="inline-block mt-2" style={{ color: "#2D5F86" }}>
                      Dari semua hal yang muter di kepalamu, mana satu yang paling bikin berat sekarang?
                    </span>
                  </div>
                </div>
              </div>

              {/* Clickable Starter Chips */}
              <div className="pt-2">
                <p className="text-xs font-medium mb-2.5" style={{ color: "#526171" }}>
                  Coba klik pemantik buat langsung ngobrol:
                </p>
                <div className="flex flex-wrap gap-2">
                  {starterChips.map((chip) => (
                    <Link
                      key={chip}
                      href="/reflection"
                      className="text-xs font-medium px-3.5 py-2 rounded-full transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4A84B0] hover:text-[#2D5F86]"
                      style={{
                        background: "rgba(255, 253, 250, 0.9)",
                        color: "#334155",
                        border: "1px solid #D8D1C5",
                      }}
                    >
                      {chip}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Bento Grid: 4 AI Feature Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {aiHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="ruang-card p-5 flex items-start gap-4"
                  >
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{ background: item.bg }}
                    >
                      <Icon className="w-5 h-5" style={{ color: item.color }} aria-hidden="true" />
                    </div>
                    <div>
                      <h3
                        className="font-heading font-semibold text-base leading-snug mb-1"
                        style={{ color: "#24303F" }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: "#526171" }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW RUANG HELPS ──────────────────────────────── */}
      <section
        className="w-full ruang-section"
        style={{ background: "#F5EFE6" }}
      >
        <div className="container mx-auto px-5 md:px-6 max-w-[1200px]">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-3"
              style={{ color: "#43634C" }}
            >
              Pelan-pelan aja
            </p>
            <h2
              className="font-heading font-semibold mb-3"
              style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: "#24303F" }}
            >
              Cara RUANG nemenin kamu
            </h2>
            <p className="text-base leading-relaxed" style={{ color: "#526171" }}>
              Mulai dari ngobrol ringan sama AI, lanjut nulis jurnal, atau baca cerita yang bikin ngerasa nggak sendirian.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.id}
                  id={`feature-card-${feature.id}`}
                  href={feature.href}
                  className="ruang-card p-8 flex flex-col justify-between gap-6 group focus-visible:outline-2 focus-visible:outline-[#4A84B0]"
                >
                  <div className="flex flex-col gap-5">
                    <div className="flex items-center justify-between">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center"
                        style={{ background: feature.iconBg }}
                      >
                        <Icon className="w-5 h-5" style={{ color: feature.iconColor }} aria-hidden="true" />
                      </div>
                      <div className="flex items-center gap-2">
                        {feature.badge && (
                          <span
                            className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                            style={{ background: "#E6F1FA", color: "#2D5F86" }}
                          >
                            {feature.badge}
                          </span>
                        )}
                        <span
                          className="font-heading text-sm font-medium"
                          style={{ color: "#64748B" }}
                        >
                          {feature.step}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3
                        className="font-heading font-semibold text-xl mb-2 transition-colors group-hover:text-[#346890]"
                        style={{ color: "#24303F" }}
                      >
                        {feature.title}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: "#526171" }}>
                        {feature.desc}
                      </p>
                    </div>
                  </div>

                  <span
                    className="inline-flex items-center gap-1.5 text-sm font-semibold"
                    style={{ color: "#346890" }}
                  >
                    {feature.cta}
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURED STORIES ─────────────────────────────── */}
      <section
        className="w-full ruang-section"
        style={{ background: "#FAF7F2" }}
      >
        <div className="container mx-auto px-5 md:px-6 max-w-[1200px]">
          <div className="flex items-end justify-between mb-12 gap-4">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-2"
                style={{ color: "#43634C" }}
              >
                Sudut pandang
              </p>
              <h2
                className="font-heading font-semibold"
                style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: "#24303F" }}
              >
                Cerita Pilihan
              </h2>
              <p className="mt-2 text-sm md:text-base" style={{ color: "#526171" }}>
                Dari orang-orang lain yang juga lagi nyari ruang tenangnya.
              </p>
            </div>
            <Link
              href="/stories"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-75 flex-shrink-0"
              style={{ color: "#346890" }}
            >
              Lihat semua
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stories.map((story) => (
              <Link
                key={story.id}
                href={`/stories/${story.id}`}
                id={`story-card-${story.id}`}
                className="ruang-card overflow-hidden group flex flex-col focus-visible:outline-2 focus-visible:outline-[#4A84B0]"
              >
                {/* Cover image area */}
                <div
                  className="w-full h-36 relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${story.gradientFrom} 0%, ${story.gradientTo} 100%)`,
                  }}
                >
                  <div className="absolute bottom-4 right-4 flex gap-1.5 opacity-70">
                    <SoftDot size={6} color={story.tagColor} />
                    <SoftDot size={6} color={story.tagColor} />
                    <SoftDot size={6} color={story.tagColor} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex items-center gap-3">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{
                        background: story.tagBg,
                        color: story.tagColor,
                      }}
                    >
                      {story.tag}
                    </span>
                    <span className="text-xs" style={{ color: "#64748B" }}>
                      {story.readTime} baca
                    </span>
                  </div>
                  <h3
                    className="font-heading font-semibold text-lg leading-snug group-hover:text-[#346890] transition-colors duration-200"
                    style={{ color: "#24303F" }}
                  >
                    {story.title}
                  </h3>
                  <p className="text-sm font-journal leading-relaxed" style={{ color: "#526171" }}>
                    {story.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 sm:hidden text-center">
            <Link
              href="/stories"
              className="inline-flex items-center gap-1.5 text-sm font-semibold"
              style={{ color: "#346890" }}
            >
              Lihat semua cerita
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── DAILY QUOTE ──────────────────────────────────── */}
      <section
        className="w-full py-20 md:py-24 relative overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #FAF7F2 0%, #F5EFE6 100%)",
        }}
      >
        <LeafSmall className="hidden md:block absolute left-[7%] top-[24%] animate-leaf-drift opacity-30 pointer-events-none" />
        <LeafSmall className="hidden md:block absolute right-[8%] top-[42%] animate-leaf-drift animation-delay-2000 opacity-25 pointer-events-none" />

        <div className="container mx-auto px-5 md:px-6 max-w-[1200px] relative z-10">
          <div className="max-w-2xl mx-auto flex flex-col items-center gap-6 text-center">
            <QuoteMark />
            <blockquote>
              <p
                className="font-journal text-2xl md:text-3xl leading-relaxed italic"
                style={{ color: "#24303F" }}
              >
                &ldquo;Makin tenang pikiranmu, makin jelas kamu bisa denger diri sendiri.&rdquo;
              </p>
              <footer className="mt-5">
                <cite
                  className="text-xs font-semibold uppercase tracking-widest not-italic"
                  style={{ color: "#64748B" }}
                >
                  — Ram Dass
                </cite>
              </footer>
            </blockquote>
            <div className="flex items-center gap-3 pt-1">
              <SoftDot size={5} color="#7FAFD4" />
              <SoftDot size={8} color="#5B7B64" />
              <SoftDot size={5} color="#E8B496" />
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA STRIP ──────────────────────────────── */}
      <section className="w-full pb-20 pt-4 px-5 md:px-6" style={{ background: "#F5EFE6" }}>
        <div
          className="container mx-auto max-w-[1000px] rounded-[2.25rem] p-10 md:p-14 text-center flex flex-col items-center gap-5 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #E8F2FA 0%, #FFFDFA 55%, #EDF3EE 100%)",
            border: "1px solid #D8E2EB",
            boxShadow: "0 16px 40px rgba(36, 48, 63, 0.05)",
          }}
        >
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full"
            style={{ background: "#FFFDFA", color: "#2D5F86", border: "1px solid #C6DDF0" }}
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Lumi selalu online
          </span>
          <h2
            className="font-heading font-semibold"
            style={{ fontSize: "clamp(1.7rem, 3vw, 2.3rem)", color: "#24303F" }}
          >
            Ruang tenangmu lagi nungguin.
          </h2>
          <p className="max-w-md text-base leading-relaxed" style={{ color: "#526171" }}>
            Kapan pun kamu siap cerita atau sekadar nulis beberapa kalimat. Nggak ada tekanan, nggak usah buru-buru.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link href="/reflection" id="final-cta-btn" className="ruang-btn-primary">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              Mulai ngobrol sama Lumi
            </Link>
            <Link href="/journal" className="ruang-btn-secondary">
              Buka jurnalmu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
