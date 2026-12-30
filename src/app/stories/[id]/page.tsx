import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

// Reuse mock data for the static generation
const mockStories = [
  {
    id: "1",
    title: "Pagi yang Tenang",
    content: "Dulu aku selalu langsung nyari HP pas bangun tidur. Sepuluh menit pertama hariku selalu diatur sama urusan mendadak orang lain, email baru, atau berita yang bikin panik.\n\nHari ini, aku bikin kopi terus duduk aja dekat jendela sepuluh menit. Awalnya aneh banget dan susah buat nggak megang HP. Tapi terus aku mulai perhatiin cahaya di atas daun, denger bunyi kulkas, dan ngerasain hangatnya gelas di tangan.\n\nHal kecil sih, tapi rasanya kayak berhasil ngambil balik sedikit bagian dari diriku sendiri.",
    date: "24 Juni 2026",
    theme: "Tenang"
  },
  {
    id: "2",
    title: "Beban dari Ekspektasi",
    content: "Kadang rasanya kayak lagi bawa jadwal semua orang di kepala sendiri. Ngingetin ulang tahun, nebak permintaan atasan, mastiin pasangan nggak lupa jadwalnya.\n\nNulis semuanya di sini bikin aku sadar betapa sedikitnya waktu yang aku sisain buat ritmeku sendiri. Aku terus-terusan nyamain langkah sama orang di sekitar.\n\nBesok aku mau coba jalan sesuai ritmeku sendiri, sehari aja dulu.",
    date: "21 Juni 2026",
    theme: "Jernih"
  },
  {
    id: "3",
    title: "Ngelepas yang Kemarin",
    content: "Aku kepikiran terus sama satu kesalahan di kerjaan. Hal kecil sebenernya — cuma typo di presentasi — tapi makin lama makin gede di kepala sampai aku ngerasa nggak becus sama sekali.\n\nNgakuin hal itu jadi langkah awal biar bisa pelan-pelan lepas. Aku tulis skenario paling buruknya di layar. Pas dibaca lagi, ternyata nggak semenakutkan itu. Cuma salah kecil. Aku juga boleh kok nggak sempurna.",
    date: "18 Juni 2026",
    theme: "Lega"
  },
  {
    id: "4",
    title: "Nemu Kata yang Pas",
    content: "Aku nggak tahu gimana jelasin perasaanku sampai akhirnya mulai ngetik aja tanpa arah. Tadinya aku kira aku marah sama temenku gara-gara dia batalin rencana kita.\n\nTernyata aku bukan marah, aku cuma capek banget. Sebenernya aku juga nggak pengin keluar rumah, cuma ngerasa nggak enak kalau nolak. Pas dia batalin, malah lega, dan aku keliru ngira rasa bersalah itu sebagai marah.\n\nKayaknya malam ini aku bikin teh aja terus baca buku.",
    date: "14 Juni 2026",
    theme: "Sadar"
  }
];

export function generateStaticParams() {
  return mockStories.map((story) => ({
    id: story.id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const story = mockStories.find((s) => s.id === id);

  if (!story) {
    return { title: "Cerita Nggak Ketemu | RUANG" };
  }

  return {
    title: `${story.title} | RUANG`,
    description: story.content.substring(0, 150) + "...",
  };
}

export default async function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const story = mockStories.find((s) => s.id === id);

  if (!story) {
    notFound();
  }

  return (
    <div className="flex-1 py-12 px-5 md:px-8 md:py-20 bg-[#FAF7F2]">
      <div className="max-w-2xl mx-auto">

        <Link
          href="/stories"
          className="inline-flex items-center gap-2 mb-8 min-h-[40px] text-sm font-semibold text-[#2B5B84] hover:text-[#1F4666] underline-offset-4 hover:underline"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M12.667 8H3.33366M3.33366 8L7.33366 12M3.33366 8L7.33366 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Kembali ke cerita
        </Link>

        <article>
          <div className="flex justify-between items-center mb-5 text-sm">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E7F0F7] text-[#1F4666]">
              {story.theme}
            </span>
            <span className="text-[#475569]">
              {story.date}
            </span>
          </div>

          <h1
            className="font-heading font-medium text-3xl md:text-5xl mb-8 leading-tight text-[#1C252E]"
            style={{ letterSpacing: "-0.02em" }}
          >
            {story.title}
          </h1>

          <div className="ruang-card p-7 md:p-10">
            <div className="font-journal leading-[1.85] whitespace-pre-wrap text-[#334155] text-[1.08rem]">
              {story.content}
            </div>
          </div>

          <div className="mt-12 text-center flex flex-col items-center gap-4">
            <p className="italic text-sm text-[#3B5944]">
              Makasih udah nemenin cerita ini.
            </p>
            <Link href="/reflection" className="ruang-btn-secondary">
              Ceritain versimu ke Lumi
            </Link>
          </div>
        </article>

      </div>
    </div>
  );
}
