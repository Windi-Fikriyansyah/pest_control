export interface WawasanArticle {
  id: string;
  slug: string;
  title: string;
  description: string;
  hasExplicitDescription: boolean;
  category: string;
  content: string;
  coverImage: string;
  images: string[];
  keywords: string[];
  views: number;
  isTop: boolean;
  isTrending: boolean;
  isPopuler: boolean;
  readTime: string;
  date: string;
  relativeTime: string;
  createdAt: string;
  status?: string;
}

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://donlwlgxkbwaqwvpizxe.supabase.co";
const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_db_kJJKBQAqnKeFgZkOe8Q_PzryHTvf";

function parseStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => String(item || "").trim())
      .filter(Boolean);
  }
  if (typeof value === "string" && value.trim()) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item || "").trim()).filter(Boolean);
      }
    } catch {
      return [value.trim()];
    }
  }
  return [];
}

function stripHtmlAndExtractExcerpt(content: string, title: string): string {
  const plain = content
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const withoutTitle = plain.startsWith(title)
    ? plain.slice(title.length).trim()
    : plain;

  if (!withoutTitle) {
    return "Artikel edukasi dan wawasan pengendalian hama VECOS";
  }

  return withoutTitle.length > 160
    ? `${withoutTitle.slice(0, 157)}...`
    : withoutTitle;
}

function formatRelativeTime(dateInput: string): string {
  if (!dateInput) return "Terbaru";
  const parsed = new Date(dateInput);
  if (Number.isNaN(parsed.getTime())) return "Terbaru";

  const diffMs = Date.now() - parsed.getTime();
  if (diffMs < 0) return "Baru saja";

  const diffMinutes = Math.floor(diffMs / 60000);
  if (diffMinutes < 1) return "Baru saja";
  if (diffMinutes < 60) return `${diffMinutes} menit yang lalu`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} jam yang lalu`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays} hari yang lalu`;

  return parsed.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function normalizeArticle(row: Record<string, unknown>): WawasanArticle | null {
  const title = String(row.title || row.judul || "").trim();
  const rawSlug = String(row.slug || "").trim();
  const slug =
    rawSlug ||
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

  if (!title || !slug) return null;

  const rawDate = String(
    row.published_at || row.created_at || row.date || row.tanggal || ""
  );
  let formattedDate = "";
  if (rawDate) {
    const parsed = new Date(rawDate);
    if (!Number.isNaN(parsed.getTime())) {
      formattedDate = parsed.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } else {
      formattedDate = rawDate;
    }
  }

  const content = String(row.content || row.body || row.isi || "");
  const explicitDesc = String(
    row.excerpt || row.description || row.summary || row.ringkasan || ""
  ).trim();

  const imagesFromArray = parseStringArray(row.images);
  const singleCover = String(
    row.cover_image || row.image || row.thumbnail || row.gambar || ""
  ).trim();
  const allImages =
    imagesFromArray.length > 0
      ? imagesFromArray
      : singleCover
      ? [singleCover]
      : [];

  const keywords = parseStringArray(row.keywords);
  const viewsNum = Number(row.views ?? 0);

  return {
    id: String(row.id || slug),
    slug,
    title,
    description:
      explicitDesc || stripHtmlAndExtractExcerpt(content, title),
    hasExplicitDescription: Boolean(explicitDesc),
    category: String(
      row.category || row.kategori || keywords[0] || "Wawasan"
    ),
    content,
    coverImage: allImages[0] || "",
    images: allImages,
    keywords,
    views: Number.isFinite(viewsNum) ? viewsNum : 0,
    isTop: row.is_top === true || String(row.is_top).toLowerCase() === "true",
    isTrending:
      row.is_trending === true ||
      String(row.is_trending).toLowerCase() === "true",
    isPopuler:
      (row.is_popular ?? row.is_populer) === true ||
      String(row.is_popular ?? row.is_populer).toLowerCase() === "true",
    readTime: String(row.read_time || row.readTime || "3 Menit Baca"),
    date: formattedDate || "Terbaru",
    relativeTime: formatRelativeTime(rawDate),
    createdAt: rawDate,
    status: row.status ? String(row.status) : undefined,
  };
}

function isPublishedRow(row: Record<string, unknown>): boolean {
  if (row.is_published === false) return false;
  return (
    typeof row.status === "string" &&
    row.status.trim().toLowerCase() === "published"
  );
}

export function matchesWawasanCategory(
  article: WawasanArticle,
  categorySlug: string
): boolean {
  const cat = categorySlug.toLowerCase();
  const explicitCat = article.category.trim().toLowerCase();

  if (cat === "residential") {
    return (
      explicitCat === "residential - edukasi & perlindungan hama rumah tinggal" ||
      explicitCat.startsWith("residential")
    );
  }

  if (cat === "komersial-industri") {
    return (
      explicitCat === "komersial & industri - edukasi hama gedung, restoran & pabrik" ||
      explicitCat.startsWith("komersial")
    );
  }

  return true;
}

export async function fetchWawasanArticles(): Promise<WawasanArticle[]> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return [];

  const headers: HeadersInit = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
  };

  try {
    let res = await fetch(
      `${SUPABASE_URL}/rest/v1/articles?select=*&order=created_at.desc`,
      {
        headers,
        cache: "no-store",
      }
    );

    if (!res.ok && res.status === 400) {
      res = await fetch(`${SUPABASE_URL}/rest/v1/articles?select=*`, {
        headers,
        cache: "no-store",
      });
    }

    if (!res.ok) {
      return [];
    }

    const rows = (await res.json()) as Record<string, unknown>[];
    if (!Array.isArray(rows)) return [];

    return rows
      .filter(isPublishedRow)
      .map(normalizeArticle)
      .filter((item): item is WawasanArticle => item !== null);
  } catch {
    return [];
  }
}

export async function fetchWawasanArticlesByCategory(
  categorySlug: string
): Promise<{
  articles: WawasanArticle[];
  popular: WawasanArticle[];
  topArticles: WawasanArticle[];
  trendingArticles: WawasanArticle[];
}> {
  const allFromDb = await fetchWawasanArticles();
  const dbFiltered = allFromDb.filter((article) =>
    matchesWawasanCategory(article, categorySlug)
  );

  // Artikel populer diambil langsung dari database Supabase berdasarkan column is_populer = TRUE
  const popular = dbFiltered
    .filter((article) => article.isPopuler)
    .sort((a, b) => {
      if (b.views !== a.views) return b.views - a.views;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  // Maksimal 5 artikel top berdasarkan column is_top = TRUE
  const topArticles = dbFiltered
    .filter((article) => article.isTop)
    .slice(0, 5);

  // Artikel Now Trending berdasarkan column is_trending = TRUE
  const trendingArticles = dbFiltered.filter((article) => article.isTrending);

  return {
    articles: dbFiltered,
    popular,
    topArticles,
    trendingArticles,
  };
}

export async function fetchWawasanArticleBySlug(
  slug: string
): Promise<WawasanArticle | null> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !slug) return null;

  const headers: HeadersInit = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
  };

  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/articles?select=*&slug=eq.${encodeURIComponent(slug)}&limit=1`,
      {
        headers,
        cache: "no-store",
      }
    );

    if (res.ok) {
      const rows = (await res.json()) as Record<string, unknown>[];
      if (Array.isArray(rows) && rows.length > 0 && isPublishedRow(rows[0])) {
        const normalized = normalizeArticle(rows[0]);
        if (normalized) return normalized;
      }
    }

    const all = await fetchWawasanArticles();
    return all.find((item) => item.slug === slug) || null;
  } catch {
    return null;
  }
}
