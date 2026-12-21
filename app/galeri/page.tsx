import Gallery from "@/components/Gallery";
import { fotoArmada } from "@/components/assets";
import { total, armada } from "@/components/fleet";

export const metadata = {
  title: "Galeri Armada | SMT",
};

export default function Page() {
  return (
    <section className="wrap">
      <p className="label">Galeri Armada</p>

      <h1 className="title">
        {total} unit dalam{" "}
        <span className="text-brand-600">
          {armada.length} tipe armada
        </span>
      </h1>

      <p className="intro">
        Temukan armada yang sesuai dengan kebutuhan distribusi
        dan operasional bisnis Anda. Hubungi kami untuk informasi
        ketersediaan unit dan penawaran harga sewa.
      </p>

      <Gallery photos={fotoArmada()} />
    </section>
  );
}