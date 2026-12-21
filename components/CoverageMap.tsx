"use client";

import { useState } from "react";
import Link from "next/link";

const regions = [
  {
    id: "banten",
    name: "Banten",
    color: "#4ca33a",
    description:
      "Melayani kebutuhan distribusi dan transportasi bisnis di wilayah Provinsi Banten.",
    cities: [
      "Tangerang",
      "Tangerang Selatan",
      "Serang",
      "Cilegon",
      "Lebak",
      "Pandeglang",
    ],
    path: `
      M273,328
      272,329 252,328 236,314 196,297
      116,307 84,296 69,303 59,289
      73,285 85,270 99,293 108,296
      115,280 132,264 136,237 142,235
      148,246 161,242 176,170 204,131
      215,129 220,146 232,153 246,139
      285,156 319,151 331,159 332,161
      323,168 336,204 337,204 337,214
      333,220 278,213 273,244 277,275
      292,288 274,313 Z
    `,
  },
  {
    id: "jakarta",
    name: "DKI Jakarta",
    color: "#2d6a24",
    description:
      "Mendukung kebutuhan operasional dan distribusi barang di wilayah DKI Jakarta.",
    cities: [
      "Jakarta Pusat",
      "Jakarta Selatan",
      "Jakarta Barat",
      "Jakarta Timur",
      "Jakarta Utara",
    ],
    path: `
      M332,161
      332,162 351,168 378,164 377,195
      369,217 354,210 347,213 340,206
      337,204 336,204 323,168 Z
    `,
  },
  {
    id: "jabar",
    name: "Jawa Barat",
    color: "#0f2e1b",
    description:
      "Mendukung pengiriman dan distribusi barang antarkota serta kawasan industri di Jawa Barat.",
    cities: [
      "Bogor",
      "Depok",
      "Bekasi",
      "Karawang",
      "Bandung",
      "Purwakarta",
      "Sukabumi",
      "Cirebon",
    ],
    path: `
      M378,164
      379,164 388,135 411,146 431,142
      444,146 465,176 492,184 502,193
      539,184 541,192 577,209 594,203
      596,191 625,194 627,211 642,230
      657,238 669,287 721,297 704,318
      701,343 685,355 665,357 658,380
      687,400 692,439 704,450 697,455
      687,450 681,460 675,454 657,455
      649,473 619,477 536,464 454,419
      272,398 269,372 284,362 282,356
      298,333 292,323 276,323 273,328
      274,313 292,288 277,275 273,244
      278,213 333,220 337,214 337,204
      340,206 347,213 354,210 369,217
      377,195 Z
    `,
  },
];

