import { Link } from "react-router-dom";
import content from "../data/content.json";

export default function Landing() {
  const BG_URL = content?.birthday?.background || "/assets/images/rose-bg.png";

  return (
    <div className="relative min-h-screen grid place-items-center overflow-hidden">
      {/* BG image lembut & responsif */}
      <img src={BG_URL} alt="" aria-hidden
        className="absolute inset-0 w-full h-full object-cover opacity-60 filter brightness-95 saturate-75" />

      {/* Overlay pink kalem */}
      <div className="absolute inset-0 bg-gradient-to-b from-softpink-50/80 via-softpink-100/75 to-softpink-200/80 backdrop-blur-[1.5px]" />

      {/* Hero copy */}
      <div className="relative text-center px-6">
        <h1 className="font-extrabold text-black drop-shadow"
        style={{ fontSize: "clamp(1.8rem, 4vw, 3.75rem)" }}>
          Happy Birthday, {content.recipientName} ✨
        </h1>
        <p className="mt-3 text-textdark/80 max-w-2xl mx-auto">
          Untukmu, dari aku. Selamat ulang tahun, sayangku.
        </p>

        {/* Tombol → /letter */}
        <Link
          to="/birthday"
          onClick={() => window.dispatchEvent(new CustomEvent("start-music"))}
          className="inline-block mt-6 px-8 py-3 rounded-2xl bg-softpink-500 text-white font-semibold shadow-soft
                     hover:bg-softpink-600 focus:outline-none focus:ring-2 focus:ring-softpink-300"
        >
          Klik Disini
        </Link>

        <div className="mt-8 text-xs text-textdark/60">♫ Turn on sound after you start</div>
      </div>
    </div>
  );
}
