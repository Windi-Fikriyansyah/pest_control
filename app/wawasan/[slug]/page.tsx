import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import CallCenterButton from "@/app/components/CallCenterButton";
import {
  fetchWawasanArticleBySlug,
  fetchWawasanArticles,
} from "@/app/lib/supabase";
import NowTrendingSidebar from "@/app/components/NowTrendingSidebar";
import WawasanHomepageSidebar from "@/app/components/WawasanHomepageSidebar";
import WawasanArticleTracker from "@/app/components/WawasanArticleTracker";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await fetchWawasanArticleBySlug(slug);

  if (!article) {
    return {
      title: "Wawasan Tidak Ditemukan | VECOS Pest Control",
    };
  }

  return {
    title: `${article.title} | Wawasan VECOS Pest Control`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      images: article.coverImage
        ? [
            {
              url: article.coverImage,
              width: 1200,
              height: 630,
              alt: article.title,
            },
          ]
        : [],
    },
  };
}

function renderPlainContent(content: string) {
  const blocks = content
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks.map((block, idx) => {
    if (block.startsWith("### ")) {
      return (
        <h4
          key={idx}
          className="text-base sm:text-lg font-bold text-zinc-800 mt-6 mb-2 leading-snug"
        >
          {block.replace(/^###\s+/, "")}
        </h4>
      );
    }
    if (block.startsWith("## ")) {
      return (
        <h3
          key={idx}
          className="text-lg sm:text-xl md:text-2xl font-extrabold text-zinc-900 mt-8 mb-3 leading-snug"
        >
          {block.replace(/^##\s+/, "")}
        </h3>
      );
    }
    if (block.startsWith("# ")) {
      return (
        <h2
          key={idx}
          className="text-xl sm:text-2xl md:text-3xl font-black text-zinc-950 mt-10 mb-4 pt-4 border-t border-zinc-100 leading-tight"
        >
          {block.replace(/^#\s+/, "")}
        </h2>
      );
    }

    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    const isListBlock = lines.every(
      (l) => l.startsWith("- ") || l.startsWith("• ") || l.startsWith("* ")
    );

    if (isListBlock) {
      return (
        <div key={idx} className="space-y-2 my-3">
          {lines.map((line, lIdx) => (
            <div
              key={lIdx}
              className="flex items-start gap-3 pl-2 sm:pl-4"
            >
              <span className="shrink-0 w-2 h-2 rounded-full bg-[#C81E27] mt-2" />
              <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                {line.replace(/^[-•*]\s+/, "")}
              </p>
            </div>
          ))}
        </div>
      );
    }

    return (
      <p
        key={idx}
        className="text-sm sm:text-base text-zinc-700 leading-relaxed tracking-normal font-normal text-justify sm:text-left whitespace-pre-line"
      >
        {block}
      </p>
    );
  });
}

async function WawasanContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await fetchWawasanArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const allArticles = await fetchWawasanArticles();
  const relatedArticles = allArticles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);
  const trendingArticles = allArticles.filter((item) => item.isTrending);

  const isHtmlContent = /<[a-z][\s\S]*>/i.test(article.content);

  return (
    <div className="w-full py-8 sm:py-12 px-3 sm:px-6 lg:px-10">
      <WawasanArticleTracker articleId={article.id} slug={article.slug} />
      <div className="w-full">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-500 mb-6 flex-wrap"
        >
          <Link href="/" className="hover:text-[#C81E27] transition-colors">
            Beranda
          </Link>
          <span>/</span>
          <span className="text-zinc-400">Wawasan</span>
          <span>/</span>
          <span className="text-zinc-900 font-bold line-clamp-1">
            {article.title}
          </span>
        </nav>

        {/* Layout 2 Kolom: Kiri Detail Artikel, Kanan Now Trending */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-8 min-w-0">
            {/* Card Utama Artikel */}
            <article className="bg-white rounded-3xl shadow-sm border border-zinc-200/90 overflow-hidden p-5 sm:p-8 md:p-12">
          {/* Meta Badges */}
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-[#C81E27] text-xs font-extrabold uppercase tracking-wider">
              {article.category}
            </span>
            <span className="text-xs font-medium text-zinc-500">
              Ditinjau oleh : Tim Manajemen Hama Terpadu (IPM)
            </span>
            <span className="text-zinc-300">•</span>
            <span className="text-xs font-medium text-zinc-500">
              {article.readTime}
            </span>
          </div>

          {/* Judul Artikel */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 leading-tight tracking-tight mb-4">
            {article.title}
          </h1>

          {/* Ringkasan / Excerpt */}
          {article.hasExplicitDescription && article.description && (
            <p className="text-sm sm:text-base md:text-lg text-zinc-600 leading-relaxed mb-6 pb-6 border-b border-zinc-100">
              {article.description}
            </p>
          )}

          {/* Cover Image */}
          {article.coverImage && (
            <figure className="mb-8 mt-4">
              <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-zinc-200 bg-zinc-50">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-auto max-h-[520px] object-contain mx-auto block"
                />
              </div>
            </figure>
          )}

          {/* Isi Konten Artikel */}
          <div id="wawasan-article-body" className="space-y-4">
            {article.content ? (
              isHtmlContent ? (
                <div
                  className="prose prose-zinc max-w-none prose-headings:font-extrabold prose-headings:text-zinc-950 prose-p:text-zinc-700 prose-p:leading-relaxed prose-a:text-[#C81E27] prose-img:rounded-2xl"
                  dangerouslySetInnerHTML={{ __html: article.content }}
                />
              ) : (
                renderPlainContent(article.content)
              )
            ) : (
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {article.description}
              </p>
            )}
          </div>

          {/* Gambar Tambahan Jika Ada Lebih Dari 1 Gambar */}
          {article.images.length > 1 && (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {article.images.slice(1).map((imgUrl, idx) => (
                <figure
                  key={idx}
                  className="rounded-2xl overflow-hidden shadow-sm border border-zinc-200 bg-zinc-50"
                >
                  <img
                    src={imgUrl}
                    alt={`${article.title} - Gambar ${idx + 2}`}
                    loading="lazy"
                    className="w-full h-auto object-cover block"
                  />
                </figure>
              ))}
            </div>
          )}

          {/* Keywords / Tags */}
          {article.keywords.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-2">
              {article.keywords.map((kw, idx) => (
                <span
                  key={idx}
                  className="text-xs font-semibold text-zinc-600 bg-zinc-100 border border-zinc-200/80 px-3 py-1 rounded-full"
                >
                  #{kw}
                </span>
              ))}
            </div>
          )}

          {/* Bagian Penutup Artikel & CTA */}
          <div className="pt-8 mt-12 border-t border-zinc-200 space-y-6">
            <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 py-2">
              <a
                href="/#form-survey"
                className="bg-[#C81E27] hover:bg-[#b01820] active:scale-95 text-white font-extrabold text-xs sm:text-sm md:text-base px-6 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-lg shadow-red-700/30 hover:shadow-red-700/50 transition-all cursor-pointer inline-flex items-center gap-2 group"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 fill-none stroke-current stroke-2 group-hover:scale-110 transition-transform"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <span>Amankan Properti Anda</span>
              </a>

              <CallCenterButton
                trackingData={{ id: article.id, slug: article.slug }}
                className="bg-zinc-200 hover:bg-zinc-300 active:scale-95 text-zinc-900 font-extrabold text-xs sm:text-sm md:text-base px-6 sm:px-7 py-3.5 sm:py-4 rounded-full transition-all cursor-pointer inline-flex items-center gap-2 border border-zinc-300 shadow-sm"
              />
            </div>

            <div className="pt-6 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#C81E27] text-white flex items-center justify-center font-black text-sm">
                  V
                </div>
                <span className="text-xs font-bold text-zinc-600">
                  PT Vecos Intitama Mulya • Layanan Pengendalian Hama Profesional
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/"
                  className="text-xs font-bold text-zinc-700 hover:text-[#C81E27] bg-zinc-100 hover:bg-zinc-200 px-4 py-2 rounded-full transition-colors"
                >
                  ← Kembali ke Beranda
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Artikel Wawasan Lainnya */}
        {relatedArticles.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg sm:text-xl font-black text-zinc-900 mb-4">
              Wawasan Lainnya
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedArticles.map((item) => (
                <Link
                  key={item.id}
                  href={`/wawasan/${item.slug}`}
                  className="bg-white rounded-2xl border border-zinc-200/90 p-4 hover:border-[#C81E27] hover:shadow-md transition-all group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#C81E27]">
                      {item.category}
                    </span>
                    <h3 className="text-sm font-bold text-zinc-900 group-hover:text-[#C81E27] mt-1 line-clamp-2 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1.5 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-zinc-700 group-hover:text-[#C81E27] mt-3 inline-flex items-center gap-1">
                    Baca Selengkapnya →
                  </span>
                </Link>
              ))}
            </div>
          </section>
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

export default function WawasanDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-[60vh] flex items-center justify-center px-3 sm:px-6 lg:px-10 py-12">
          <div className="animate-pulse space-y-4 w-full bg-white rounded-3xl p-8 border border-zinc-200">
            <div className="h-4 bg-zinc-200 rounded w-1/4" />
            <div className="h-9 bg-zinc-200 rounded-lg w-3/4" />
            <div className="h-4 bg-zinc-200 rounded w-1/2" />
            <div className="h-64 bg-zinc-200 rounded-2xl w-full mt-6" />
          </div>
        </div>
      }
    >
      <WawasanContent params={params} />
    </Suspense>
  );
}