export default function CoverageMap() {
  const [activeRegion, setActiveRegion] = useState("jakarta");

  const [hoveredRegion, setHoveredRegion] = useState<
    string | null
  >(null);

  const selectedRegion =
    regions.find((region) => region.id === activeRegion) ||
    regions[0];

  return (
    <section
      id="cakupan-wilayah"
      className="overflow-hidden bg-brand-50"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-24">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />

            <p className="text-sm font-bold text-brand-600">
              Cakupan Wilayah
            </p>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl md:text-5xl">
            Jangkauan Layanan{" "}
            <span className="text-brand-600">Kami</span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-gray-600 md:text-lg">
            Dari pusat bisnis hingga kawasan industri, kami
            siap mendukung kelancaran distribusi barang Anda
            di DKI Jakarta, Banten, dan Jawa Barat.
          </p>
        </div>

        {/* Konten Peta */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">

          {/* Peta Interaktif */}
          <div className="relative">

            {/* Background dekoratif */}
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(#b1ceaa 1px, transparent 1px)",
                backgroundSize: "20px 20px",
                maskImage:
                  "radial-gradient(ellipse, black 30%, transparent 75%)",
              }}
            />

            <svg
              viewBox="20 35 750 480"
              className="relative h-auto w-full overflow-visible"
              aria-label="Peta cakupan layanan SMT"
            >
              <defs>
                <filter
                  id="region-shadow"
                  x="-30%"
                  y="-30%"
                  width="160%"
                  height="160%"
                >
                  <feDropShadow
                    dx="0"
                    dy="8"
                    stdDeviation="8"
                    floodColor="#0f2e1b"
                    floodOpacity="0.16"
                  />
                </filter>
              </defs>

              {/* Bentuk Provinsi */}
              <g filter="url(#region-shadow)">
                {regions.map((region) => {
                  const active = activeRegion === region.id;
                  const hovered = hoveredRegion === region.id;

                  return (
                    <path
                      key={region.id}
                      d={region.path}
                      fill={
                        active
                          ? "#f2b230"
                          : hovered
                          ? "#77b969"
                          : region.color
                      }
                      stroke="#f4f8f1"
                      strokeWidth="3"
                      strokeLinejoin="round"
                      className="cursor-pointer transition-all duration-300"
                      onClick={() => setActiveRegion(region.id)}
                      onMouseEnter={() =>
                        setHoveredRegion(region.id)
                      }
                      onMouseLeave={() =>
                        setHoveredRegion(null)
                      }
                      role="button"
                      tabIndex={0}
                      aria-label={region.name}
                      aria-pressed={active}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveRegion(region.id);
                        }
                      }}
                    >
                      <title>{region.name}</title>
                    </path>
                  );
                })}
              </g>

              {/* Label Banten */}
              <text
                x="218"
                y="232"
                textAnchor="middle"
                fontSize="24"
                fontWeight="700"
                fill={
                  activeRegion === "banten"
                    ? "#0f2e1b"
                    : "#ffffff"
                }
                className="pointer-events-none select-none"
              >
                Banten
              </text>

              {/* Label Jawa Barat */}
              <text
                x="493"
                y="326"
                textAnchor="middle"
                fontSize="28"
                fontWeight="700"
                fill={
                  activeRegion === "jabar"
                    ? "#0f2e1b"
                    : "#ffffff"
                }
                className="pointer-events-none select-none"
              >
                Jawa Barat
              </text>

              {/* Garis penunjuk Jakarta */}
              <path
                d="M352 185 L352 98"
                fill="none"
                stroke="#0f2e1b"
                strokeWidth="2"
                strokeDasharray="5 5"
                className="pointer-events-none"
              />

              {/* Marker Jakarta */}
              <circle
                cx="352"
                cy="185"
                r="8"
                fill="#ffffff"
                stroke="#0f2e1b"
                strokeWidth="3"
                className="pointer-events-none"
              />

              <circle
                cx="352"
                cy="185"
                r="15"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                opacity="0.6"
                className="pointer-events-none"
              />

              {/* Label Jakarta */}
              <g
                className="cursor-pointer"
                onClick={() => setActiveRegion("jakarta")}
                aria-hidden="true"
              >
                <rect
                  x="257"
                  y="45"
                  width="190"
                  height="53"
                  rx="26"
                  fill={
                    activeRegion === "jakarta"
                      ? "#f2b230"
                      : "#0f2e1b"
                  }
                  className="transition-colors duration-300"
                />

                <text
                  x="352"
                  y="79"
                  textAnchor="middle"
                  fontSize="22"
                  fontWeight="700"
                  fill={
                    activeRegion === "jakarta"
                      ? "#0f2e1b"
                      : "#ffffff"
                  }
                  className="select-none"
                >
                  DKI Jakarta
                </text>
              </g>
            </svg>

            {/* Petunjuk */}
            <p className="mt-4 text-center text-xs text-gray-500">
              Pilih wilayah pada peta untuk melihat informasi
              layanan.
            </p>
          </div>

          {/* Detail Wilayah */}
          <div>

            {/* Pilihan Provinsi */}
            <div className="mb-6 flex flex-wrap gap-2">
              {regions.map((region) => (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setActiveRegion(region.id)}
                  aria-pressed={activeRegion === region.id}
                  className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    activeRegion === region.id
                      ? "border-brand-950 bg-brand-950 text-white shadow-md"
                      : "border-brand-100 bg-white text-brand-950 hover:border-brand-600 hover:bg-brand-100"
                  }`}
                >
                  {region.name}
                </button>
              ))}
            </div>

            {/* Card Informasi */}
            <div
              className="rounded-3xl border border-brand-100 bg-white p-7 shadow-sm md:p-8"
              aria-live="polite"
            >
              <div
                key={selectedRegion.id}
                className="coverage-detail"
              >
                {/* Icon Lokasi */}
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.8}
                    stroke="currentColor"
                    className="h-7 w-7 text-brand-600"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"
                    />

                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>

                {/* Nama Provinsi */}
                <h3 className="text-3xl font-extrabold tracking-tight text-brand-950">
                  {selectedRegion.name}
                </h3>

                {/* Deskripsi */}
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {selectedRegion.description}
                </p>

                {/* Daftar Kota */}
                <div className="mt-6 border-t border-brand-100 pt-5">
                  <p className="mb-3 text-sm font-semibold text-brand-950">
                    Contoh wilayah tujuan
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {selectedRegion.cities.map((city) => (
                      <span
                        key={city}
                        className="rounded-full bg-brand-50 px-3.5 py-2 text-xs font-medium text-brand-800 transition-colors duration-300 hover:bg-brand-100"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tombol Konsultasi */}
                <Link
                  href="/kontak"
                  className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-brand-950 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-800 hover:shadow-lg"
                >
                  Konsultasikan Rute Anda

                  <svg
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14m-7-7 7 7-7 7"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}