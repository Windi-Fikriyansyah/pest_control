import type { MetadataRoute } from "next";
import { articles } from "@/app/data/articles";
import { fetchWawasanArticles } from "@/app/lib/supabase";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://vecos.co.id";

  // Halaman Statis Utama
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/artikel`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tentang`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tentang-vecos`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/kontak`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/hubungi-kami`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  // Halaman Artikel Dinamis (Statis Lokal)
  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}/artikel/${article.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  // Halaman Artikel Wawasan Dinamis dari Supabase
  // Setiap ada artikel baru di tabel Supabase `articles`,
  // URL /wawasan/[slug] otomatis terdaftar di sitemap.xml.
  const wawasanArticles = await fetchWawasanArticles();
  const wawasanRoutes: MetadataRoute.Sitemap = wawasanArticles.map(
    (article) => ({
      url: `${baseUrl}/wawasan/${article.slug}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    })
  );

  return [...staticRoutes, ...articleRoutes, ...wawasanRoutes];
}
