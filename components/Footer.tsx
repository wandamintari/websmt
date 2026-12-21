import Image from "next/image";
import Link from "next/link";
import { kontak } from "./fleet";
import { tersedia } from "./assets";

const menu = [
  { label: "Beranda", href: "/" },
  { label: "Layanan Kami", href: "/layanan" },
  { label: "Galeri Armada", href: "/galeri" },
  { label: "Kontak", href: "/kontak" },
];

// Icon WhatsApp
function WhatsAppIcon({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.496.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.981.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.003-5.45 4.437-9.884 9.888-9.884a9.817 9.817 0 0 1 6.99 2.899 9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.887 9.884M20.463 3.488A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.304-1.654a11.882 11.882 0 0 0 5.684 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

// Icon Email
function EmailIcon({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.8}
      stroke="currentColor"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="3"
      />

      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 7l9 6 9-6"
      />
    </svg>
  );
}

// Icon Lokasi
function LocationIcon({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.8}
      stroke="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"
      />

      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function Footer() {
  const logo = tersedia("/logoSMT.png");

  const whatsapp = kontak.wa.replace(/^0/, "62");

  const email = process.env.NEXT_PUBLIC_EMAIL || "";

  const alamat = process.env.NEXT_PUBLIC_ALAMAT || "";

  const pesan = encodeURIComponent(
    "Halo SMT, saya ingin mendapatkan informasi lebih lanjut mengenai layanan penyewaan armada."
  );

  const whatsappLink = whatsapp
    ? `https://wa.me/${whatsapp}?text=${pesan}`
    : "/kontak";

  const emailLink = email
    ? `mailto:${email}?subject=${encodeURIComponent(
        "Informasi Penyewaan Armada"
      )}`
    : "/kontak";

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    alamat
  )}`;

  return (
    <>
      {/* FOOTER */}
      <footer className="bg-brand-950 text-white">
        <div className="mx-auto max-w-6xl px-4">

          {/* Konten Utama Footer */}
          <div className="grid grid-cols-1 gap-10 pt-16 pb-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.3fr_1fr] lg:gap-12 lg:pt-20 lg:pb-32">

            {/* KOLOM 1 - Logo & Brand */}
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-3 transition-transform duration-300 hover:scale-105"
              >
                {logo ? (
                  <Image
                    src="/logoSMT.png"
                    alt="PT. Sukses Maju Transport"
                    width={200}
                    height={100}
                    className="h-16 w-auto max-w-44 object-contain "
                  />
                ) : (
                  <span className="text-3xl font-black italic text-white">
                    SMT
                    <span className="text-accent">.</span>
                  </span>
                )}
              </Link>

              <p className="mt-3 text-sm font-semibold text-white">
                PT. Sukses Maju Transport
              </p>

              <p className="mt-1 text-xs leading-relaxed text-brand-100/70">
                Your Reliable Trucking Partner
              </p>

              {/* Icon Kontak */}
              <div className="mt-5 flex items-center gap-2.5">

                {/* WhatsApp */}
                <a
                  href={whatsappLink}
                  target={whatsapp ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label="WhatsApp SMT"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:text-brand-950"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </a>

                {/* Email */}
                <a
                  href={emailLink}
                  aria-label="Email SMT"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:text-brand-950"
                >
                  <EmailIcon className="h-4 w-4" />
                </a>

                {/* Google Maps */}
                {alamat && (
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Lokasi kantor SMT"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:text-brand-950"
                  >
                    <LocationIcon className="h-4 w-4" />
                  </a>
                )}

              </div>
            </div>

            {/* KOLOM 2 - Navigasi */}
            <div>
              <ul className="space-y-4">
                {menu.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group relative inline-block text-sm font-medium text-white transition-colors duration-300 hover:text-accent"
                    >
                      {item.label}

                      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* KOLOM 3 - Alamat */}
            <div>
              <h3 className="mb-5 text-base font-bold text-white">
                {alamat ? "Alamat" : "Wilayah Layanan"}
              </h3>

              {alamat ? (
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm leading-7 text-brand-100 transition-colors duration-300 hover:text-accent"
                >
                  {alamat}
                </a>
              ) : (
                <p className="text-sm leading-7 text-brand-100">
                  DKI Jakarta, Banten, dan Jawa Barat.
                </p>
              )}

              {/* Email Pill */}
              {email && (
                <a
                  href={emailLink}
                  className="group mt-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 px-4 py-3 text-xs text-white transition-all duration-300 hover:border-accent hover:text-accent"
                >
                  <EmailIcon className="h-4 w-4 shrink-0 text-accent" />

                  <span className="break-all">
                    {email}
                  </span>
                </a>
              )}
            </div>

            {/* KOLOM 4 - Tombol Kontak */}
            <div>
              <h3 className="mb-5 text-sm font-semibold text-white">
                Informasi Lebih Lanjut, Hubungi
              </h3>

              <div className="flex flex-col gap-3">

                {/* Button WhatsApp */}
                <a
                  href={whatsappLink}
                  target={whatsapp ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-700 hover:shadow-lg"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  WhatsApp
                </a>

                {/* Button Email */}
                <a
                  href={emailLink}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-transparent px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-brand-950"
                >
                  <EmailIcon className="h-5 w-5" />
                  Email
                </a>

              </div>
            </div>

          </div>

          {/* Copyright */}
          <div className="border-t border-white/15 py-6">
            <p className="pr-14 text-xs leading-relaxed text-brand-100/80 sm:text-sm">
              © {new Date().getFullYear()}{" "}
              <span className="font-medium text-white">
                PT. Sukses Maju Transport.
              </span>{" "}
              All Rights Reserved.
            </p>
          </div>

        </div>
      </footer>

      {/* FLOATING CONTACT BUTTON */}
      <div className="fixed right-4 bottom-6 z-40 flex flex-col gap-3 md:right-6 md:bottom-8">

        {/* Floating WhatsApp */}
        {whatsapp && (
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi melalui WhatsApp"
            className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-brand-700 md:h-14 md:w-14"
          >
            <WhatsAppIcon className="h-6 w-6 md:h-7 md:w-7" />

            {/* Tooltip */}
            <span className="pointer-events-none absolute right-full mr-3 hidden translate-x-2 whitespace-nowrap rounded-lg bg-brand-950 px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
              Chat WhatsApp
            </span>
          </a>
        )}

        {/* Floating Email */}
        {email && (
          <a
            href={emailLink}
            aria-label="Hubungi melalui Email"
            className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-accent text-brand-950 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-accent-dark md:h-14 md:w-14"
          >
            <EmailIcon className="h-6 w-6 md:h-7 md:w-7" />

            {/* Tooltip */}
            <span className="pointer-events-none absolute right-full mr-3 hidden translate-x-2 whitespace-nowrap rounded-lg bg-brand-950 px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
              Kirim Email
            </span>
          </a>
        )}

      </div>
    </>
  );
}