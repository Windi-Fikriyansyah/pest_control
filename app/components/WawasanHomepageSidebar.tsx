"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CallCenterButton from "@/app/components/CallCenterButton";

const sidebarHeroSlides = [
  {
    id: 1,
    title: "Jangan Biarkan Hama Merusak Tempat yang Paling Anda Jaga",
    subtitle:
      "Baik untuk Bisnis Anda dari kerugian maupun kenyamanan Rumah Anda, ambil kembali kendali penuh dan lindungi aset berharga dari ancaman hama secara tuntas dan bergaransi.",
    imageMobile: "/images/banner/mobile/1.webp",
    callCenter: "0857-4368-1500",
    ctaText: "Amankan Properti Anda",
    slug: "rumah",
  },
  {
    id: 2,
    title: "Pengendalian Hama Terstruktur untuk properti lebih aman",
    subtitle:
      "Metode Terstruktur Berbasis Integrated Pest Management Solusi Aman untuk Lingkungan, Bisnis, dan Keluarga Anda",
    imageMobile: "/images/banner/mobile/2.webp",
    callCenter: "0857-4368-1500",
    ctaText: "Amankan Properti Anda",
    slug: "disinfeksi",
  },
  {
    id: 3,
    title: "Disinfeksi Perlindungan dari Virus Berbahaya",
    subtitle:
      "Layanan disinfeksi profesional untuk memastikan area aktivitas anda bebas dari virus berbahaya",
    imageMobile: "/images/banner/mobile/3.webp",
    callCenter: "0857-4368-1500",
    ctaText: "Amankan Properti Anda",
    slug: "layanan-vecos",
  },
  {
    id: 4,
    title: "Lindungi Investasi Properti Anda dari Kerusakan Hama",
    subtitle:
      "Proteksi Aset Berstandar Tinggi: Solusi Cerdas Jaga Properti Bebas Hama, Kokoh, dan Bebas Risiko Kerugian",
    imageMobile: "/images/banner/mobile/4.webp",
    callCenter: "0857-4368-1500",
    ctaText: "Amankan Properti Anda",
    slug: "kampus",
  },
  {
    id: 5,
    title:
      "Perlindungan Area Luar yang Nyaman Bebas Nyamuk Tanpa Kebisingan Operasional",
    subtitle:
      "Teknologi Proteksi Senyap yang Melumpuhkan Nyamuk Secara Presisi— Menghadirkan Kenyamanan Area Terbuka Tanpa Suara Mesin Bising dan Tanpa Bau Menyengat",
    imageMobile: "/images/banner/mobile/update5.webp",
    callCenter: "0857-4368-1500",
    ctaText: "Amankan Properti Anda",
    slug: "hotel",
  },
  {
    id: 6,
    title: "Lindungi Bangunan Anda dari Rayap Sejak Awal Fondasi",
    subtitle:
      "Cegah Kerusakan Jutaan Rupiah di Masa Depan, Benteng Perlindungan Presisi dan Aman Sebelum Bangunan Berdiri",
    imageMobile: "/images/banner/mobile/6.webp",
    callCenter: "0857-4368-1500",
    ctaText: "Amankan Properti Anda",
    slug: "restauran",
  },
  {
    id: 7,
    title:
      "Bebaskan Gedung & Restoran Anda dari Ancaman Tikus dengan Solusi Profesional",
    subtitle:
      "Jangan biarkan tikus merusak reputasi brand dan keamanan aset Anda. Terapkan sistem proteksi profesional sekarang juga",
    imageMobile: "/images/banner/mobile/7.webp",
    callCenter: "0857-4368-1500",
    ctaText: "Amankan Properti Anda",
    slug: "rumah-sakit",
  },
  {
    id: 8,
    title: "Jangan Biarkan Area Luar Gedung Jadi Sarang DBD",
    subtitle: "Basmi Sebelum Berdampak pada Bisnis Anda",
    imageMobile: "/images/banner/mobile/update8.webp",
    callCenter: "0857-4368-1500",
    ctaText: "Amankan Properti Anda",
    slug: "bandara",
  },
  {
    id: 9,
    title: "Prime Shield - 01 | The Ultimate Commercial Fly Trap",
    subtitle:
      "Jangan beri celah bagi lalat untuk merusak standar higienitas bisnis Anda. Amankan restoran, hotel, dan gedung komersial Anda sekarang dengan teknologi Jerman paling higienis dan terpercaya",
    imageMobile: "/images/banner/mobile/9.webp",
    callCenter: "0857-4368-1500",
    ctaText: "Amankan Properti Anda",
    slug: "warehouse",
  },
];

