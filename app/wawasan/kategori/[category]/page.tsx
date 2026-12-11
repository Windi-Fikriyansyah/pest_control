import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { fetchWawasanArticlesByCategory } from "@/app/lib/supabase";
import WawasanTrendingSlider from "@/app/components/WawasanTrendingSlider";
import NowTrendingSidebar from "@/app/components/NowTrendingSidebar";
import TopikEdukasiPopulerList from "@/app/components/TopikEdukasiPopulerList";
import WawasanArticleList from "@/app/components/WawasanArticleList";
import WawasanHomepageSidebar from "@/app/components/WawasanHomepageSidebar";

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

  const { articles, popular, topArticles, trendingArticles } =
    await fetchWawasanArticlesByCategory(category);

  return (
    <div className="w-full bg-white min-h-[75vh] py-6 sm:py-10 px-4 sm:px-8 lg:px-12">
      <div className="w-full">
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

        {/* Layout 2 Kolom: Kiri Konten Utama, Kanan Now Trending */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-8 min-w-0">
            {/* 1. SLIDER ARTIKEL TOP TRENDING (MAKSIMAL 5 ARTIKEL is_top = TRUE, AUTO 10 DETIK) */}
            <WawasanTrendingSlider
              articles={topArticles}
              fallbackTitle={meta.heroTitle}
              fallbackImage={meta.heroImage}
            />

        {articles.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8 text-center">
            <p className="text-xs sm:text-sm text-zinc-500">
              Belum ada artikel wawasan berstatus published untuk kategori{" "}
              <span className="font-semibold text-zinc-700">{meta.badge}</span>.
            </p>
          </div>
        ) : (
          <>
            {/* 2. DAFTAR ARTIKEL KATEGORI DARI DATABASE (PAGINATION 10 DATA) */}
            <WawasanArticleList articles={articles} />

            {/* 3. TOPIK EDUKASI POPULER (FILTER is_populer = TRUE, 5 DATA PER KLIK) */}
            <TopikEdukasiPopulerList articles={popular} />
          </>
        )}
          </div>

          {/* Kolom Kanan: Now Trending + Semua Section Halaman Utama */}
          <div className="lg:col-span-4">
            <NowTrendingSidebar articles={trendingArticles} />
            <WawasanHomepageSidebar />
          </div>
        </div>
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
        <div className="w-full bg-white min-h-[70vh] py-8 px-4 sm:px-8 lg:px-12">
          <div className="w-full animate-pulse space-y-6">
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
