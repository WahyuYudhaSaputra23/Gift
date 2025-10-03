// src/pages/Thanks.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import content from "../data/content.json";
import ConfettiBurst from "../components/ConfettiBurst";

export default function Thanks() {
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(false);
  const [lastScore, setLastScore] = useState(null);

  useEffect(() => {
    // mainkan confetti singkat saat mount
    setShowConfetti(true);
    const t = setTimeout(() => setShowConfetti(false), 1600);
    // baca skor terakhir (opsional, jika Game menyimpan ke localStorage)
    try {
      const s = localStorage.getItem("lastScore");
      if (s !== null) setLastScore(Number(s));
    } catch (e) {
      // ignore
    }
    return () => clearTimeout(t);
  }, []);

  const name = content?.recipientName ?? "Sayang";
  const letter = content?.letter;
  const gallery = content?.gallery?.birthdaySet || content?.gallery?.all || [];

  function downloadLetterAsPDF() {
    // Membuka jendela print-friendly — pengguna bisa pilih "Save as PDF"
    const html = `
      <html>
        <head>
          <meta name="viewport" content="width=device-width,initial-scale=1"/>
          <title>Surat Untuk ${name}</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial; padding: 36px; color:#2B2540; background: #fff; }
            h1 { font-size: 28px; margin-bottom: 8px; color:#2B2540; }
            p { font-size: 16px; line-height:1.7; margin-bottom: 14px; text-align: justify; }
            .meta { color:#666; font-size:13px; margin-bottom:18px; }
          </style>
        </head>
        <body>
          <div class="meta">Surat dari: ${content?.theme?.author ?? "Pasanganmu"}</div>
          <h1>Untukmu, ${name}</h1>
          ${letter?.paragraphs?.map(p => `<p>${p}</p>`).join("")}
          <div style="margin-top:28px;color:#888;font-size:13px;">Dicetak dari: Kado Romantis — ${new Date().toLocaleString()}</div>
        </body>
      </html>
    `;
    const w = window.open("", "_blank", "noopener,noreferrer");
    if (!w) {
      alert("Gagal membuka jendela. Izinkan popup pada browser ini untuk mengunduh.");
      return;
    }
    w.document.write(html);
    w.document.close();
    // tunggu sejenak lalu panggil print
    setTimeout(() => w.print(), 350);
  }

  async function onShare() {
    const shareText = `Selamat ulang tahun, ${name}! 💖\n\n${(letter?.paragraphs?.[0] ?? "").slice(0, 120)}...`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Selamat ulang tahun, ${name}`,
          text: shareText,
          url: window.location.href
        });
      } catch (e) {
        // user cancel atau error
      }
    } else {
      // fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(`${shareText}\n\n${window.location.href}`);
        alert("Teks ringkasan disalin. Kamu bisa paste di chat untuk dibagikan.");
      } catch {
        alert("Fitur share tidak tersedia. Silakan copy manual URL halaman ini.");
      }
    }
  }

  // message akhir personal: jika lastScore tersedia, gunakan nada berbeda
  function endMessage() {
    if (typeof lastScore === "number") {
      if (lastScore < 5) {
        return `Hasil kuisnya lucu—namun tak mengubah satu hal: aku tetap merasa beruntung memilikimu. Ayo ulangi bareng kapan-kapan—kali ini traktir aku es teh ;)`;
      } else {
        return `Skormu ${lastScore} — manis dan menghangatkan hati. Terima kasih sudah membagi tawa dan waktumu. Semoga tahun ini memberi kita banyak momen indah lagi.`;
      }
    }
    // default apabila tidak ada skor
    return letter?.paragraphs?.[letter.paragraphs.length - 1] 
      ?? `Terima kasih sudah menjadi bagian terindah dalam hidupku. Semoga hari ini penuh kehangatan.`;
  }

  return (
    <div className="min-h-screen p-6 pt-20 pb-[40px] md:pb-24 bg-gradient-to-b from-softpink-50 to-white">
      <ConfettiBurst trigger={showConfetti} />

      <main className="max-w-4xl mx-auto grid gap-8">
        {/* Hero */}
        <section className="text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-textdark mb-2" style={{lineHeight:1.05}}>
            Terima kasih sudah menemaniku sampai titik ini, {name}.
          </h1>
          <p className="text-sm text-textdark/70 max-w-2xl mx-auto">
            <em>{content?.thanks?.subtitle ?? "Hari ini aku merayakan hadirmu semoga setiap doa menemukan jalannya. Maaf jika aku tidak seromantis atau sesepesial laki-laki diluar sana, tapi ini karyaku yang aku buat dengan rasa kasih sayang dan maaf jika semua ini tidak sesuai ekspektasimu. I Love You Sayang 💕"}</em>
          </p>
        </section>

        {/* Collage + message */}
        <section className="grid md:grid-cols-2 gap-6 items-start">
          {/* Collage */}
          <div className="rounded-2xl bg-white p-4 shadow flex flex-col gap-3">
            <div className="text-sm font-semibold text-textdark">Kolase Kenangan</div>

            <div className="grid grid-cols-2 gap-2">
              {gallery.length ? (
                gallery.slice(0,4).map((src, i) => (
                  <img key={i} src={src} alt={`Kenangan ${i+1}`} className="w-full h-36 object-cover rounded-lg" loading="lazy" />
                ))
              ) : (
                <div className="col-span-2 p-6 text-gray-500">Tidak ada foto. Tambahkan beberapa gambar ke <code>content.json</code> agar kolase muncul.</div>
              )}
            </div>
          </div>

          {/* Message card */}
          <div className="rounded-2xl bg-white p-6 shadow">
            <h3 className="text-lg font-semibold text-textdark mb-2">Pesan Untukmu</h3>

            <div className="prose max-w-none text-textdark mb-4" style={{ wordBreak: "break-word" }}>
              <p style={{ textAlign: "justify" }}>{endMessage()}</p>
            </div>

            {/* <div className="flex gap-3 mt-2">
              <button
                onClick={() => { window.dispatchEvent(new CustomEvent("start-music")); }}
                className="px-4 py-2 rounded-xl border"
              >
                Putar Lagu Ulang
              </button>

              <button
                onClick={downloadLetterAsPDF}
                className="px-4 py-2 rounded-xl bg-softpink-500 text-white"
              >
                Unduh Surat (PDF)
              </button>

              <button
                onClick={onShare}
                className="px-4 py-2 rounded-xl border"
              >
                Bagikan
              </button>
            </div> */}
          </div>
        </section>

        {/* CTA besar di bawah */}
        <section className="text-center">
          <Link to="/birthday" className="px-16 py-3 rounded-2xl border bg-softpink-500 text-white">Kembali ke Beranda</Link>
            <div className="text-xs text-gray-500 mt-3">Dibuat dengan cinta oleh {content?.theme?.author ?? "Pasanganmu"}</div>
        </section>
      </main>
    </div>
  );
}
