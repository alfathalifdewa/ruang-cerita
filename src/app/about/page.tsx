import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang | RUANG",
  description: "Kenalan lebih dekat sama RUANG, tempat tenang buat ngobrol sama diri sendiri.",
};

export default function AboutPage() {
  return (
    <div className="flex-1 py-16 px-6 md:py-24" style={{ background: "#FAF7F2" }}>
      <div className="max-w-2xl mx-auto animate-fadeInUp">
        <h1 className="font-heading text-3xl md:text-5xl text-center mb-8" style={{ color: "#334155" }}>
          Tentang RUANG
        </h1>
        
        <div 
          className="p-8 md:p-12"
          style={{ 
            background: "#FDFAF6",
            border: "1px solid #E8E5DF",
            borderRadius: "1.5rem",
            boxShadow: "0 10px 30px rgba(0,0,0,0.02)"
          }}
        >
          <div className="prose prose-slate max-w-none font-journal leading-relaxed" style={{ color: "#475569", fontSize: "1.1rem" }}>
            <p className="mb-6">
              RUANG lahir dari satu kebutuhan sederhana: tempat yang tenang buat mikir.
            </p>
            <p className="mb-6">
              Di dunia yang penuh notifikasi, scrolling tanpa ujung, dan hal-hal yang terus minta perhatian kita, kadang kita jadi lupa cara dengerin pikiran sendiri. RUANG dibikin sebagai kebalikan dari semua keramaian itu. Ini bukan media sosial, bukan juga platform yang ngejar klik. Anggap aja kayak benda tenang yang selalu ada di atas mejamu.
            </p>
            <p className="mb-6">
              Bayangin aja lagi buka buku catatan baru, nyalain lampu meja kecil, terus duduk sebentar buat dengerin dirimu sendiri.
            </p>
            <h2 className="text-xl font-heading mb-4 mt-8" style={{ color: "#334155" }}>Cara Kami Melihatnya</h2>
            <ul className="list-none pl-0 space-y-4">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full" style={{ background: "#A8BCA1" }}></span>
                <span><strong>Tenang dari Desainnya:</strong> Tiap warna, bayangan, dan gerak sengaja dibikin lembut biar nggak bikin capek mata.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full" style={{ background: "#A8BCA1" }}></span>
                <span><strong>Aman buat Perasaanmu:</strong> Teman cerita yang privat dan santai buat bantu kamu ngerapiin perasaan tanpa takut dihakimi.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full" style={{ background: "#A8BCA1" }}></span>
                <span><strong>Simpel dan Apa Adanya:</strong> Terinspirasi dari ketenangan ala Jepang dan desain simpel Skandinavia, semua yang nggak perlu sengaja disingkirin.</span>
              </li>
            </ul>
            <p className="mt-8 italic" style={{ color: "#94A3B8" }}>
              Tarik napas pelan-pelan. Di sini nggak ada yang buru-buru.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
