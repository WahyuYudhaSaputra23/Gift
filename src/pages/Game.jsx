// src/pages/Game.jsx
import { useState } from "react";
import content from "../data/content.json";
import ConfettiBurst from "../components/ConfettiBurst";
import { Link } from "react-router-dom";

export default function Game() {
  const game = content?.game || {};
  const questions = game?.questions || [];
  const total = questions.length;

  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrectNow, setIsCorrectNow] = useState(false);
  const [finished, setFinished] = useState(false);

  if (!questions.length) {
    return (
      <div className="min-h-screen p-6 pt-16">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl font-semibold">Permainan belum tersedia</h2>
          <p className="mt-2 text-gray-600">Tambahkan pertanyaan di src/data/content.json → game.questions</p>
        </div>
      </div>
    );
  }

  const q = questions[index];

  const choose = (opt) => {
    if (showFeedback) return;
    setPicked(opt);
    const correct = opt === q.answer;
    setIsCorrectNow(correct);
    setShowFeedback(true);
    if (correct) setScore((s) => s + 1);

    setTimeout(() => {
      setShowFeedback(false);
      setPicked(null);
      setIsCorrectNow(false);

      if (index >= total - 1) {
        setFinished(true);
      } else {
        setIndex((i) => i + 1);
      }
    }, 900);
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setShowFeedback(false);
    setIsCorrectNow(false);
    setFinished(false);
  };

  // ---- Messages: lucu vs berkesan ----
  const funnyMessages = [
    "Wkwk skornya kurang greget, tapi tenang kamu tetap juara di hatiku",
    "Skormu membuatku tertawa, kayaknya kita butuh kelas 'jadi pasangan cerdas' bareng 😆",
    "Hasilnya lucu banget! Hadiah: 1 pelukan konyol, 2 ciuman, 0 drama.",
    "Ups, ayo coba lagi. Kalau kalah, minimal kita dapat bahan bercandaan sebulan."
  ];

  const heartfeltMessages = [
    "Kamu lulus ujian cinta versi aku. Hasil ini bikin aku makin yakin: klo kmuu.....",
    "Hasil manis—skor ini sebanding dengan sejuta senyum yang kamu beri. Teruslah jadi kamu bahagia itu.",
    "Kamu berhasil melewati kuis ini dengan manis. Semoga semuanya yang indah menyertaimu hari ini.",
    "Lebih dari sekadar angka. Skormu mengingatkanku betapa berartinya setiap momen kecil yang kita bagi."
  ];

  // pilih pesan berdasarkan score
  const finalMessage = () => {
    if (score < 5) {
      // pilih random lucu
      const i = Math.floor(Math.random() * funnyMessages.length);
      return funnyMessages[i];
    } else {
      const i = Math.floor(Math.random() * heartfeltMessages.length);
      return heartfeltMessages[i];
    }
  };

  return (
    <div className="min-h-screen p-6 pt-16 bg-gradient-to-b from-softpink-50 to-softpink-100">
      <ConfettiBurst trigger={isCorrectNow && showFeedback} />

      <div className="max-w-xl mx-auto">
        <h2 className="text-3xl font-semibold mb-2 text-textdark">{game.title || "Kuis Cinta"}</h2>
        <p className="text-gray-600 mb-6">{game.intro || "Jawab pertanyaan ini untuk membuka hadiah kecil."}</p>

        {!finished ? (
          <div className="bg-white p-6 rounded-2xl shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-xs px-2 py-1 rounded-full bg-softpink-100 text-textdark/80">
                  {q.type ?? "soal"}
                </span>
                <div className="text-sm text-gray-500">Soal {index + 1} dari {total}</div>
              </div>
              <div className="text-sm text-gray-500">Skor: {score}</div>
            </div>

            <div className="mb-4">
              <div className="text-gray-800 font-medium mb-2">{q.question}</div>
              <div className="grid md:grid-cols-2 gap-3">
                {q.options.map((opt) => {
                  const active = picked === opt;
                  const correct = showFeedback && opt === q.answer;
                  const wrong = showFeedback && active && opt !== q.answer;
                  return (
                    <button
                      key={opt}
                      onClick={() => choose(opt)}
                      className={`px-4 py-3 rounded-xl text-left transition
                        ${active ? "ring-2 ring-softpink-300" : "border"}
                        ${correct ? "bg-emerald-100 border-emerald-200" : ""}
                        ${wrong ? "bg-rose-50 border-rose-200" : ""}`}
                      disabled={showFeedback}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="text-sm text-gray-500 mb-2">
              {picked ? (isCorrectNow ? "Benar! 🎉" : "Hmmm, bukan itu — lanjut ke soal berikutnya ya 😉") : (q.hint ? `Petunjuk: ${q.hint}` : "Pilih jawaban yang terasa paling pas.") }
            </div>

            {/* <div className="flex gap-3 mt-3">
              <button
                onClick={() => {
                  if (showFeedback) return;
                  setShowFeedback(true);
                  setIsCorrectNow(false);
                  setPicked(null);
                  setTimeout(() => {
                    setShowFeedback(false);
                    if (index >= total - 1) setFinished(true); else setIndex((i) => i + 1);
                  }, 400);
                }}
                className="px-4 py-2 rounded-xl border"
              >
                Lewati
              </button>

              <button
                onClick={() => {
                  if (showFeedback) return;
                  // reveal answer (treat as correct)
                  setPicked(q.answer);
                  setIsCorrectNow(true);
                  setScore((s) => s + 1);
                  setShowFeedback(true);
                  setTimeout(() => {
                    setShowFeedback(false);
                    if (index >= total - 1) setFinished(true); else setIndex((i) => i + 1);
                    setPicked(null);
                    setIsCorrectNow(false);
                  }, 900);
                }}
                className="px-4 py-2 rounded-xl bg-softpink-500 text-white"
              >
                Tunjukkan Jawaban
              </button>
            </div> */}
          </div>
        ) : (
          // FINISHED: tampilkan pesan lucu atau berkesan
          <div className="bg-white p-6 rounded-2xl shadow text-center">
            <h3 className="text-2xl font-semibold mb-2">Permainan selesai 🎉</h3>
            <p className="mb-4 text-gray-700">Skor kamu: <span className="font-bold">{score}</span> dari {total}</p>

            <div className={`mb-4 p-4 rounded-lg ${score < 5 ? "bg-rose-50 text-rose-800" : "bg-emerald-50 text-emerald-800"}`}>
              <p className="whitespace-pre-line">{finalMessage()}</p>
            </div>

            <p className="text-sm text-gray-500 mb-4">
              {score < 5 ? "Nggak apa-apa kok, yang penting kita ketawa bareng." : "Terima kasih sudah bermain — semoga ini menambah senyum di hari ini."}
            </p>

            <div className="flex gap-3 justify-center">
              <Link to="/birthday" className="px-4 py-2 rounded-xl border">Kembali</Link>
              <button onClick={restart} className="px-4 py-2 rounded-xl border">Main Lagi</button>
              <Link to="/thanks" className="px-4 py-2 rounded-xl bg-softpink-500 text-white">Buka Hadiah</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
