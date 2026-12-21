export const wilayah = [
  "DKI Jakarta",
  "Banten",
  "Jawa Barat",
];

export const armada = [
  {
    id: "cde-standar",
    nama: "CDE Standar",
    models: [
      {
        name: "Isuzu Elf",
        jumlah: 8,
      },
      {
        name: "Mitsubishi Canter",
        jumlah: 1,
      },
    ],
  },
  {
    id: "cde-long",
    nama: "CDE Long",
    models: [
      {
        name: "Isuzu NLR85",
        jumlah: 1,
      },
      {
        name: "Mitsubishi Canter",
        jumlah: 1,
      },
    ],
  },
  {
    id: "cdd-standar",
    nama: "CDD Standar",
    models: [
      {
        name: "Isuzu Elf",
        jumlah: 1,
      },
    ],
  },
  {
    id: "apv-box",
    nama: "APV Box",
    models: [
      {
        name: "Suzuki APV",
        jumlah: 1,
      },
    ],
  },
].map((a) => ({
  ...a,
  count: a.models.reduce(
    (n, m) => n + m.jumlah,
    0
  ),
}));

// Menghitung total seluruh armada
export const total = armada.reduce(
  (n, a) => n + a.count,
  0
);

// Informasi kontak
export const kontak = {
  wa: process.env.NEXT_PUBLIC_WHATSAPP?.replace(/\D/g, "") || "",
  email: process.env.NEXT_PUBLIC_EMAIL || "",
  dummy: "0813-8132-3675",
};