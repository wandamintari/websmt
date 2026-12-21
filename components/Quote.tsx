"use client";

import { armada, kontak } from "./fleet";
export default function Quote({
  unit,
  period,
}: {
  unit: string;
  period: string;
}) {
  const nomor = kontak.wa.replace(/^0/, "62");

  return (
    <form
      className="quote grid gap-5 rounded-3xl border border-brand-100 bg-white p-6 sm:grid-cols-2 sm:p-9"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const field = (key: string) => String(data.get(key) ?? "").trim();
        const pesan = [
          "Halo SMT, saya ingin meminta penawaran sewa truk.",
          "",
          "Nama/perusahaan: " + field("Pemesan"),
          "Armada: " + (field("Armada") || "Mohon rekomendasi dari SMT"),
          "Jumlah unit: " + field("Jumlah unit"),
          "Kontrak: " + field("Kontrak"),
          "Pengemudi: " + field("Pengemudi"),
          "Rute: " + field("Asal") + " → " + field("Tujuan"),
          ...(field("Detail") ? ["Detail: " + field("Detail")] : []),
          "",
          "Mohon informasi tarif dan ketersediaan unit. Terima kasih.",
        ].join("\n");

        // Tanpa nomor bisnis, WhatsApp meminta pengguna memilih penerima.
        window.location.assign(
          "https://wa.me/" + nomor + "?text=" + encodeURIComponent(pesan),
        );
      }}
    >
      
      <label className="sm:col-span-2">
        Nama atau perusahaan
        <input
          name="Pemesan"
          required
          pattern=".*\S.*"
          autoComplete="organization"
        />
      </label>
      <label>
        Armada
        <select
          name="Armada"
          defaultValue={armada.find((a) => a.id === unit)?.nama || ""}
        >
          <option value="">Bantu pilih armada</option>
          {armada.map((a) => (
            <option key={a.id}>{a.nama}</option>
          ))}
        </select>
      </label>
      <label>
        Jumlah unit
        <input
          name="Jumlah unit"
          type="number"
          min="1"
          defaultValue="1"
          required
        />
      </label>
      <label>
        Kontrak
        <select
          name="Kontrak"
          defaultValue={period === "Tahunan" ? period : "Bulanan"}
        >
          <option>Bulanan</option>
          <option>Tahunan</option>
        </select>
      </label>
      <label>
        Pengemudi
        <select name="Pengemudi">
          <option>Dari SMT</option>
          <option>Dari perusahaan saya</option>
          <option>Belum ditentukan</option>
        </select>
      </label>
      <label>
        Titik muat
        <input
          name="Asal"
          required
          pattern=".*\S.*"
          placeholder="Misalnya, Bekasi"
        />
      </label>
      <label>
        Tujuan
        <input
          name="Tujuan"
          required
          pattern=".*\S.*"
          placeholder="Misalnya, Tangerang"
        />
      </label>
      <label className="sm:col-span-2">
        Detail kebutuhan (opsional)
        <textarea
          rows={3}
          name="Detail"
          placeholder="Jenis, ukuran dan berat barang, tanggal mulai, lama sewa, frekuensi perjalanan"
        />
      </label>
      <button type="submit" className="action sm:col-span-2">
        Lanjut ke WhatsApp →
      </button>
    </form>
  );
}
