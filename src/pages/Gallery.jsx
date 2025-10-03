// src/pages/Gallery.jsx
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import content from "../data/content.json";
import Lightbox from "../components/Lightbox";

export default function Gallery() {
  const navigate = useNavigate();

  // build unified image objects: { src, tag, caption }
  const items = useMemo(() => {
    const gallery = content?.gallery;
    let images = [];

    if (!gallery) return [];

    if (Array.isArray(gallery)) {
      images = gallery.map((src) => ({ src, tag: "all", caption: "" }));
    } else {
      const birthday = Array.isArray(gallery.birthdaySet)
        ? gallery.birthdaySet
        : [];
      const all = Array.isArray(gallery.all) ? gallery.all : [];
      images = [
        ...birthday.map((s) => ({ src: s, tag: "birthday", caption: "" })),
        ...all.map((s) => ({ src: s, tag: "all", caption: "" })),
      ];
    }

    const captions = gallery?.captions || [];
    if (Array.isArray(captions) && captions.length) {
      images = images.map((img, i) => ({
        ...img,
        caption: captions[i] ?? img.caption,
      }));
    }

    images = images.map((img, i) => ({
      ...img,
      caption:
        img.caption ||
        [
          "Potongan kecil semesta yang kita sebut 'kita'.",
          "Sebuah momen yang tersimpan di napas waktu.",
          "Ketika senyummu jadi latar tiap hari.",
          "Sepotong memori yang selalu hangat di hati.",
        ][i % 4],
    }));

    return images;
  }, []);

  const [filter, setFilter] = useState("all");
  const filtered = items.filter((it) =>
    filter === "all" ? true : it.tag === "birthday"
  );

  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  const openAt = (i) => {
    setIdx(i);
    setOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const onPrev = () =>
    setIdx((i) => (i - 1 + filtered.length) % filtered.length);
  const onNext = () => setIdx((i) => (i + 1) % filtered.length);

  return (
    <div className="min-h-screen bg-gradient-to-b from-softpink-50 to-white p-6 pt-20 pb-[40px] md:pb-24">
      {/* Hero */}
      <div className="max-w-5xl mx-auto text-center mb-8">
        <div className="inline-block px-6 py-4 rounded-3xl bg-white/60 backdrop-blur shadow">
          <h1 className="text-3xl md:text-4xl font-extrabold text-textdark">
            Potret Kenangan
          </h1>
          <p className="mt-2 text-sm text-textdark/70 max-w-2xl mx-auto">
            Setiap gambar adalah potongan waktu yang sudah kita lewati —
            simpanan kecil yang selalu membuat tersenyum dan kenangan kita
            berdua.
          </p>
        </div>
      </div>

      {/* Gallery masonry (square, responsive) */}
      <div className="max-w-5xl mx-auto">
        {filtered.length === 0 ? (
          <div className="p-8 bg-white rounded-2xl shadow text-center">
            <p className="text-gray-600">
              Belum ada foto untuk kategori ini. Coba pilih "Semua" atau
              tambahkan gambar di <code>src/data/content.json</code>.
            </p>
            <div className="mt-4">
              <Link to="/birthday" className="px-4 py-2 rounded-xl border">
                Kembali ke Perayaan
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="masonry-columns" aria-live="polite">
              {filtered.map((img, i) => (
                <button
                  key={i}
                  onClick={() => openAt(i)}
                  className="masonry-item group mb-3 relative overflow-hidden rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-softpink-200"
                  aria-label={`Buka foto ${i + 1}`}
                >
                  {/* square wrapper */}
                  <div className="photo-wrap w-full bg-gray-100 rounded-2xl overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.caption}
                      loading="lazy"
                      className="photo-img w-full h-full object-cover object-center block"
                    />
                  </div>

                  {/* overlay caption on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                  <div className="absolute left-3 bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-white">
                    <div className="text-sm font-semibold">{img.caption}</div>
                    <div className="text-xs text-white/80 mt-1">
                      Klik untuk memperbesar
                    </div>
                  </div>

                  {/* subtle heart stamp */}
                  <div className="absolute top-3 right-3 opacity-80 text-white text-sm bg-black/25 px-2 py-1 rounded-full">
                    ❤️
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <button
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("restore-gallery"));
                  navigate("/birthday");
                }}
                className="px-5 py-3 rounded-2xl bg-softpink-500 text-white shadow hover:bg-softpink-600 focus:outline-none focus:ring-2 focus:ring-softpink-300"
              >
                Kembali ke Beranda
              </button>
            </div>
          </>
        )}
      </div>

      <Lightbox
        open={open}
        src={filtered[idx]?.src}
        alt={filtered[idx]?.caption || `Foto ${idx + 1}`}
        onClose={() => setOpen(false)}
        onPrev={onPrev}
        onNext={onNext}
        counter={`${idx + 1} / ${filtered.length}`}
      />
    </div>
  );
}