const sidebarOffers = [
  {
    id: 1,
    title: "Inspeksi Menyeluruh Bebas Rayap & Hama Rumah Tinggal",
    subtitle:
      "Perlindungan maksimal struktur bangunan dan perabot kayu dengan metode barrier dan baiting ramah lingkungan tanpa bau menyengat.",
    image: "/images/penawaran/2.webp",
    slug: "rumah",
  },
  {
    id: 2,
    title: "Perlindungan Pest Control Lingkungan Kerja Kantor Komersial",
    subtitle:
      "Menciptakan suasana kerja steril, sehat, dan produktif bebas dari gangguan hama tikus dan serangga tanpa mengganggu operasional staf.",
    image: "/images/offer_office.jpg",
    slug: "kantor",
  },
  {
    id: 5,
    title: "Perlindungan Pest Control Coffee Shop",
    subtitle:
      "Menjaga estetika, higienitas bar kopi, dan kenyamanan nongkrong pelanggan bebas dari kecoa, semut, dan lalat dengan treatment senyap.",
    image: "/images/penawaran/cafe.webp",
    slug: "cafe",
  },
  {
    id: 6,
    title: "Pengendalian Hama Fasilitas Manufaktur",
    subtitle:
      "Solusi terintegrasi audit HACCP, BRC, dan BPOM untuk memastikan lini produksi dan packaging bebas kontaminasi hama biologis.",
    image: "/images/penawaran/manufaktur.webp",
    slug: "pabrik-makanan",
  },
  {
    id: 7,
    title: "Perlindungan Fasilitas Medis & Rumah Sakit",
    subtitle:
      "Sterilisasi dan pengendalian hama ketat sesuai standar keselamatan fasilitas kesehatan untuk memutus rantai penularan kuman dan infeksi.",
    image: "/images/penawaran/10.webp",
    slug: "rumah-sakit",
  },
  {
    id: 12,
    title: "Disinfeksi & Sterilisasi Perlindungan Dari Virus Berbahaya",
    subtitle:
      "Layanan disinfeksi profesional untuk memastikan area aktivitas anda bebas dari kuman, bakteri patogen, dan virus berbahaya dengan metode ULV Cold Fogging.",
    image: "/images/penawaran/1.webp",
    slug: "disinfeksi",
  },
];

const sidebarPests = [
  {
    name: "Rayap Tanah",
    slug: "rayap",
    latin: "Coptotermes formosanus",
    image: "/images/binatang/rayap tanah.png",
    imageClass: "object-contain p-0 scale-110",
  },
  {
    name: "Lalat Hijau",
    slug: "lalat",
    latin: "Lucilia sericata",
    image: "/images/binatang/lalat hijau.png",
    imageClass: "object-contain p-0 w-full h-full scale-125",
  },
  {
    name: "Kecoa Amerikana",
    slug: "kecoa",
    latin: "Periplaneta americana",
    image: "/images/binatang/kecoa amerikana.png",
    imageClass: "object-contain p-0 w-full h-full scale-125 translate-x-5",
  },
  {
    name: "Tikus",
    slug: "tikus",
    latin: "Rattus norvegicus",
    image: "/images/binatang/tikus.png",
  },
  {
    name: "Kutu Kasur",
    slug: "kutu",
    latin: "Cimex lectularius",
    image: "/images/binatang/kutu kasur.png",
    imageClass: "object-contain p-4",
  },
  {
    name: "Semut Rang Rang",
    slug: "semut",
    latin: "Oecophylla smaragdina",
    image: "/images/binatang/semut rang rang.png",
    imageClass: "object-contain p-2.5",
  },
  {
    name: "Nyamuk Aeydes",
    slug: "nyamuk",
    latin: "Aedes aegypti",
    image: "/images/binatang/nyamuk aeydes.png",
  },
  {
    name: "Tawon Vespa",
    slug: "tawon",
    latin: "Vespa affinis",
    image: "/images/binatang/tawon vespa.png",
    imageClass: "object-contain p-2.5",
  },
  {
    name: "Kelelawar",
    slug: "kalelawar",
    latin: "Chiroptera",
    image: "/images/binatang/kelelawar.png",
  },
  {
    name: "Burung Greja",
    slug: "burung",
    latin: "Passer montanus",
    image: "/images/binatang/burung greja.png",
  },
  {
    name: "Ular Weling",
    slug: "ular",
    latin: "Bungarus candidus",
    image: "/images/binatang/ular weling.png",
    imageClass: "object-contain p-2.5",
  },
];

