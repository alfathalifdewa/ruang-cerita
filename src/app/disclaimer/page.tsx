import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer | RUANG",
  description: "Hal penting yang perlu kamu tahu sebelum pakai RUANG.",
};

export default function DisclaimerPage() {
  return (
    <div className="flex-1 py-16 px-6 md:py-24" style={{ background: "#FAF7F2" }}>
      <div className="max-w-3xl mx-auto animate-fadeInUp">
        <h1 className="font-heading text-3xl md:text-5xl mb-4" style={{ color: "#334155" }}>
          Disclaimer
        </h1>
        <p className="mb-12" style={{ color: "#94A3B8" }}>
          Baca sebentar ya, biar sama-sama jelas sebelum pakai RUANG.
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
            <h2 className="text-xl font-heading mb-4 mt-6" style={{ color: "#334155" }}>Bukan Pengganti Bantuan Profesional</h2>
            <p className="mb-6">
              RUANG dibikin sebagai tempat tenang buat refleksi diri dan nulis jurnal. Ini <strong>bukan</strong> alat medis, dan bukan pengganti layanan profesional kesehatan mental, terapi, atau saran dokter.
            </p>
            
            <p className="mb-6">
              Pertanyaan refleksi dan teman ngobrol di dalam RUANG cuma ditujukan buat bantu kamu ngerapiin pikiran. Semuanya nggak mendiagnosis, mengobati, atau ngasih solusi medis buat kondisi kesehatan mental.
            </p>
            
            <h2 className="text-xl font-heading mb-4 mt-10" style={{ color: "#334155" }}>Kalau Lagi dalam Kondisi Darurat</h2>
            <p className="mb-6">
              Kalau kamu lagi ada di situasi krisis, ngerasa tertekan banget, atau kepikiran buat nyakitin diri sendiri, tolong langsung hubungin profesional, orang yang kamu percaya, atau layanan darurat terdekat ya. RUANG nggak bisa ngasih penanganan darurat.
            </p>
            
            <h2 className="text-xl font-heading mb-4 mt-10" style={{ color: "#334155" }}>Pakai Sesuai Kebutuhanmu</h2>
            <p className="mb-6">
              Dengan pakai RUANG, kamu paham kalau keputusan dan penggunaan platform ini sepenuhnya ada di tangan kamu sendiri. Gunakan pelan-pelan, sesuai nyamanmu, dan jangan ragu cari bantuan profesional kapan pun kamu butuh.
            </p>

            <div className="mt-12 pt-8" style={{ borderTop: "1px solid #E8E5DF" }}>
              <p className="text-sm" style={{ color: "#94A3B8" }}>
                Kalau butuh bantuan cepat, coba cek layanan konseling atau hotline krisis terdekat di negaramu.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
