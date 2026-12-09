"use client";

import React, { useState } from "react";

export default function FreeGuideSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [imgError, setImgError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || loading) return;

    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/send-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Gagal mengirim panduan. Silakan coba lagi.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Terjadi kesalahan koneksi. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full mt-10 sm:mt-16 bg-[#cecfd3] rounded-t-2xl sm:rounded-t-3xl rounded-b-none overflow-hidden px-4 sm:px-8 lg:px-14 xl:px-20 py-10 sm:py-14">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">
        {/* Kolom Kiri: Headline, Deskripsi & Form Email */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-5">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-black text-zinc-950 leading-[1.14] tracking-tight">
            Jangan Biarkan Hama Merusak Rumah &amp; Kesehatan Keluarga Anda.
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-zinc-700 leading-relaxed max-w-2xl">
            Dapatkan panduan gratis cara mendeteksi rayap &amp; hama tersembunyi
            sebelum terlambat&mdash;plus akses prioritas promo inspeksi gratis dari
            tim ahli kami.
          </p>

          {submitted ? (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs sm:text-sm font-semibold flex items-center justify-between gap-3 max-w-2xl">
              <span>
                ✓ Terima kasih! Panduan gratis telah dikirim ke{" "}
                <strong>{email}</strong>.
              </span>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setEmail("");
                }}
                className="text-xs font-bold text-emerald-700 underline shrink-0 cursor-pointer"
              >
                Kirim Ulang
              </button>
            </div>
          ) : (
            <div className="space-y-2 max-w-2xl">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1"
              >
                <label htmlFor="free-guide-email" className="sr-only">
                  Masukkan email aktif Anda
                </label>
                <input
                  id="free-guide-email"
                  type="email"
                  required
                  disabled={loading}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Masukkan email aktif Anda..."
                  className="flex-1 bg-white border border-zinc-200/90 rounded-xl px-4 py-3 text-xs sm:text-sm text-zinc-900 placeholder:text-zinc-400 shadow-xs focus:outline-none focus:border-[#C81E27] focus:ring-1 focus:ring-[#C81E27] disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#C81E27] hover:bg-[#b01820] active:scale-[0.99] text-white font-extrabold text-xs sm:text-[13px] px-5 py-3.5 sm:py-3 rounded-xl shadow-md shadow-red-700/25 hover:shadow-red-700/40 transition-all inline-flex items-center justify-center gap-2 shrink-0 uppercase tracking-wider cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <svg
                    className="w-4 h-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                  <span>
                    {loading ? "MENGIRIM..." : "KIRIM PANDUAN GRATIS"}
                  </span>
                </button>
              </form>

              {errorMsg && (
                <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {errorMsg}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Kolom Kanan: Gambar Ilustrasi (Ganti src sesuai nama file gambar Anda di folder public/images/) */}
        <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
          {!imgError ? (
            <img
              src="/images/panduan.webp"
              alt="Proteksi Rumah Bebas Hama VECOS"
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              className="w-full max-w-[520px] h-auto object-contain mx-auto block"
            />
          ) : (
            <div className="w-full max-w-[480px] aspect-[4/3] rounded-2xl border-2 border-dashed border-zinc-300 bg-white/60 flex flex-col items-center justify-center p-6 text-center text-zinc-500">
              <svg
                className="w-10 h-10 text-zinc-400 mb-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <p className="text-xs font-bold text-zinc-700">
                Area Gambar Ilustrasi
              </p>
              <p className="text-[11px] text-zinc-500 mt-1">
                Simpan gambar Anda di{" "}
                <code className="bg-zinc-200/70 px-1.5 py-0.5 rounded text-zinc-800">
                  public/images/panduan-rumah.png
                </code>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