const clientLogosRow1 = [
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

const clientLogosRow2 = [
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

export default function WawasanHomepageSidebar() {
  const router = useRouter();
  const [heroIdx, setHeroIdx] = useState(0);
  const [offerIdx, setOfferIdx] = useState(0);
  const [offerProgress, setOfferProgress] = useState(0);
  const [pestPage, setPestPage] = useState(0);

  // State Form "Kebutuhan Anda"
  const [selectedPest, setSelectedPest] = useState("Rayap Tanah");
  const [selectedProperty, setSelectedProperty] = useState("Rumah");
  const [selectedLocation, setSelectedLocation] = useState("Jakarta");
  const [detectedAddress, setDetectedAddress] = useState<string | null>(null);
  const [locationDetecting, setLocationDetecting] = useState(false);

  // State Form "Panduan Gratis"
  const [guideEmail, setGuideEmail] = useState("");
  const [guideLoading, setGuideLoading] = useState(false);
  const [guideSubmitted, setGuideSubmitted] = useState(false);
  const [guideErrorMsg, setGuideErrorMsg] = useState("");

  const handleGuideSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guideEmail.trim()) return;

    setGuideLoading(true);
    setGuideErrorMsg("");

    try {
      const res = await fetch("/api/send-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: guideEmail.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setGuideErrorMsg(data.error || "Gagal mengirim panduan. Silakan coba lagi.");
      } else {
        setGuideSubmitted(true);
        setGuideEmail("");
      }
    } catch {
      setGuideErrorMsg("Terjadi kesalahan jaringan. Silakan coba lagi.");
    } finally {
      setGuideLoading(false);
    }
  };

  // Auto-rotate Hero setiap 6 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % sidebarHeroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Auto-rotate Penawaran Terbaik setiap 5 detik + progress arc
  useEffect(() => {
    setOfferProgress(0);
    const start = Date.now();
    const duration = 5000;

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setOfferProgress(pct);
      if (elapsed >= duration) {
        setOfferIdx((prev) => (prev + 1) % sidebarOffers.length);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [offerIdx]);

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) return;
    setLocationDetecting(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`
          );
          const data = await res.json();
          const addr =
            data.display_name ||
            `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;
          setDetectedAddress(addr);
          setSelectedLocation(addr);
        } catch {
          const fallback = `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;
          setDetectedAddress(fallback);
          setSelectedLocation(fallback);
        } finally {
          setLocationDetecting(false);
        }
      },
      () => {
        setLocationDetecting(false);
      }
    );
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Halo Tim VECOS, saya ingin konsultasi pengendalian hama:\n• Jenis Hama: ${selectedPest}\n• Jenis Properti: ${selectedProperty}\n• Lokasi: ${selectedLocation}\nMohon informasi jadwal survey lokasi. Terima kasih.`;
    window.open(
      `https://wa.me/6285743681500?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const circleCircumference = 2 * Math.PI * 19;

  return (
    <div className="space-y-10 mt-8">
      {/* ======================================================== */}
      {/* 1. HERO SECTION + FLOATING FILTER "KEBUTUHAN ANDA"       */}
      {/* ======================================================== */}
      <section className="relative w-full h-[640px] rounded-2xl overflow-hidden bg-zinc-900 shadow-md">
        {/* Background Slide Gambar & Teks (Menutup 100% Section) */}
        <div className="absolute inset-0">
          {sidebarHeroSlides.map((slide, index) => {
            const isActive = index === heroIdx;
            return (
              <div
                key={slide.id}
                onClick={() => router.push(`/artikel/${slide.slug}`)}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out cursor-pointer ${isActive
                    ? "opacity-100 z-10 pointer-events-auto"
                    : "opacity-0 z-0 pointer-events-none"
                  }`}
              >
                <img
                  src={slide.imageMobile}
                  alt={slide.title}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="absolute inset-0 w-full h-full object-cover object-center scale-105 block"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/30 pointer-events-none" />

                {/* Content Box */}
                <div className="relative z-10 h-full w-full px-5 pt-6 pb-[300px] flex flex-col justify-start">
                  <p className="text-3xl font-extrabold tracking-widest text-white uppercase drop-shadow-md">
                    VECOS
                  </p>
                  <div className="mt-6 space-y-2.5">
                    <h2 className="text-xl font-black text-white leading-tight tracking-tight drop-shadow-md">
                      {slide.title}
                    </h2>

                    {slide.subtitle && (
                      <p className="text-xs text-zinc-100 leading-relaxed drop-shadow-sm line-clamp-2">
                        {slide.subtitle}
                      </p>
                    )}

                    <div className="pt-1 flex flex-wrap items-center gap-2">
                      <Link
                        href={`/artikel/${slide.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-[#C81E27] hover:bg-[#b01820] text-white font-extrabold text-xs px-5 py-2.5 rounded-full shadow-lg shadow-red-700/40 transition-all cursor-pointer inline-flex items-center"
                      >
                        {slide.ctaText}
                      </Link>

                      <CallCenterButton
                        showIcon={false}
                        className="inline-flex items-center bg-white/95 hover:bg-white text-zinc-900 px-3.5 py-1.5 rounded-full text-[11px] font-bold shadow-sm transition-all cursor-pointer"
                      >
                        <span>Call Center : {slide.callCenter}</span>
                      </CallCenterButton>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* FLOATING FILTER BAR: "Kebutuhan Anda" (Persis Mobile Homepage) */}
        <div className="absolute bottom-2.5 inset-x-2.5 z-30">
          <div className="w-full rounded-xl border border-white/90 bg-black/40 backdrop-blur-md p-2.5 shadow-2xl">
            <div className="text-white text-sm font-bold tracking-wide pl-1">
              Kebutuhan Anda
            </div>

            <div className="h-[2px] bg-[#C81E27] w-full my-1.5 rounded-full" />

            <form
              onSubmit={handleQuickSubmit}
              className="w-full bg-white rounded-lg p-1 flex flex-col items-stretch shadow-lg"
            >
              {/* Kolom 1: Jenis Hama */}
              <div className="flex items-center gap-2 px-2.5 py-2 border-b border-zinc-300">
                <div className="text-zinc-900 shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m8 2 1.88 1.88" />
                    <path d="M14.12 3.88 16 2" />
                    <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" />
                    <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" />
                    <path d="M12 20v-9" />
                    <path d="M6.53 9C4.6 8.8 3 7.1 3 5" />
                    <path d="M6 13H2" />
                    <path d="M3 21c0-2.1 1.7-3.9 3.8-4" />
                    <path d="M20.97 5c0 2.1-1.6 3.8-3.5 4" />
                    <path d="M22 13h-4" />
                    <path d="M17.2 17c2.1.1 3.8 1.9 3.8 4" />
                  </svg>
                </div>
                <div className="flex-1">
                  <label htmlFor="sidebar-select-pest" className="sr-only">
                    Pilih Jenis Hama
                  </label>
                  <select
                    id="sidebar-select-pest"
                    aria-label="Pilih Jenis Hama"
                    value={selectedPest}
                    onChange={(e) => setSelectedPest(e.target.value)}
                    className="w-full bg-transparent text-xs font-bold text-zinc-900 focus:outline-hidden cursor-pointer py-0.5"
                  >
                    <option value="Rayap Tanah">Rayap</option>
                    <option value="Lalat Hijau">Lalat</option>
                    <option value="Kecoa Amerikana">Kecoa</option>
                    <option value="Tikus">Tikus</option>
                    <option value="Kutu Kasur">Kutu</option>
                    <option value="Semut Rang Rang">Semut</option>
                    <option value="Nyamuk Aeydes">Nyamuk</option>
                    <option value="Tawon Vespa">Lebah</option>
                    <option value="Kelelawar">Kelelawar</option>
                    <option value="Burung Greja">Burung</option>
                    <option value="Ular Weling">Ular</option>
                  </select>
                </div>
              </div>

              {/* Kolom 2: Jenis Properti */}
              <div className="flex items-center gap-2 px-2.5 py-2 border-b border-zinc-300">
                <div className="text-zinc-900 shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 2H9c-1.1 0-2 .9-2 2v2H5c-1.1 0-2 .9-2 2v14h18V4c0-1.1-.9-2-2-2zM5 20V8h2v12H5zm6 0H9V4h10v16h-8zm6-14h-2v2h2V6zm-4 0h-2v2h2V6zm4 4h-2v2h2v-2zm-4 0h-2v2h2v-2zm4 4h-2v2h2v-2zm-4 0h-2v2h2v-2zm4 4h-2v2h2v-2zm-4 0h-2v2h2v-2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <label htmlFor="sidebar-select-property" className="sr-only">
                    Pilih Jenis Properti
                  </label>
                  <select
                    id="sidebar-select-property"
                    aria-label="Pilih Jenis Properti"
                    value={selectedProperty}
                    onChange={(e) => setSelectedProperty(e.target.value)}
                    className="w-full bg-transparent text-xs font-bold text-zinc-900 focus:outline-hidden cursor-pointer py-0.5"
                  >
                    <option value="Rumah">Rumah</option>
                    <option value="Kantor">Kantor</option>
                    <option value="Hotel">Hotel</option>
                    <option value="Restoran">Restoran</option>
                    <option value="cafe">Café</option>
                    <option value="Pabrik Makanan">Pabrik Makanan</option>
                    <option value="Rumah Sakit">Rumah Sakit</option>
                    <option value="Sekolah / Kampus">Sekolah &amp; Kampus</option>
                    <option value="Bandara">Bandara</option>
                    <option value="Hipermarket">Hipermarket</option>
                    <option value="Warehouse">Warehouse</option>
                    <option value="Disinfeksi">Disinfeksi &amp; Sterilisasi</option>
                  </select>
                </div>
              </div>

              {/* Kolom 3: Lokasi */}
              <div
                className={`flex items-center gap-2 px-2.5 py-2 border-b border-zinc-300 transition-colors duration-200 ${detectedAddress ? "bg-blue-50/70" : ""
                  }`}
              >
                <div className="text-zinc-900 shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <label htmlFor="sidebar-select-location" className="sr-only">
                    Pilih Lokasi Layanan
                  </label>
                  <select
                    id="sidebar-select-location"
                    aria-label="Pilih Lokasi Layanan"
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full bg-transparent text-xs font-bold text-zinc-900 focus:outline-hidden cursor-pointer py-0.5 truncate"
                  >
                    {locationDetecting && (
                      <option value="Mendeteksi alamat lengkap...">
                        Mendeteksi alamat lengkap...
                      </option>
                    )}
                    {detectedAddress && (
                      <option value={detectedAddress}>{detectedAddress}</option>
                    )}
                    <option value="Jakarta">Lokasi Anda (Jakarta)</option>
                    <option value="Tangerang">Tangerang &amp; BSD</option>
                    <option value="Bekasi">Bekasi</option>
                    <option value="Depok">Depok</option>
                    <option value="Bogor">Bogor</option>
                  </select>
                </div>
              </div>

              {/* Tombol Merah */}
              <div className="p-1 shrink-0">
                <button
                  type="submit"
                  className="w-full bg-[#C81E27] hover:bg-[#b01820] text-white font-extrabold text-xs px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all text-center leading-tight cursor-pointer"
                >
                  Amankan Properti Anda
                </button>
              </div>
            </form>

            {/* Tombol Gunakan Lokasi Saat Ini */}
            <div className="pt-2 pl-1 flex items-center">
              <button
                type="button"
                onClick={handleUseCurrentLocation}
                className={`inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-lg border shadow-sm text-xs font-semibold transition-all cursor-pointer select-none ${detectedAddress
                    ? "bg-blue-50 border-blue-300 text-[#00629b]"
                    : "bg-white/95 hover:bg-white border-zinc-200/90 text-[#00629b] hover:text-[#004e7c]"
                  }`}
              >
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="7" />
                  <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                </svg>
                <span>
                  {locationDetecting
                    ? "Mendeteksi lokasi..."
                    : "Gunakan lokasi saya saat ini"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. PENAWARAN TERBAIK UNTUK PROPERTI ANDA (MOBILE STYLE)  */}
      {/* ======================================================== */}
      <section className="space-y-3 w-full">
        <h2 className="text-xl font-extrabold text-zinc-950 tracking-tight">
          Penawaran Terbaik untuk Properti Anda
        </h2>

        <div className="w-full relative rounded-2xl overflow-hidden shadow-xl border border-zinc-200/90 aspect-16/9 min-h-[270px] group">
          {sidebarOffers.map((slide, idx) => {
            const isActive = idx === offerIdx;
            return (
              <div
                key={slide.id}
                onClick={() => router.push(`/artikel/${slide.slug}`)}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out cursor-pointer ${isActive
                    ? "opacity-100 z-10 pointer-events-auto"
                    : "opacity-0 z-0 pointer-events-none"
                  }`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  loading="lazy"
                  className="w-full h-full object-cover scale-105 block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/65 to-black/30 flex items-end">
                  <div className="p-5 text-white space-y-2">
                    <h3 className="text-lg font-extrabold leading-tight text-white drop-shadow-md">
                      {slide.title}
                    </h3>
                    <p className="text-xs text-zinc-200 leading-relaxed line-clamp-2">
                      {slide.subtitle}
                    </p>
                    <div className="pt-1.5">
                      <Link
                        href={`/artikel/${slide.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 bg-[#C81E27] hover:bg-[#b01820] text-white font-extrabold text-xs px-5 py-2.5 rounded-full shadow-lg shadow-red-900/40 transition-all cursor-pointer"
                      >
                        <span>Klaim Penawaran</span>
                        <span className="text-sm">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls Bar di Bawah Card Gambar */}
        <div className="flex items-center justify-between pt-2 px-1">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setOfferIdx(
                  (prev) =>
                    (prev - 1 + sidebarOffers.length) % sidebarOffers.length
                )
              }
              aria-label="Geser Penawaran Sebelumnya"
              className="relative w-11 h-11 rounded-full bg-transparent flex items-center justify-center text-zinc-900 hover:text-[#C81E27] transition-colors cursor-pointer group select-none"
            >
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 44 44">
                <circle
                  cx="22"
                  cy="22"
                  r="19"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="2"
                  className="group-hover:stroke-red-200 transition-colors"
                />
              </svg>
              <svg
                className="w-5 h-5 relative z-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() =>
                setOfferIdx((prev) => (prev + 1) % sidebarOffers.length)
              }
              aria-label="Geser Penawaran Selanjutnya"
              className="relative w-11 h-11 rounded-full bg-transparent flex items-center justify-center text-zinc-900 hover:text-[#C81E27] transition-colors cursor-pointer group select-none"
            >
              <svg
                className="absolute inset-0 w-full h-full -rotate-90"
                viewBox="0 0 44 44"
              >
                <circle
                  cx="22"
                  cy="22"
                  r="19"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="2"
                />
                <circle
                  cx="22"
                  cy="22"
                  r="19"
                  fill="none"
                  stroke="#C81E27"
                  strokeWidth="2.2"
                  strokeDasharray={circleCircumference}
                  strokeDashoffset={
                    circleCircumference -
                    (offerProgress / 100) * circleCircumference
                  }
                  strokeLinecap="round"
                />
              </svg>
              <svg
                className="w-5 h-5 relative z-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {sidebarOffers.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setOfferIdx(idx)}
                aria-label={`Pilih penawaran ${idx + 1}`}
                className={`rounded-full transition-all cursor-pointer ${idx === offerIdx
                    ? "w-3 h-3 bg-[#C81E27]"
                    : "w-2 h-2 bg-red-200 hover:bg-[#C81E27]/50"
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. JENIS HAMA (TAMPILAN PERSIS MOBILE HOMEPAGE 3x2 GRID) */}
      {/* ======================================================== */}
      <section className="space-y-5 w-full">
        <div className="flex flex-col gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-zinc-950 tracking-tight">
              Jenis Hama
            </h2>
            <p className="text-xs text-zinc-500 font-medium">
              {pestPage === 0
                ? "Menampilkan 6 hama utama (Halaman 1 dari 2)"
                : "Menampilkan 5 hama lainnya (Halaman 2 dari 2)"}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start">
            <button
              type="button"
              onClick={() => setPestPage(0)}
              disabled={pestPage === 0}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${pestPage === 0
                  ? "bg-zinc-100 text-zinc-400 cursor-not-allowed border border-zinc-200"
                  : "bg-white text-zinc-800 hover:bg-[#C81E27] hover:text-white border border-zinc-300 shadow-sm cursor-pointer"
                }`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
              <span>Sebelumnya</span>
            </button>

            <div className="flex items-center gap-1.5 px-3 py-1 bg-zinc-100 rounded-full text-xs font-extrabold text-zinc-700 border border-zinc-200">
              <span className={pestPage === 0 ? "text-[#C81E27] font-black" : "text-zinc-500"}>
                1
              </span>
              <span className="text-zinc-400">/</span>
              <span className={pestPage === 1 ? "text-[#C81E27] font-black" : "text-zinc-500"}>
                2
              </span>
            </div>

            <button
              type="button"
              onClick={() => setPestPage(1)}
              disabled={pestPage === 1}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all ${pestPage === 1
                  ? "bg-zinc-100 text-zinc-400 cursor-not-allowed border border-zinc-200"
                  : "bg-[#C81E27] text-white hover:bg-[#b01820] shadow-md shadow-red-600/30 cursor-pointer"
                }`}
            >
              <span>Selanjutnya</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* 3 Kolom x 2 Baris Grid */}
        <div className="grid grid-cols-3 gap-y-7 gap-x-3 text-center w-full">
          {(pestPage === 0 ? sidebarPests.slice(0, 6) : sidebarPests.slice(6, 11)).map(
            (pest) => (
              <Link
                key={pest.name}
                href={`/artikel/${pest.slug}`}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div className="relative w-22 h-22 rounded-full overflow-hidden bg-[#cbd2dc] border-2 border-zinc-300 group-hover:border-[#C81E27] shadow-xs group-hover:shadow-md transition-all flex items-center justify-center">
                  <img
                    src={pest.image}
                    alt={pest.name}
                    loading="lazy"
                    className={`${pest.imageClass || "w-full h-full object-cover"} group-hover:scale-108 transition-transform duration-300`}
                  />
                </div>
                <h3 className="mt-2.5 text-xs font-bold text-zinc-900 group-hover:text-[#C81E27] transition-colors leading-tight">
                  {pest.name}
                </h3>
                <p className="text-[10px] text-zinc-400 italic mt-0.5 leading-tight">
                  {pest.latin}
                </p>
              </Link>
            )
          )}

          {pestPage === 1 && (
            <button
              type="button"
              onClick={() => setPestPage(0)}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="relative w-22 h-22 rounded-full bg-zinc-100 hover:bg-red-50 border-2 border-dashed border-zinc-300 group-hover:border-[#C81E27] shadow-xs transition-all flex flex-col items-center justify-center text-zinc-600 group-hover:text-[#C81E27]">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
                <span className="text-[10px] font-bold mt-1">Ke Awal</span>
              </div>
              <span className="mt-2.5 text-xs font-bold text-zinc-600 group-hover:text-[#C81E27] leading-tight">
                6 Hama Utama
              </span>
              <span className="text-[10px] text-zinc-400 italic mt-0.5 leading-tight">
                Kembali ke Hal. 1
              </span>
            </button>
          )}
        </div>

        <div className="pt-1 flex items-center justify-center">
          <button
            type="button"
            onClick={() => setPestPage(pestPage === 0 ? 1 : 0)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-zinc-50 border border-zinc-300 text-xs font-bold text-zinc-800 hover:text-[#C81E27] shadow-xs transition-all cursor-pointer"
          >
            {pestPage === 0 ? (
              <>
                <span>Lihat 5 Jenis Hama Lainnya</span>
                <span className="w-5 h-5 rounded-full bg-[#C81E27] text-white flex items-center justify-center text-xs">
                  →
                </span>
              </>
            ) : (
              <>
                <span className="w-5 h-5 rounded-full bg-[#C81E27] text-white flex items-center justify-center text-xs">
                  ←
                </span>
                <span>Kembali ke 6 Hama Utama</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. OUR CLIENT (TAMPILAN PERSIS MOBILE HOMEPAGE MARQUEE)   */}
      {/* ======================================================== */}
      <section className="space-y-6 w-full overflow-hidden py-2">
        <div className="space-y-2 text-center">
          <p className="text-xs font-bold tracking-widest text-[#C81E27] uppercase">
            Dipercaya Berbagai Sektor
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950">
            Our Client
          </h2>
          <p className="text-xs text-zinc-600 leading-relaxed max-w-sm mx-auto">
            Dipercaya oleh institusi, fasilitas publik, perhotelan, dan korporasi terkemuka.
          </p>
        </div>

        <div className="relative space-y-3.5 overflow-hidden py-1">
          {/* Gradient Fade Mask kiri & kanan */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

          {/* Baris 1: Bergerak ke Kanan */}
          <div className="flex w-max animate-marquee-right gap-3.5">
            {[...clientLogosRow1, ...clientLogosRow1].map((client, idx) => (
              <div
                key={`row1-${idx}`}
                className="group shrink-0 h-16 w-40 px-3 py-2 bg-white rounded-xl border border-zinc-200/80 shadow-2xs flex items-center justify-center overflow-hidden"
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={client.image}
                    alt={client.name}
                    loading="lazy"
                    className={`max-h-full max-w-full object-contain transition-transform duration-300 ${client.noZoom
                        ? "scale-100 group-hover:scale-105"
                        : client.extraZoom
                          ? "scale-[1.40] group-hover:scale-[1.55]"
                          : "scale-110 group-hover:scale-115"
                      }`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Baris 2: Bergerak ke Kiri */}
          <div className="flex w-max animate-marquee-left gap-3.5">
            {[...clientLogosRow2, ...clientLogosRow2].map((client, idx) => (
              <div
                key={`row2-${idx}`}
                className="group shrink-0 h-16 w-40 px-3 py-2 bg-white rounded-xl border border-zinc-200/80 shadow-2xs flex items-center justify-center overflow-hidden"
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={client.image}
                    alt={client.name}
                    loading="lazy"
                    className={`max-h-full max-w-full object-contain transition-transform duration-300 ${client.noZoom
                        ? "scale-100 group-hover:scale-105"
                        : client.extraZoom
                          ? "scale-[1.40] group-hover:scale-[1.55]"
                          : "scale-110 group-hover:scale-115"
                      }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. PANDUAN GRATIS (TAMPILAN PERSIS MOBILE HOMEPAGE)      */}
      {/* ======================================================== */}
      <section className="bg-[#cecfd3] rounded-2xl overflow-hidden px-5 py-7 space-y-5 w-full">
        <div className="space-y-3">
          <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 leading-[1.15]">
            Jangan Biarkan Hama Merusak Rumah &amp; Kesehatan Keluarga Anda.
          </h2>
          <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed">
            Dapatkan panduan gratis cara mendeteksi rayap &amp; hama tersembunyi sebelum terlambat—plus akses prioritas promo inspeksi gratis dari tim ahli kami.
          </p>
        </div>

        {guideSubmitted ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs text-emerald-800 font-semibold">
            Terima kasih! Panduan gratis telah dikirim ke email Anda. Silakan cek kotak masuk atau folder spam.
          </div>
        ) : (
          <form onSubmit={handleGuideSubmit} className="space-y-2.5">
            <input
              type="email"
              required
              value={guideEmail}
              onChange={(e) => setGuideEmail(e.target.value)}
              placeholder="Masukkan email aktif Anda..."
              className="w-full h-11 px-4 rounded-xl bg-white border border-zinc-300 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#C81E27]"
            />
            <button
              type="submit"
              disabled={guideLoading}
              className="w-full h-11 rounded-xl bg-[#C81E27] hover:bg-[#b01820] disabled:opacity-60 text-white text-xs font-extrabold tracking-wider uppercase shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>{guideLoading ? "MENGIRIM..." : "KIRIM PANDUAN GRATIS"}</span>
            </button>
            {guideErrorMsg && (
              <p className="text-xs text-red-700 font-medium">{guideErrorMsg}</p>
            )}
          </form>
        )}

        <div className="pt-1 flex justify-center">
          <img
            src="/images/panduan.webp"
            alt="Panduan Gratis Pengendalian Hama VECOS"
            loading="lazy"
            className="w-full max-w-[320px] h-auto object-contain"
          />
        </div>
      </section>
    </div>
  );
}
