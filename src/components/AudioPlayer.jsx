// src/components/AudioPlayer.jsx
import { useRef, useState, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import content from "../data/content.json";

export default function AudioPlayer() {
  const { pathname } = useLocation();
  const path = (pathname || "/").replace(/\/+$/, "");

  // Player hidden di halaman tertentu (tetap mounted supaya musik tetap jalan)
  const hiddenOn = useMemo(() => ["/game", "/gallery", "/thanks"], []);
  const isHidden = hiddenOn.some((p) => path === p || path.startsWith(p + "/"));

  const audioRef = useRef(null);
  const mountedRef = useRef(true);

  // Musik 1 (Landing/Birthday), 2 (Letter), 3 (Gallery), 4 (Game), 5 (Thanks)
  const defaultTrack = content?.birthday?.song || (content?.music?.[0] ?? null);
  const letterTrack  = content?.letter?.song   ?? null;
  const galleryTrack = content?.gallery?.song  ?? null;
  const gameTrack    = content?.game?.song     ?? null;
  const thanksTrack  = content?.thanks?.song   ?? null;

  const [currentTrack, setCurrentTrack] = useState(defaultTrack);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Snapshot sebelum masuk halaman khusus: { track, position, wasPlaying }
  const lastNonLetterRef  = useRef(defaultTrack ? { track: defaultTrack, position: 0, wasPlaying: false } : null);
  const lastNonGalleryRef = useRef(defaultTrack ? { track: defaultTrack, position: 0, wasPlaying: false } : null);
  const lastNonGameRef    = useRef(defaultTrack ? { track: defaultTrack, position: 0, wasPlaying: false } : null);
  const lastNonThanksRef  = useRef(defaultTrack ? { track: defaultTrack, position: 0, wasPlaying: false } : null);

  const pendingSeekRef = useRef(null);

  // Cegah switch balik ke musik khusus ketika baru saja di-restore
  const suppressNextLetterSwitchRef  = useRef(false);
  const suppressNextGallerySwitchRef = useRef(false);
  const suppressNextGameSwitchRef    = useRef(false);
  const suppressNextThanksSwitchRef  = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      try { audioRef.current?.pause(); } catch {}
    };
  }, []);

  // progress + ended
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const onTime = () => {
      if (!mountedRef.current) return;
      const dur = el.duration || 0;
      const cur = el.currentTime || 0;
      setProgress(dur ? Math.min(1, cur / dur) : 0);
    };
    const onEnded = () => mountedRef.current && setPlaying(false);
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("ended", onEnded);
    return () => {
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("ended", onEnded);
    };
  }, []);

  // sinkron play/pause
  useEffect(() => {
    const el = audioRef.current;
    if (!el || !ready) return;
    if (playing) {
      const p = el.play?.();
      if (p?.catch) p.catch(() => mountedRef.current && setPlaying(false));
    } else {
      try { el.pause(); } catch {}
    }
  }, [playing, ready, currentTrack]);

  // reset per ganti track
  useEffect(() => {
    setReady(false);
    setProgress(0);
  }, [currentTrack?.file]);

  // seek setelah metadata siap
  const onLoadedMetadata = () => {
    if (!mountedRef.current) return;
    const el = audioRef.current;
    const target = pendingSeekRef.current;
    if (el && typeof target === "number" && isFinite(target)) {
      try { el.currentTime = target; } catch {}
    }
    pendingSeekRef.current = null;
    setReady(true);
  };

  const togglePlay = () => {
    if (!ready && audioRef.current) { try { audioRef.current.load(); } catch {} }
    setPlaying((p) => !p);
  };

  // helper restore dari ref (paksa play)
  const doRestoreFrom = (refObj, forcePlay = true) => {
    const prev = refObj.current;
    if (!prev?.track?.file) return;

    pendingSeekRef.current = prev.position || 0;
    setCurrentTrack({
      title: prev.track.title || prev.track.file,
      file: prev.track.file,
      artist: prev.track.artist || "",
    });

    setTimeout(() => {
      if (!mountedRef.current) return;
      setPlaying(forcePlay ? true : Boolean(prev.wasPlaying));
    }, 60);
  };

  // ---------- ROUTE-AWARE (Letter, Gallery, Game, Thanks) ----------
  useEffect(() => {
    const el = audioRef.current;
    const pos = el?.currentTime || 0;

    // Prioritas bila rutenya ambigu: Letter > Gallery > Game > Thanks
    if (path.startsWith("/letter")) {
      if (!suppressNextLetterSwitchRef.current && letterTrack?.file) {
        const alreadyLetter = currentTrack?.file === letterTrack.file;
        if (!alreadyLetter) {
          lastNonLetterRef.current = { track: currentTrack?.file ? currentTrack : defaultTrack, position: pos, wasPlaying: playing };
          setCurrentTrack({ title: letterTrack.title || letterTrack.file, file: letterTrack.file, artist: letterTrack.artist || "" });
          setTimeout(() => mountedRef.current && setPlaying(true), 60);
        }
      }
      return;
    }

    if (path.startsWith("/gallery")) {
      if (!suppressNextGallerySwitchRef.current && galleryTrack?.file) {
        const alreadyGallery = currentTrack?.file === galleryTrack.file;
        if (!alreadyGallery) {
          lastNonGalleryRef.current = { track: currentTrack?.file ? currentTrack : defaultTrack, position: pos, wasPlaying: playing };
          setCurrentTrack({ title: galleryTrack.title || galleryTrack.file, file: galleryTrack.file, artist: galleryTrack.artist || "" });
          setTimeout(() => mountedRef.current && setPlaying(true), 60);
        }
      }
      return;
    }

    if (path.startsWith("/game")) {
      if (!suppressNextGameSwitchRef.current && gameTrack?.file) {
        const alreadyGame = currentTrack?.file === gameTrack.file;
        if (!alreadyGame) {
          lastNonGameRef.current = { track: currentTrack?.file ? currentTrack : defaultTrack, position: pos, wasPlaying: playing };
          setCurrentTrack({ title: gameTrack.title || gameTrack.file, file: gameTrack.file, artist: gameTrack.artist || "" });
          setTimeout(() => mountedRef.current && setPlaying(true), 60);
        }
      }
      return;
    }

    if (path.startsWith("/thanks")) {
      if (!suppressNextThanksSwitchRef.current && thanksTrack?.file) {
        const alreadyThanks = currentTrack?.file === thanksTrack.file;
        if (!alreadyThanks) {
          lastNonThanksRef.current = { track: currentTrack?.file ? currentTrack : defaultTrack, position: pos, wasPlaying: playing };
          setCurrentTrack({ title: thanksTrack.title || thanksTrack.file, file: thanksTrack.file, artist: thanksTrack.artist || "" });
          setTimeout(() => mountedRef.current && setPlaying(true), 60);
        }
      }
      return;
    }

    // Keluar dari halaman khusus → izinkan switch lagi
    suppressNextLetterSwitchRef.current  = false;
    suppressNextGallerySwitchRef.current = false;
    suppressNextGameSwitchRef.current    = false;
    suppressNextThanksSwitchRef.current  = false;

    // Jika masih musik khusus, restore ke snapshot masing-masing
    if (letterTrack?.file  && currentTrack?.file === letterTrack.file)  { doRestoreFrom(lastNonLetterRef,  true);  }
    else if (galleryTrack?.file && currentTrack?.file === galleryTrack.file) { doRestoreFrom(lastNonGalleryRef, true); }
    else if (gameTrack?.file    && currentTrack?.file === gameTrack.file)    { doRestoreFrom(lastNonGameRef,    true); }
    else if (thanksTrack?.file  && currentTrack?.file === thanksTrack.file)  { doRestoreFrom(lastNonThanksRef,  true); }
    else {
      // update snapshot umum
      const snapshot = { track: currentTrack?.file ? currentTrack : defaultTrack, position: pos, wasPlaying: playing };
      lastNonLetterRef.current  = snapshot;
      lastNonGalleryRef.current = snapshot;
      lastNonGameRef.current    = snapshot;
      lastNonThanksRef.current  = snapshot;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, letterTrack?.file, galleryTrack?.file, gameTrack?.file, thanksTrack?.file]);

  // Listener manual (opsional) – dipanggil tombol Back sebelum navigate
  useEffect(() => {
    const onRestoreLetter  = () => { suppressNextLetterSwitchRef.current  = true; doRestoreFrom(lastNonLetterRef,  true); };
    const onRestoreGallery = () => { suppressNextGallerySwitchRef.current = true; doRestoreFrom(lastNonGalleryRef, true); };
    const onRestoreGame    = () => { suppressNextGameSwitchRef.current    = true; doRestoreFrom(lastNonGameRef,    true); };
    const onRestoreThanks  = () => { suppressNextThanksSwitchRef.current  = true; doRestoreFrom(lastNonThanksRef,  true); };
    window.addEventListener("restore-track",   onRestoreLetter);
    window.addEventListener("restore-gallery", onRestoreGallery);
    window.addEventListener("restore-game",    onRestoreGame);
    window.addEventListener("restore-thanks",  onRestoreThanks);
    return () => {
      window.removeEventListener("restore-track",   onRestoreLetter);
      window.removeEventListener("restore-gallery", onRestoreGallery);
      window.removeEventListener("restore-game",    onRestoreGame);
      window.removeEventListener("restore-thanks",  onRestoreThanks);
    };
  }, []);

  if (!currentTrack?.file && !currentTrack?.src) return null;

  return (
    <div
      className={`fixed z-50 right-4 bottom-[calc(env(safe-area-inset-bottom)+12px)] bg-white/90 backdrop-blur rounded-2xl shadow-md p-3 flex items-center gap-3 max-w-[92%] md:max-w-xs
                  ${isHidden ? "invisible pointer-events-none opacity-0" : ""}`}
      style={{ transform: "translateZ(0)" }}
      aria-live="polite"
    >
      <button
        onClick={togglePlay}
        aria-label={playing ? "Pause music" : "Play music"}
        className="px-3 py-1 rounded-full bg-softpink-500 text-white text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-softpink-300"
      >
        {playing ? "Pause" : "Play"}
      </button>

      <div className="flex-1 min-w-0">
        <div className="text-sm truncate text-textdark font-medium">{currentTrack?.title ?? "—"}</div>
        <div className="text-xs text-gray-500 truncate">{currentTrack?.artist ?? ""}</div>
        <div className="mt-2 h-1 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-softpink-400 transition-[width] duration-200"
            style={{ width: `${Math.round(progress * 100)}%` }}
            aria-hidden
          />
        </div>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack?.file || currentTrack?.src}
        onLoadedMetadata={onLoadedMetadata}
        onCanPlay={() => setReady(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        preload="metadata"
      />
    </div>
  );
}
