import Quote from "@/components/Quote";
import { kontak } from "@/components/fleet";

export const metadata = {
  title: "Minta Penawaran | SMT",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<
    Record<string, string | string[] | undefined>
  >;
}) {
  const { armada, durasi } = await searchParams;

  const whatsapp =
    kontak.wa.replace(/^0/, "62") || "6281381323675";

  const email =
    process.env.NEXT_PUBLIC_EMAIL || "bowosuksestrans@gmail.com";

  return (
    <section className="wrap grid items-start gap-10 md:grid-cols-[2fr_3fr]">
      {/* Bagian kiri */}
      <div className="min-w-0">
        <p className="label">Kontak SMT</p>

        <h1 className="title">
          Minta{" "}
          <span className="text-brand-600">
            penawaran
          </span>
        </h1>

        {/* Contact Card */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-brand-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-brand-950">
            Hubungi Kami Langsung
          </h2>

          

          <div className="mt-6 space-y-4">
            {/* WhatsApp */}
            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                "Halo SMT, saya ingin bertanya mengenai layanan penyewaan armada."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-brand-100 bg-brand-50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-brand-600 hover:shadow-md"
            >
              {/* Icon WhatsApp */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-950 text-white transition-all duration-300 group-hover:bg-brand-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.496.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.981.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.003-5.45 4.437-9.884 9.888-9.884a9.817 9.817 0 0 1 6.99 2.899 9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.887 9.884M20.463 3.488A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.304-1.654a11.882 11.882 0 0 0 5.684 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-gray-500">
                  WhatsApp
                </p>

                <p className="mt-1 text-sm font-bold text-brand-950 sm:text-base">
                  +{whatsapp.replace(
                    /^(\d{2})(\d{3})(\d{4})(\d+)$/,
                    "$1 $2-$3-$4"
                  )}
                </p>
              </div>

              {/* Arrow */}
              <svg
                className="h-5 w-5 shrink-0 text-brand-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 17L17 7M7 7h10v10"
                />
              </svg>
            </a>

            {/* Email */}
            <a
              href={`mailto:${email}?subject=${encodeURIComponent(
                "Permintaan Informasi Sewa Armada"
              )}`}
              className="group flex items-center gap-4 rounded-2xl border border-brand-100 bg-brand-50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-brand-600 hover:shadow-md"
            >
              {/* Icon Email */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-950 text-white transition-all duration-300 group-hover:bg-brand-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                  stroke="currentColor"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5A2.25 2.25 0 0 1 19.5 19.5h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0l-7.5-4.615a2.25 2.25 0 0 1-1.07-1.916V6.75"
                  />
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-gray-500">
                  Email
                </p>

                <p className="mt-1 text-sm font-bold text-brand-950 [overflow-wrap:anywhere] sm:text-base">
                  {email}
                </p>
              </div>

              {/* Arrow */}
              <svg
                className="h-5 w-5 shrink-0 text-brand-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 17L17 7M7 7h10v10"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bagian kanan - Form Penawaran */}
      <Quote
        key={String(armada) + String(durasi)}
        unit={String(armada || "")}
        period={String(durasi || "")}
      />
    </section>
  );
}