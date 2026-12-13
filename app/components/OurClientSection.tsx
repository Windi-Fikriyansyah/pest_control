"use client";

import Image from "next/image";

interface ClientLogoItem {
  name: string;
  image: string;
  extraZoom?: boolean;
  noZoom?: boolean;
}

const clientLogosRow1: ClientLogoItem[] = [
  { name: "Logo 1", image: "/images/logo/1.png", extraZoom: true },
  { name: "Logo 2", image: "/images/logo/2.png" },
  { name: "Logo 3", image: "/images/logo/3.png", extraZoom: true },
  { name: "Logo 4", image: "/images/logo/4.png" },
  { name: "Logo 5", image: "/images/logo/5.png" },
  { name: "Logo 6", image: "/images/logo/6.png", noZoom: true },
  { name: "Logo 7", image: "/images/logo/7.png", extraZoom: true },
  { name: "Logo 8", image: "/images/logo/8.png" },
  { name: "Logo 9", image: "/images/logo/9.png" },
];

const clientLogosRow2: ClientLogoItem[] = [
  { name: "Logo 10", image: "/images/logo/10.png" },
  { name: "Logo 11", image: "/images/logo/11.png" },
  { name: "Logo 12", image: "/images/logo/12.png" },
  { name: "Logo 13", image: "/images/logo/13.png" },
  { name: "Logo 14", image: "/images/logo/14.png", extraZoom: true },
  { name: "Logo 15", image: "/images/logo/15.png" },
  { name: "Logo 16", image: "/images/logo/16.png" },
  { name: "Logo 17", image: "/images/logo/17.png?v=3", noZoom: true },
  { name: "Logo 18", image: "/images/logo/18.png" },
];

function ClientLogoRow({
  logos,
  directionClass,
  rowKey,
}: {
  logos: ClientLogoItem[];
  directionClass: string;
  rowKey: string;
}) {
  return (
    <div className="w-full overflow-hidden">
      <div className={`${directionClass} flex items-center gap-3 sm:gap-5 py-1`}>
        {[...logos, ...logos].map((client, idx) => (
          <div
            key={`${rowKey}-${idx}`}
            className="h-16 sm:h-22 w-40 xs:w-48 sm:w-56 px-3 sm:px-4 py-2 bg-white/95 rounded-xl sm:rounded-2xl border border-zinc-200/80 shadow-2xs hover:shadow-md hover:border-red-200 transition-all flex items-center justify-center shrink-0"
            title={client.name}
          >
            <div className="relative w-full h-full max-h-11 sm:max-h-15 flex items-center justify-center">
              <Image
                src={client.image}
                alt={client.name}
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 640px) 160px, 224px"
                className={`object-contain transition-transform duration-300 ${
                  client.noZoom ||
                  client.extraZoom === false ||
                  client.image.includes("6.png")
                    ? "scale-100"
                    : client.extraZoom
                      ? "scale-[1.45] sm:scale-[1.55] hover:scale-[1.60]"
                      : "scale-120 sm:scale-130 hover:scale-135"
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Section Our Client (2 baris marquee berlawanan arah) sesuai tampilan halaman utama.
 */
export default function OurClientSection() {
  return (
    <section id="tentang" className="space-y-5 w-full overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
        <div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-zinc-950 tracking-tight">
            Our Client
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 font-medium">
            Dipercaya oleh institusi, fasilitas publik, perhotelan, dan korporasi terkemuka
          </p>
        </div>
      </div>

      <div className="relative w-full py-2 space-y-3 sm:space-y-4 overflow-hidden">
        {/* Soft Edge Gradient Fade Masks (Kiri & Kanan) */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-[#eef1f5] via-[#eef1f5]/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-[#eef1f5] via-[#eef1f5]/80 to-transparent z-10 pointer-events-none" />

        <ClientLogoRow
          logos={clientLogosRow1}
          directionClass="animate-marquee-right"
          rowKey="row1"
        />
        <ClientLogoRow
          logos={clientLogosRow2}
          directionClass="animate-marquee-left"
          rowKey="row2"
        />
      </div>
    </section>
  );
}
