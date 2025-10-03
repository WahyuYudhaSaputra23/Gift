// src/components/Typewriter.jsx
import { useEffect, useState, useRef } from "react";

export default function Typewriter({
  text = "",
  speed = 1000,       // ms per character (lebih kecil = lebih cepat)
  start = false,    // mulai mengetik ketika true
  onDone = () => {},// callback saat sudah selesai mengetik
  className = "",
}) {
  const [out, setOut] = useState("");
  const iRef = useRef(0);
  const intervalRef = useRef(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // reset saat teks berubah (mis. restart)
  useEffect(() => {
    setOut("");
    iRef.current = 0;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [text]);

  useEffect(() => {
    if (!start) return;

    // safety: if already finished, call onDone immediately
    if (out === text) {
      onDone();
      return;
    }

    // start typing
    intervalRef.current = setInterval(() => {
      iRef.current += 1;
      const next = text.slice(0, iRef.current);
      setOut(next);
      if (iRef.current >= text.length) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        // slight delay so caret shows final state
        setTimeout(() => { if (mounted.current) onDone(); }, 800);
      }
    }, speed);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start]); // only react to start toggles

  // allow user to click to finish current paragraph immediately
  const finishNow = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    iRef.current = text.length;
    setOut(text);
    // ensure onDone runs (small timeout to mimic natural finish)
    setTimeout(() => onDone(), 80);
  };

  return (
    <p
      role="article"
      aria-live="polite"
      tabIndex={0}
      onClick={finishNow}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); finishNow(); } }}
      className={`${className} select-text`}
      style={{ whiteSpace: "pre-wrap" }}
    >
      {out}
      {/* caret while typing */}
      {out !== text ? <span className="animate-pulse inline-block ml-1">▮</span> : null}
    </p>
  );
}
