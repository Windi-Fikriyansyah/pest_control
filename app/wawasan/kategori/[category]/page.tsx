import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { fetchWawasanArticlesByCategory } from "@/app/lib/supabase";

const CATEGORY_META: Record<
  string,
  {
    title: string;
    subtitle: string;
    badge: string;
    heroTitle: string;
    heroImage: string;
  }
> = {
  residential: {
    title: "Wawasan Residential",
    subtitle: "Edukasi & Perlindungan Hama Rumah Tinggal",
    badge: "Residential",
    heroTitle:
      "7 Tanda Awal Rumah Anda Terserang Rayap Sebelum Kerusakan Makin Parah",
    heroImage: "/images/artikel/rumah/bannerpc.png",
  },
  "komersial-industri": {
    title: "Wawasan Komersial & Industri",
    subtitle: "Edukasi Hama Gedung, Restoran & Pabrik",
    badge: "Komersial & Industri",
    heroTitle:
      "Waspada Hama Musim Hujan: Daftar Hama yang Sering Masuk ke Rumah dan Pencegahannya",
    heroImage: "/images/artikellayanan/inpeksi.jpg",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const meta = CATEGORY_META[category];

  if (!meta) {
    return {
      title: "Kategori Wawasan Tidak Ditemukan | VECOS Pest Control",
    };
  }

  return {
    title: `${meta.title} | VECOS Pest Control`,
    description: meta.subtitle,
  };
}

async function CategoryContent({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = CATEGORY_META[category];

  if (!meta) {
    notFound();
  }

  const { articles, popular } = await fetchWawasanArticlesByCategory(category);

  return (
    <div className="w-full bg-white min-h-[75vh] py-6 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Breadcrumb & Header Kategori Ringkas */}
        <div className="mb-5 flex items-center justify-between gap-2 flex-wrap">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-semibold text-zinc-500"
          >
            <Link href="/" className="hover:text-[#C81E27] transition-colors">
              Beranda
            </Link>
            <span>/</span>
            <span>Wawasan</span>
            <span>/</span>
            <span className="text-zinc-900 font-bold">{meta.badge}</span>
          </nav>

          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-red-50 text-[#C81E27] border border-red-200/70">
            {meta.badge}
          </span>
        </div>

        {/* 1. GAMBAR & JUDUL UTAMA KATEGORI (STATIS, BUKAN DARI DATABASE) */}
        <div className="mb-6 sm:mb-8">
          <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200/80 mb-3.5 sm:mb-4">
            <img
              src={meta.heroImage}
              alt={meta.heroTitle}
              className="w-full h-full object-cover block"
            />
          </div>

          <h1 className="text-xl sm:text-2xl md:text-[28px] font-black text-zinc-950 leading-snug tracking-tight">
            {meta.heroTitle}
          </h1>
        </div>

        {articles.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8 text-center">
            <p className="text-xs sm:text-sm text-zinc-500">
              Belum ada artikel wawasan berstatus published untuk kategori{" "}
              <span className="font-semibold text-zinc-700">{meta.badge}</span>.
            </p>
          </div>
        ) : (
          <>
            {/* 2. DAFTAR ARTIKEL KATEGORI DARI DATABASE */}
            <div className="space-y-4 sm:space-y-5 mb-8">
              {articles.map((article) => (
                <Link
                  key={article.id}
                  href={`/wawasan/${article.slug}`}
                  className="flex items-start gap-3.5 sm:gap-4 group"
                >
                  {/* Thumbnail Kiri */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200/80 shrink-0">
                    {article.coverImage ? (
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-400">
                        <svg
                          className="w-7 h-7"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.6"
                            d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                          />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Info Artikel Kanan */}
                  <div className="flex-1 min-w-0 pt-0.5">
                    <span className="text-[11px] sm:text-xs font-bold text-[#9a5b25] block mb-0.5">
                      {article.category}
                    </span>
                    <h2 className="text-sm sm:text-base font-extrabold text-zinc-950 leading-snug group-hover:text-[#C81E27] transition-colors line-clamp-3">
                      {article.title}
                    </h2>
                    <p className="text-[11px] sm:text-xs text-zinc-500 mt-1.5">
                      {article.relativeTime}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {/* 3. TOPIK EDUKASI POPULER (BERDASARKAN DATABASE VIEWS) */}
            {popular.length > 0 && (
              <section className="pt-6 mt-6 border-t border-zinc-200">
                <h2 className="text-base sm:text-lg font-extrabold text-[#1e3a8a] mb-5">
                  Topik Edukasi Populer
                </h2>

                <div className="space-y-4 sm:space-y-5">
                  {popular.map((item, idx) => (
                    <Link
                      key={item.id}
                      href={`/wawasan/${item.slug}`}
                      className="flex items-start gap-3 sm:gap-4 group"
                    >
                      <span className="text-lg sm:text-xl font-extrabold text-zinc-300 w-7 sm:w-8 shrink-0 leading-tight pt-0.5">
                        #{idx + 1}
                      </span>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm sm:text-base font-extrabold text-zinc-950 leading-snug group-hover:text-[#C81E27] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-zinc-500 mt-1">
                          {item.category} | {item.relativeTime}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function WawasanCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="w-full bg-white min-h-[70vh] py-8 px-4 sm:px-6">
          <div className="max-w-2xl mx-auto animate-pulse space-y-6">
            <div className="w-full aspect-[16/10] bg-zinc-200 rounded-2xl" />
            <div className="h-7 bg-zinc-200 rounded w-4/5" />
            <div className="space-y-4 pt-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-24 h-24 bg-zinc-200 rounded-xl shrink-0" />
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-3 bg-zinc-200 rounded w-1/4" />
                    <div className="h-4 bg-zinc-200 rounded w-full" />
                    <div className="h-3 bg-zinc-100 rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      }
    >
      <CategoryContent params={params} />
    </Suspense>
  );
}
