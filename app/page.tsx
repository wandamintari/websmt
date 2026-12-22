import {
  FileText,
  Network,
  UsersRound,
  Headset,
  Wallet,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CoverageMap from "@/components/CoverageMap";

import Gallery from "@/components/Gallery";
import Truck from "@/components/Truck";
import { fotoArmada, tersedia } from "@/components/assets";
import { armada, total, wilayah } from "@/components/fleet";
import { Anton } from "next/font/google";
const stats = [
  { angka: total, label: "Unit armada" },
  { angka: armada.length, label: "Tipe armada" },
  { angka: wilayah.length, label: "Provinsi" },
];

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-linear-to-b from-brand-50 to-white">
        <div className="mx-auto max-w-6xl px-4 pt-8 text-center md:pt-24">
          <span className="inline-block rounded-full border border-brand-100 bg-white px-4 py-1.5 text-xs font-semibold text-brand-700 shadow-sm">
            Experienced Logistics Partner for Your Business
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold tracking-tight text-brand-950 sm:text-6xl">
            Your Reliable Trucking Partner{" "}
            <span className="text-brand-600">for Every Journey</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
            Kami menyediakan layanan sewa truk box bulanan dan tahunan untuk mendukung kelancaran distribusi dan operasional bisnis Anda.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/layanan"
              className="rounded-full border border-brand-100 bg-white px-6 py-3 text-sm font-medium text-brand-950 shadow-sm transition hover:bg-brand-50"
            >
              Layanan Kami
            </Link>
            <Link
              href="/kontak"
              className="rounded-full bg-brand-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-900"
            >
              Minta Penawaran
            </Link>
          </div>

          {tersedia("/trucks.jpg") ? (
            <Image
              src="/trucks.jpg"
              alt="Armada PT. Sukses Maju Transport"
              width={1920}
              height={800}
              priority
              className="mt-14 h-64 w-full rounded-t-3xl object-cover md:h-96"
            />
          ) : (
            <div className="mt-12 flex items-end justify-center overflow-hidden rounded-t-3xl bg-brand-50">
              {["apv-box", "cdd-standar", "cde-long"].map((id, i) => (
                <div
                  key={id}
                  className={
                    i === 1 ? "w-full md:w-2/5" : "hidden w-3/10 md:block"
                  }
                >
                  <Truck id={id} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Strip kepercayaan */}
      <section className="border-b border-brand-100 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm font-medium text-brand-900">
          {[
            "Legalitas Perusahaan Lengkap",
            "Kontrak Bulanan & Tahunan",
            "Driver Fleksibel",
            "Cakupan Luas",
          ].map((t) => (
            <div key={t} className="flex items-center gap-2">
              <svg
                className="h-5 w-5 text-brand-600"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {t}
            </div>
          ))}
        </div>
      </section>

      {/* Tentang */}
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-2">
        <div>
          <p className="text-sm font-bold text-brand-600">Tentang Kami</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-brand-950 sm:text-4xl">
            Mitra Tepercaya untuk Kebutuhan Transportasi Anda
          </h2>
          <p className="mt-6 text-justify leading-relaxed text-gray-600">
            PT. SUKSES MAJU TRANSPORT (SMT TRANSPORT) adalah
            perusahaan yang bergerak di bidang Jasa Ekspedisi Angkutan
            Barang yang didirikan berdasarkan Akta Notaris No. 1061 dan
            Pengesahan Kemenkumham Nomor : AHU-00086.AH.02.01. Tahun
            2014 yang berkedudukan di wilayah Bekasi.
            SMT Transport adalah merupakan Branding divisi bisnis dari PT.
            SUKSES MAJU TRANSPORT yang khusus melayani di bidang
            ekspedisi pengiriman barang di Jabodetabek dan Banten
            Dukungan Sumberdaya Manusia yang berpengalaman dan
            berkompeten merupakan andalan bagi kami untuk berkomitmen
            memberikan pelayanan kepada semua pengguna jasa PT. SUKSES
            MAJU TRANSPORT (SMT TRANSPORT) dalam hal ketepatan waktu,
            Keamanan dan Kenyamanan Pelanggan.
          </p>
          <Link
            href="/kontak"
            className="mt-8 inline-block rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Konsultasi Sekarang
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-4">
  {stats.map((s) => (
    <div
      key={s.label}
      className="group flex flex-col justify-end overflow-hidden rounded-2xl bg-brand-950 p-3 text-white transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:p-5"
    >
      {/* Angka Statistik */}
      <div className="flex flex-1 items-center justify-center [container-type:inline-size]">
        <p
          className={`${anton.className} text-[95cqw] leading-none tracking-tight text-accent transition-transform duration-500 group-hover:scale-105`}
        >
          {s.angka}
        </p>
      </div>

      {/* Label Statistik */}
      <p className="mt-4 text-center text-xs font-medium text-brand-100 sm:text-sm">
        {s.label}
      </p>
    </div>
  ))}
</div>
      </section>

      {/* Visi dan Misi */}
<section className="bg-white">
  <div className="mx-auto max-w-6xl px-4 py-20">

    {/* Heading */}
    <div className="mb-12 text-center">
      <div className="mb-4 flex items-center justify-center gap-2">
        <span className="h-2 w-2 rounded-full bg-accent" />

        <p className="text-sm font-bold text-brand-600">
          Visi & Misi
        </p>
      </div>

      <h2 className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
        Tujuan dan{" "}
        <span className="text-brand-600">
          Komitmen Kami
        </span>
      </h2>
    </div>

    <div className="grid gap-6 md:grid-cols-2">

      {/* Visi */}
      <div className="group relative overflow-hidden rounded-3xl bg-brand-950 p-8 text-white transition-all duration-500 hover:-translate-y-2 hover:shadow-xl md:p-10">

        {/* Dekorasi */}
        <div className="absolute -right-16 -bottom-16 h-56 w-56 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-125" />

        <div className="absolute -right-24 -bottom-24 h-80 w-80 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-110" />

        <div className="relative z-10">

          {/* Icon Visi */}
          <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-accent">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.6}
              stroke="currentColor"
              className="h-8 w-8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.036 12.322a1.012 1.012 0 0 1 0-.644C3.423 7.51 7.36 4.5 12 4.5s8.577 3.01 9.964 7.178c.07.207.07.437 0 .644C20.577 16.49 16.64 19.5 12 19.5s-8.577-3.01-9.964-7.178Z"
              />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>

          <h3 className="text-3xl font-bold">
            Visi Kami
          </h3>

          <p className="mt-5 text-justify text-base leading-8 text-brand-100">
            Menjadi perusahaan jasa ekspedisi pengiriman
            barang tepercaya di Indonesia yang menghadirkan
            solusi transportasi terintegrasi dan inovatif.
          </p>
        </div>
      </div>

      {/* Misi */}
      <div className="group rounded-3xl border border-brand-100 bg-brand-50 p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl md:p-10">

        {/* Icon Misi */}
        <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.6}
            stroke="currentColor"
            className="h-8 w-8"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="12" cy="12" r="1.5" />
          </svg>
        </div>

        <h3 className="text-3xl font-bold text-brand-950">
          Misi Kami
        </h3>

        <div className="mt-5 space-y-5">
          {[
            "Mengembangkan dan memberdayakan sumber daya manusia yang kompeten di bidang ekspedisi dan pengiriman barang.",
            "Mengutamakan kepuasan pelanggan melalui pelayanan yang profesional serta membangun hubungan kerja sama yang saling menguntungkan.",
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4"
            >
              <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                {index + 1}
              </div>

              <p className="text-justify leading-7 text-gray-600">
                {item}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  </div>
</section>

{/* Keunggulan Layanan */}
<section className="bg-brand-50">
  <div className="mx-auto max-w-6xl px-4 py-20">

    {/* Heading */}
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <div className="mb-4 flex items-center justify-center gap-2">
        <span className="h-2 w-2 rounded-full bg-accent" />

        <p className="text-sm font-bold text-brand-600">
          Keunggulan Layanan
        </p>
      </div>

      <h2 className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
        Mengapa Memilih{" "}
        <span className="text-brand-600">
          SMT?
        </span>
      </h2>

      <p className="mt-5 leading-relaxed text-gray-600">
        Kami memahami bahwa setiap bisnis memiliki kebutuhan
        transportasi yang berbeda. Karena itu, kami menyediakan
        layanan yang memudahkan Anda dalam mengelola kebutuhan
        distribusi sehari-hari.
      </p>
    </div>

    {/* Card Keunggulan */}
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {[
        {
          icon: FileText,
          title: "Tagihan Perusahaan",
          description:
            "Sistem penagihan dengan invoice untuk memudahkan administrasi dan pencatatan keuangan perusahaan.",
        },
        {
          icon: Network,
          title: "Jangkauan Luas",
          description:
            "Mendukung kebutuhan distribusi di berbagai wilayah perkotaan hingga kawasan industri.",
        },
        {
          icon: UsersRound,
          title: "Tenaga Profesional",
          description:
            "Didukung oleh tim yang kompeten dan berpengalaman dalam bidang transportasi dan pengiriman barang.",
        },
        {
          icon: Headset,
          title: "Layanan Pelanggan Khusus",
          description:
            "Tim layanan pelanggan yang siap membantu Anda dalam koordinasi dan kebutuhan operasional.",
        },
        {
          icon: Wallet,
          title: "Harga Kompetitif",
          description:
            "Penawaran harga yang disesuaikan dengan kebutuhan armada dan periode sewa perusahaan Anda.",
        },
      ].map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="group rounded-3xl border border-brand-100 bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-brand-950 hover:bg-brand-950 hover:shadow-xl"
          >
            {/* Icon */}
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-all duration-500 group-hover:scale-110 group-hover:bg-white/10 group-hover:text-accent">
              <Icon
                size={28}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </div>

            {/* Judul */}
            <h3 className="mb-3 text-lg font-bold leading-snug text-brand-950 transition-colors duration-300 group-hover:text-white">
              {item.title}
            </h3>

            {/* Deskripsi */}
            <p className="text-sm leading-relaxed text-gray-600 transition-colors duration-300 group-hover:text-brand-100">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>

  </div>
</section>

      {/* Armada */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="mb-12 max-w-xl">
            <p className="text-sm font-semibold text-brand-600">
              ● Armada Kami
            </p>
            <h2 className="mt-3 text-3xl font-bold text-brand-950">
              Pilih armada sesuai kebutuhan muatan
            </h2>
          </div>
          <Gallery photos={fotoArmada()} compact />
          <div className="mt-8 text-center">
            <Link className="action" href="/galeri">
              Lihat semua armada →
            </Link>
          </div>
        </div>
      </section>

      {/* Skema driver */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-12 max-w-xl">
          <p className="text-sm font-semibold text-brand-600">● Skema Sewa</p>
          <h2 className="mt-3 text-3xl font-bold text-brand-950">
            Driver fleksibel sesuai keputusan Anda
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-brand-950 p-8 text-white">
            <h3 className="text-xl font-semibold">Driver dari SMT</h3>
            <p className="mt-3 text-brand-100">
             Kami menyediakan armada beserta pengemudi untuk mendukung kelancaran operasional dan distribusi bisnis Anda.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-100 bg-white p-8">
            <h3 className="text-xl font-semibold text-brand-900">
              Driver dari Perusahaan Anda
            </h3>
            <p className="mt-3 text-gray-600">
              Gunakan armada kami dengan pengemudi dari tim Anda sendiri, sesuai dengan kebutuhan dan standar operasional perusahaan.
            </p>
          </div>
        </div>
      </section>

      {/* Cakupan Wilayah */}
<CoverageMap />

      {/* CTA */}
      
    </>
  );
}
