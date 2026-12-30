import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontak | RUANG",
  description: "Ngobrol atau kirim pesan ke tim RUANG.",
};

export default function ContactPage() {
  return (
    <div className="flex-1 py-16 px-6 md:py-24" style={{ background: "#FAF7F2" }}>
      <div className="max-w-xl mx-auto animate-fadeInUp">
        <h1 className="font-heading text-3xl md:text-5xl text-center mb-4" style={{ color: "#334155" }}>
          Hubungi Kami
        </h1>
        <p className="text-center mb-12" style={{ color: "#64748B" }}>
          Kami selalu siap dengerin. Kirim pesan aja kapan pun.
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
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2" style={{ color: "#475569" }}>Nama Kamu</label>
              <input 
                type="text" 
                id="name" 
                className="w-full px-4 py-3 outline-none"
                style={{ 
                  background: "#FAF7F2",
                  border: "1px solid #E8E5DF",
                  borderRadius: "0.75rem",
                  color: "#334155"
                }}
                placeholder="Enaknya kami panggil apa?"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: "#475569" }}>Email Kamu</label>
              <input 
                type="email" 
                id="email" 
                className="w-full px-4 py-3 outline-none"
                style={{ 
                  background: "#FAF7F2",
                  border: "1px solid #E8E5DF",
                  borderRadius: "0.75rem",
                  color: "#334155"
                }}
                placeholder="Ke mana kami bisa bales?"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2" style={{ color: "#475569" }}>Pesan Kamu</label>
              <textarea 
                id="message" 
                rows={5}
                className="w-full px-4 py-3 outline-none resize-none font-journal"
                style={{ 
                  background: "#FAF7F2",
                  border: "1px solid #E8E5DF",
                  borderRadius: "0.75rem",
                  color: "#334155",
                  lineHeight: "1.6"
                }}
                placeholder="Santai aja, tulis sepanjang apa pun yang kamu mau..."
              ></textarea>
            </div>
            
            <button 
              type="button"
              className="w-full py-4 rounded-xl font-medium transition-all hover:opacity-90"
              style={{ 
                background: "#7FAFD4", 
                color: "#FFFFFF",
                boxShadow: "0 4px 14px rgba(127,175,212,0.3)"
              }}
            >
              Kirim Pesan
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
