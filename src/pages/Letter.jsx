// src/pages/Letter.jsx
import content from "../data/content.json";
import Typewriter from "../components/Typewriter";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Letter() {
  const paragraphs = content?.letter?.paragraphs || [];

  // index paragraf yang sedang aktif/ketik. -1 = belum mulai
  const [activeIdx, setActiveIdx] = useState(-1);

  // mulai dari paragraf pertama saat mount
  useEffect(() => {
    setActiveIdx(0);
  }, []);

  // ketika satu paragraf selesai diketik → lanjut ke berikutnya
  const handleDone = (idx) => {
    if (idx >= paragraphs.length - 1) {
      setActiveIdx(paragraphs.length); // selesai semua
      return;
    }
    setTimeout(() => {
      setActiveIdx((prev) => prev + 1);
    }, 700); // <<< jeda antar paragraf diperlambat (dulu 300ms)
  };

  // kecepatan ketik yang sangat pelan (ms per karakter)
  const VERY_SLOW_SPEED = 95;

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-b from-softpink-50 to-softpink-100 p-6 pt-16 pb-[90px] md:pb-24">
      <div className="max-w-2xl bg-white/70 backdrop-blur p-6 rounded-2xl shadow">
        <h2 className="text-3xl font-semibold mb-4 text-textdark">
          {content?.letter?.headline ?? "Untukmu di Hari Spesial"}
        </h2>

        <div className="space-y-4">
          {paragraphs.map((t, i) => {
            const isActive = i === activeIdx;
            const isDone = i < activeIdx;
            return (
              <div
                key={`para-${i}`}
                className="leading-relaxed text-justify text-sm sm:text-base md:text-lg text-textdark"
              >
                {isDone ? (
                  <p style={{ whiteSpace: "pre-wrap" }}>{t}</p>
                ) : (
                  <Typewriter
                    text={t}
                    speed={VERY_SLOW_SPEED}   // <<< diperlambat
                    start={isActive}
                    onDone={() => handleDone(i)}
                    className="whitespace-pre-wrap"
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="flex gap-3 pt-4">
          <Link
            to="/birthday"
            onClick={() => {
              // pastikan AudioPlayer mengembalikan musik 1 + posisi terakhir
              window.dispatchEvent(new CustomEvent("restore-track"));
            }}
            className="px-4 py-2 rounded-xl bg-softpink-500 text-white hover:bg-softpink-600"
          >
            Kembali
          </Link>
        </div>
      </div>
    </div>
  );
}
