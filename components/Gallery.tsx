"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Truck from "./Truck";
import { armada, total } from "./fleet";

export default function Gallery({
  photos,
  compact = false,
}: {
  photos: (string | null)[];
  compact?: boolean;
}) {
  const [filter, setFilter] = useState("");

  const options = [
    { id: "", nama: "Semua", count: total },
    ...armada,
  ];

  return (
    <>
      {/* Filter Armada */}
      {!compact && (
        <div
          className="mb-9 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter tipe armada"
        >
          {options.map((a) => (
            <button
              key={a.id}
              aria-pressed={filter === a.id}
              className="cursor-pointer rounded-full border border-brand-100 bg-white px-4 py-2 text-sm font-semibold transition hover:border-brand-600 aria-pressed:bg-brand-950 aria-pressed:text-white"
              onClick={() => setFilter(a.id)}
            >
              {a.nama} ({a.count})
            </button>
          ))}
        </div>
      )}

      {/* Grid Galeri Armada */}
      <div
        aria-live="polite"
        className={
          compact
            ? "grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            : "grid gap-6 md:grid-cols-2"
        }
      >
        {armada.map((a, i) => {
          if (filter && filter !== a.id) return null;

          const photo = photos[i];

          return (
            <article
              id={compact ? undefined : a.id}
              key={a.id + filter}
              className={
                "fleet-card group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white " +
                (filter
                  ? "md:col-span-2 md:grid md:grid-cols-2"
                  : "")
              }
            >
              {/* Foto Armada */}
              <div className="relative flex min-h-40 items-center overflow-hidden bg-brand-50">
                {photo ? (
                  <Image
                    src={photo}
                    alt={a.nama + " - SMT"}
                    width={900}
                    height={510}
                    sizes="(max-width:768px) 100vw, 550px"
                    className="aspect-video h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <Truck id={a.id} />
                )}
              </div>

              {/* Informasi Armada */}
              <div className="flex flex-1 flex-col p-5">

                {/* Nama dan Total Unit */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-bold">
                    {a.nama}
                  </h3>

                  <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-bold">
                    {a.count} Unit
                  </span>
                </div>

                {/* Merek dan Jumlah Unit */}
                {!compact && (
                  <div className="mt-5 mb-6">
                    {a.models.map((m) => (
                      <div
                        key={m.name}
                        className="flex items-center justify-between gap-2 border-t border-brand-100 py-3 text-sm"
                      >
                        <span className="font-medium text-brand-950">
                          {m.name}
                        </span>

                        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">
                          {m.jumlah} Unit
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tombol Detail dan Penawaran */}
                <Link
                  className="mt-auto self-start text-sm font-bold text-brand-800"
                  href={
                    compact
                      ? "/galeri#" + a.id
                      : "/kontak?armada=" + a.id
                  }
                >
                  {compact
                    ? "Lihat detail"
                    : "Minta penawaran"}{" "}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}