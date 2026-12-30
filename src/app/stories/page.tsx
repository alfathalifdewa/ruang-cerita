import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Cerita | RUANG",
  description: "Kumpulan cerita dan refleksi anonim dari orang-orang di RUANG.",
};

// Mock data for stories
const mockStories = [
  {
    id: "1",
    title: "Pagi yang Tenang",
    preview: "Dulu aku selalu langsung nyari HP pas bangun tidur. Hari ini, aku bikin kopi terus duduk aja dekat jendela sepuluh menit. Awalnya aneh banget, tapi terus...",
    date: "24 Juni 2026",
    theme: "Tenang"
  },
  {
    id: "2",
    title: "Beban dari Ekspektasi",
    preview: "Kadang rasanya kayak lagi bawa jadwal semua orang di kepala sendiri. Nulis semuanya di sini bikin aku sadar betapa sedikitnya waktu yang aku sisain buat ritmeku sendiri.",
    date: "21 Juni 2026",
    theme: "Jernih"
  },
  {
    id: "3",
    title: "Ngelepas yang Kemarin",
    preview: "Aku kepikiran terus sama satu kesalahan di kerjaan. Hal kecil sebenernya, tapi makin lama makin gede di kepala. Ngakuin hal itu jadi langkah awal biar bisa pelan-pelan lepas.",
    date: "18 Juni 2026",
    theme: "Lega"
  },
  {
    id: "4",
    title: "Nemu Kata yang Pas",
    preview: "Aku nggak tahu gimana jelasin perasaanku sampai akhirnya mulai ngetik aja tanpa arah. Ternyata aku bukan marah, aku cuma capek.",
    date: "14 Juni 2026",
    theme: "Sadar"
  }
];

export default function StoriesPage() {
  return (
    <div className="flex-1 py-16 px-6 md:py-24" style={{ background: "#FAF7F2" }}>
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-16 animate-fadeInUp">
          <h1 className="font-heading text-4xl md:text-5xl mb-6" style={{ color: "#334155" }}>
            Cerita Bersama
          </h1>
          <p className="max-w-xl mx-auto text-lg leading-relaxed" style={{ color: "#64748B" }}>
            Refleksi anonim dari orang-orang yang lagi nyari ruang tenangnya.
            Kadang, tahu kalau kamu nggak sendirian ngerasain hal itu udah cukup bikin lega.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeInUp" style={{ animationDelay: "150ms" }}>
          {mockStories.map((story) => (
            <Link href={`/stories/${story.id}`} key={story.id}>
              <div 
                className="group h-full p-8 transition-all duration-300 hover:-translate-y-1"
                style={{ 
                  background: "#FDFAF6",
                  border: "1px solid #E8E5DF",
                  borderRadius: "1.5rem",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
                  cursor: "pointer"
                }}
              >
                <div className="flex justify-between items-center mb-6">
                  <span 
                    className="text-xs font-semibold px-3 py-1 rounded-full" 
                    style={{ background: "#E6F1FA", color: "#2D5F86" }}
                  >
                    {story.theme}
                  </span>
                  <span className="text-xs" style={{ color: "#64748B" }}>
                    {story.date}
                  </span>
                </div>
                
                <h2 className="font-heading text-xl md:text-2xl mb-4 transition-colors group-hover:text-[#7FAFD4]" style={{ color: "#334155" }}>
                  {story.title}
                </h2>
                
                <p className="font-journal leading-relaxed mb-6" style={{ color: "#475569", fontSize: "1.05rem" }}>
                  &ldquo;{story.preview}&rdquo;
                </p>
                
                <div className="flex items-center gap-2 mt-auto">
                  <span className="text-sm font-semibold transition-colors" style={{ color: "#43634C" }}>
                    Baca selengkapnya
                  </span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform group-hover:translate-x-1">
                    <path d="M3.33301 8H12.6663M12.6663 8L8.66634 4M12.6663 8L8.66634 12" stroke="#43634C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div
          className="mt-14 p-8 md:p-10 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-6 animate-fadeInUp"
          style={{
            background: "linear-gradient(135deg, #E8F2FA 0%, #FFFDFA 60%, #EDF3EE 100%)",
            border: "1px solid #D5E2ED",
            animationDelay: "250ms",
          }}
        >
          <div className="text-center md:text-left">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold mb-2" style={{ color: "#2D5F86" }}>
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Refleksi bareng Lumi AI
            </p>
            <h2 className="font-heading text-xl md:text-2xl font-semibold mb-1.5" style={{ color: "#24303F" }}>
              Ada cerita yang juga lagi kamu simpan?
            </h2>
            <p className="text-sm" style={{ color: "#526171" }}>
              Ceritain pelan-pelan ke Lumi. Tenang, santai, tanpa dihakimi.
            </p>
          </div>
          <Link href="/reflection" className="ruang-btn-primary flex-shrink-0">
            Ngobrol sekarang
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 text-center animate-fadeInUp" style={{ animationDelay: "300ms" }}>
          <p className="italic text-sm" style={{ color: "#64748B" }}>
            Cerita baru bakal ditambah pelan-pelan seiring waktu.
          </p>
        </div>
        
      </div>
    </div>
  );
}
