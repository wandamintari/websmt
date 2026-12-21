import Link from "next/link";
import { wilayah } from "@/components/fleet";
export const metadata = { title: "Layanan Sewa Truk | SMT" };
const faq = [
  [
    "Bagaimana cara memilih tipe armada?",
    "Siapkan ukuran barang terbesar, jumlah kemasan, perkiraan berat total, dan kondisi akses bongkar muat. Tim SMT dapat membantu mencocokkannya dengan dimensi dan daya angkut unit.",
  ],
  [
    "Apa saja yang perlu dikonfirmasi dalam penawaran?",
    "Tanyakan jumlah unit, periode sewa, jam operasional, serta pembagian biaya pengemudi, BBM, tol, parkir, dan perawatan sebelum menyetujui kontrak.",
  ],
  [
    "Apakah bisa menggunakan pengemudi sendiri?",
    "Bisa. Pilih pengemudi dari perusahaan Anda saat meminta penawaran. Jika memerlukan pengemudi dari SMT, sertakan juga jadwal dan rute operasional.",
  ],
  [
    "Apakah armada yang terlihat di galeri pasti tersedia?",
    "Galeri menampilkan seluruh armada SMT. Ketersediaan unit untuk rute dan periode tertentu perlu dikonfirmasi dengan tim kami.",
  ],
];
export default function Page() {
  return (
    <>
      <section className="wrap">
        <p className="label">Layanan Kami</p>
        <h1 className="title">
          Sewa truk untuk{" "}
          <span className="text-brand-600">distribusi rutin</span>
        </h1>
        <p className="intro">
          Dari pengiriman antargudang hingga pasokan ke gerai, pilih durasi sewa
          dan pengemudi sesuai jadwal operasional perusahaan Anda.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {["Bulanan", "Tahunan"].map((name, i) => (
            <article
              key={name}
              className={
                "rounded-3xl border border-brand-100 p-8 " +
                (i ? "bg-white" : "bg-brand-950 text-white")
              }
            >
              <svg
                className={i ? "text-brand-800" : "text-accent"}
                width="42"
                height="42"
                viewBox="0 0 32 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <rect x="3" y="6" width="26" height="23" rx="4" />
                <path d="M9 3v6m14-6v6M3 13h26" />
                <path d={i ? "M11 21l3 3 7-7" : "M10 20h12"} />
              </svg>
              <h2 className="mt-10 text-2xl font-bold">Kontrak {name}</h2>
              <Link
                className={
                  i
                    ? "font-semibold text-brand-800"
                    : "font-semibold text-accent"
                }
                href={"/kontak?durasi=" + name}
              >
                Tanya sewa {name.toLowerCase()} →
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-white">
        <div className="wrap grid gap-10 md:grid-cols-2">
          <div>
            <p className="label">Pilihan pengemudi</p>
            <h2 className="mt-3 text-3xl font-bold">
              Siapa yang mengemudikan truk?
            </h2>
            <p className="my-5 leading-relaxed text-gray-600">
              SMT dapat menyediakan pengemudi untuk rute Anda. Jika perusahaan
              sudah memiliki tim pengemudi, Anda bisa menyewa unit saja.
            </p>
            <Link className="font-bold text-brand-800" href="/galeri">
              Bandingkan armada →
            </Link>
          </div>
          <div className="rounded-2xl bg-brand-50 p-7">
            <h2 className="text-xl font-bold">Wilayah layanan</h2>
            <div className="my-5 flex flex-wrap gap-2">
              {wilayah.map((w) => (
                <span
                  key={w}
                  className="rounded-full bg-white px-4 py-2 text-sm font-semibold"
                >
                  {w}
                </span>
              ))}
            </div>
            
          </div>
        </div>
      </section>
      <section className="wrap grid gap-8 md:grid-cols-[2fr_3fr]">
        <div>
          <p className="label">Sebelum menyewa</p>
          <h2 className="my-5 text-3xl font-bold">Pertanyaan umum</h2>
          <Link className="action" href="/kontak">
            Minta penawaran
          </Link>
        </div>
        <div>
          {faq.map(([q, a]) => (
            <details key={q} className="border-b border-brand-100 py-5">
              <summary className="flex cursor-pointer justify-between gap-4 font-bold">
                {q}
              </summary>
              <p className="mt-3 leading-relaxed text-gray-600">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
