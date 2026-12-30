import Link from "next/link";

// Decorative floating leaf SVG
function FooterLeaf({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      width="18"
      height="24"
      viewBox="0 0 18 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      aria-hidden="true"
    >
      <path
        d="M9 2C9 2 2 8 2 15C2 19.418 5.134 23 9 23C12.866 23 16 19.418 16 15C16 8 9 2 9 2Z"
        fill="#B7C9BE"
        opacity="0.5"
      />
      <path
        d="M9 23V10"
        stroke="#A8BCA1"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

export function Footer() {
  const footerLinks = [
    { href: "/about", label: "Tentang" },
    { href: "/privacy", label: "Privasi" },
    { href: "/contact", label: "Kontak" },
    { href: "/disclaimer", label: "Disclaimer" },
  ];

  return (
    <footer
      style={{
        background: "#F6F0E8",
        borderTop: "1px solid #E8E5DF",
      }}
    >
      <div
        className="container mx-auto px-6 py-12 max-w-[1200px]"
      >
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          {/* Brand */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <FooterLeaf />
              <span
                className="font-heading font-semibold text-lg tracking-wide"
                style={{ color: "#334155", letterSpacing: "0.08em" }}
              >
                RUANG
              </span>
            </div>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: "#64748B" }}
            >
              Tempat tenang yang dibikin dengan hangat.
            </p>
            <p
              className="text-xs"
              style={{ color: "#94A3B8" }}
            >
              Ruang santai buat tarik napas, nulis, dan didengerin.
            </p>
          </div>

          {/* Decorative leaves cluster */}
          <div className="hidden md:flex items-end gap-1 animate-float-slow opacity-60">
            <FooterLeaf style={{ transform: "rotate(-15deg)", marginBottom: "4px" }} />
            <FooterLeaf style={{ transform: "scale(1.3)", marginBottom: "-2px" }} />
            <FooterLeaf style={{ transform: "rotate(12deg)", marginBottom: "6px" }} />
          </div>

          {/* Nav links */}
          <nav
            className="flex flex-wrap gap-x-6 gap-y-3"
            aria-label="Navigasi footer"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200 hover:text-[#334155]"
                style={{ color: "#64748B" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div
          className="h-px w-full mb-6"
          style={{ background: "linear-gradient(to right, transparent, #E8E5DF, transparent)" }}
        />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs" style={{ color: "#64748B" }}>
          <p>© {new Date().getFullYear()} RUANG. Semua hak dilindungi.</p>
          <p className="font-journal italic" style={{ color: "#64748B" }}>
            &ldquo;Makin tenang pikiranmu, makin jelas kamu bisa denger diri sendiri.&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
