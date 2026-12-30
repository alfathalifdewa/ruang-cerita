import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kebijakan Privasi | RUANG",
  description: "Cara RUANG menjaga privasi dan datamu.",
};

export default function PrivacyPage() {
  return (
    <div className="flex-1 py-16 px-6 md:py-24" style={{ background: "#FAF7F2" }}>
      <div className="max-w-3xl mx-auto animate-fadeInUp">
        <h1 className="font-heading text-3xl md:text-5xl mb-4" style={{ color: "#334155" }}>
          Kebijakan Privasi
        </h1>
        <p className="mb-12" style={{ color: "#94A3B8" }}>
          Terakhir diperbarui: 24 Juni 2026
        </p>
        
        <div 
          className="p-8 md:p-12"
          style={{ 
            background: "#FDFAF6",
            border: "1px solid #E8E5DF",
            borderRadius: "1.5rem",
            boxShadow: "0 10px 30px rgba(0,0,0,0.02)"
          }}
        >
          <div className="prose prose-slate max-w-none leading-relaxed" style={{ color: "#475569" }}>
            <p className="mb-6">
              Di RUANG, kami percaya isi pikiran dan catatan pribadimu itu ya cuma milik kamu sendiri. Kami bikin tempat ini supaya kamu bisa cerita dan nulis dengan tenang, tanpa perlu was-was.
            </p>
            
            <h2 className="text-xl font-heading mb-4 mt-10" style={{ color: "#334155" }}>1. Data yang Kami Simpan</h2>
            <p className="mb-6">
              Kami cuma ngumpulin data seminim mungkin yang memang perlu biar layanan ini jalan. Misalnya info akun dasar (kayak email kalau kamu bikin akun), plus catatan jurnal atau refleksi yang kamu pilih buat disimpan.
            </p>
            
            <h2 className="text-xl font-heading mb-4 mt-10" style={{ color: "#334155" }}>2. Data Kamu Dipakai buat Apa?</h2>
            <p className="mb-6">
              Tulisanmu tetap punyamu. Kami nggak pakai curhatanmu buat iklan, dan nggak bakal dijual ke pihak lain. Semuanya cuma disimpan biar bisa kamu buka lagi kapan pun kamu balik ke sini.
            </p>
            
            <h2 className="text-xl font-heading mb-4 mt-10" style={{ color: "#334155" }}>3. Keamanan Data</h2>
            <p className="mb-6">
              Kami pakai standar keamanan yang umum digunakan buat lindungin datamu. Koneksi kamu ke RUANG juga dienkripsi, jadi ceritamu tetap aman di antara kamu dan layarmu.
            </p>
            
            <h2 className="text-xl font-heading mb-4 mt-10" style={{ color: "#334155" }}>4. Kendali Ada di Kamu</h2>
            <p className="mb-6">
              Kamu punya kendali penuh atas datamu. Kamu bebas ekspor catatan, hapus refleksi tertentu, atau hapus akun sekaligus semua data yang terhubung kapan aja kamu mau.
            </p>

            <div className="mt-12 pt-8" style={{ borderTop: "1px solid #E8E5DF" }}>
              <p className="text-sm italic" style={{ color: "#94A3B8" }}>
                Kalau ada pertanyaan soal privasimu, mampir aja ke halaman <a href="/contact" style={{ color: "#7FAFD4", textDecoration: "underline" }}>Kontak</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
