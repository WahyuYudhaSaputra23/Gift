// src/pages/Birthday.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import ConfettiBurst from "../components/ConfettiBurst";
import content from "../data/content.json";

export default function Birthday() {
  const [giftOpen, setGiftOpen] = useState(false);
  const [blastConfetti, setBlastConfetti] = useState(false);

  const name = content?.recipientName ?? "Sayang";
  const songTitle = content?.birthday?.song?.title ?? "Our Birthday Song";

  function handleOpenGift() {
    setGiftOpen(true);
    // sedikit delay lalu confetti
    setTimeout(() => setBlastConfetti(true), 220);
    // matikan confetti setelah 1.6s
    setTimeout(() => setBlastConfetti(false), 1800);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-softpink-50 to-white p-6 pt-20 pb-[45px] md:pb-24">
      <ConfettiBurst trigger={blastConfetti} />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3">
              <div aria-hidden className="w-14 h-14 rounded-full bg-softpink-100 flex items-center justify-center shadow-sm">
                <svg className="w-7 h-7 text-softpink-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M7 9h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M5 21h14a2 2 0 0 0 2-2v-5a6 6 0 0 0-6-6H9a6 6 0 0 0-6 6v5a2 2 0 0 0 2 2z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold text-textdark">Make a wish, {name} 💞</h1>
                <p className="text-sm text-textdark/70">Setiap harapanmu, kubungkus jadi doa yang tak pernah padam.</p>
              </div>
            </div>
          </div>

          {/* <div className="flex items-center gap-3">
            <button
              onClick={handleOpenGift}
              className="px-4 py-2 rounded-2xl bg-softpink-600 text-white font-semibold shadow hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-softpink-300"
              aria-haspopup="dialog"
            >
              Buka Hadiah
            </button>

            <button
              onClick={() => window.dispatchEvent(new CustomEvent("start-music"))}
              className="px-4 py-2 rounded-2xl border border-softpink-200 bg-white text-textdark hover:bg-softpink-50 focus:outline-none focus:ring-2 focus:ring-softpink-200"
              aria-label={`Putar lagu ${songTitle}`}
            >
              ▶︎ Putar Lagu
            </button>
          </div> */}
        </header>

        {/* Candle + message card */}
        <section className="mb-8 grid md:grid-cols-3 gap-6 items-start">
          <div className="md:col-span-2 p-6 rounded-2xl bg-white/70 backdrop-blur shadow">
            <div className="flex items-center gap-6">
              <div className="w-36 h-36 flex items-center justify-center">
                {/* Candle card visual */}
                <div className="relative w-20 h-28 flex items-end justify-center">
                  <div className="w-14 h-14 bg-softpink-100 rounded-full absolute -top-6 opacity-60 blur-xl" />
                  <div className="w-16 h-20 bg-white rounded-xl shadow-inner flex items-center justify-center border border-softpink-100">
                    <div className="w-6 h-10 bg-softpink-300 rounded-md relative flex items-start justify-center">
                      <div className="absolute -top-5 w-2 h-4 rounded-full flame" aria-hidden />
                    </div>
                  </div>
                </div>

                {/* small caption under candle for mobile */}
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-semibold text-textdark">Tiup lilin, buat satu harapan</h3>
                <p className="mt-2 text-sm text-textdark/70">Setiap lilin adalah doa. Pilih sebuah harapan yang paling kau simpan aku akan menyimpannya bersamamu.</p>

                {/* <div className="mt-4 flex gap-3">
                  <Link to="/letter" className="px-4 py-2 rounded-xl bg-softpink-500 text-white hover:bg-softpink-600 focus:outline-none focus:ring-2 focus:ring-softpink-300">
                    Baca Surat Cinta
                  </Link>
                  <Link to="/gallery" className="px-4 py-2 rounded-xl border">
                    Lihat Galeri
                  </Link>
                </div> */}
              </div>
            </div>
          </div>

          {/* Quick features column */}
          <aside className="space-y-4">
            <div className="p-4 rounded-2xl bg-white shadow flex items-start gap-3">
              <div className="w-12 h-12 rounded-lg bg-softpink-50 flex items-center justify-center">
                <svg className="w-6 h-6 text-softpink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6v6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M7 12h10" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M5 21h14" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-textdark">Open Gift</div>
                <div className="text-xs text-gray-500">Hadiah kecil menantimu</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white shadow flex items-start gap-3">
              <div className="w-12 h-12 rounded-lg bg-softpink-50 flex items-center justify-center">
                <svg className="w-6 h-6 text-softpink-600" viewBox="0 0 24 24" fill="none"><path d="M12 3v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><path d="M5 8h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-textdark">Birthday Gallery</div>
                <div className="text-xs text-gray-500">Potongan kecil yang kita simpan</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white shadow flex items-start gap-3">
              <div className="w-12 h-12 rounded-lg bg-softpink-50 flex items-center justify-center">
                <svg className="w-6 h-6 text-softpink-600" viewBox="0 0 24 24" fill="none"><path d="M12 5v14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-textdark">Birthday Letter</div>
                <div className="text-xs text-gray-500">Surat khusus untukmu</div>
              </div>
            </div>
          </aside>
        </section>

        {/* Feature grid (Open Gift, Gallery, Letter) */}
        <section className="grid md:grid-cols-3 gap-4 mb-10">
          <Link
            to="/game"
            className="p-6 rounded-2xl bg-white shadow hover:shadow-md transition text-left focus:outline-none focus:ring-2 focus:ring-softpink-200"
          >
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold text-textdark">Open Gift</div>
              <div className="text-xs text-gray-500"></div>
            </div>
            <p className="text-sm text-gray-600">Teka-teki kecil dan hadiah menanti saat kamu menebak dengan benar.</p>
            <div className="mt-auto text-sm text-softpink-500">Mulai</div>
          </Link>

          <Link
            to="/gallery"
            className="p-6 rounded-2xl bg-white shadow hover:shadow-md transition text-left focus:outline-none focus:ring-2 focus:ring-softpink-200"
          >
            <div className="text-lg font-semibold text-textdark">Birthday Gallery</div>
            <p className="text-sm text-gray-600 mt-2">Kumpulan foto yang membuat kita tersenyum.</p>
            <div className="mt-auto text-sm text-softpink-500">Lihat Galeri</div>
          </Link>

<Link
  to="/letter"
  onClick={() => {
    const s = content?.letter?.song;
    if (s?.file) {
      window.dispatchEvent(new CustomEvent("play-track", {
        detail: { file: s.file, title: s.title, artist: s.artist, autoPlay: true }
      }));
    }
  }}
  className="p-6 rounded-2xl bg-white shadow hover:shadow-md transition text-left focus:outline-none focus:ring-2 focus:ring-softpink-200"
>
  <div className="text-lg font-semibold text-textdark">Birthday Letter</div>
  <p className="text-sm text-gray-600 mt-2">Sebuah surat yang kubuat khusus untukmu.</p>
  <div className="mt-auto text-sm text-softpink-500">Baca Surat</div>
</Link>

        </section>
      </div>

      {/* Modal Gift */}
      {giftOpen && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-60 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setGiftOpen(false)} />
          <div className="relative max-w-xl w-full bg-white rounded-2xl p-6 shadow-xl z-10">
            <button aria-label="Close" onClick={() => setGiftOpen(false)} className="absolute top-4 right-4 text-gray-500">✕</button>
            <h3 className="text-2xl font-semibold text-textdark mb-2">Hadiah untukmu 🎁</h3>
            <p className="text-gray-700 mb-4">Kamu sudah temukan kuncinya—ini adalah sedikit kejutan yang kubuat untukmu.</p>

            <div className="bg-softpink-50 p-4 rounded-lg mb-4">
              <p className="text-textdark/80">{content?.game?.rewardMessage ?? "Kamu menemukan kuncinya lagi. Inilah hadiah kecil untukmu."}</p>
            </div>

            <div className="flex gap-3">
              <Link to="/game" className="px-4 py-2 rounded-xl bg-softpink-500 text-white">Main Kuis</Link>
              {/* <Link to="/letter" className="px-4 py-2 rounded-xl border">Baca Surat</Link> */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
