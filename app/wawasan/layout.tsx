import ArtikelLayout from "@/app/artikel/layout";

export default function WawasanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ArtikelLayout showWawasanSections>{children}</ArtikelLayout>;
}
