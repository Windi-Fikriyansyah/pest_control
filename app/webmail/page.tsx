import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Webmail Portal | VECOS Pest Control",
  description: "Portal akses login email resmi tim PT Vecos Intitama Mulya.",
  robots: {
    index: false,
    follow: false,
  },
};

interface WebmailAccount {
  label: string;
  email: string;
  loginUrl: string;
}

// Silakan ganti nilai `loginUrl` di bawah ini sesuai link login masing-masing email
const webmailAccounts: WebmailAccount[] = [
  {
    label: "Careers",
    email: "careers@vecos.co.id",
    loginUrl: "https://shiro.velocity.ai.id:2222/evo/email/accounts#",
  },
  {
    label: "Customer Care",
    email: "customercare@vecos.co.id",
    loginUrl: "https://shiro.velocity.ai.id:2222/evo/email/accounts#",
  },
  {
    label: "Dedy",
    email: "dedy@vecos.co.id",
    loginUrl: "https://shiro.velocity.ai.id:2222/evo/email/accounts#",
  },
  {
    label: "Finance",
    email: "finance@vecos.co.id",
    loginUrl: "https://shiro.velocity.ai.id:2222/evo/email/accounts#",
  },
  {
    label: "Haikal",
    email: "haikal@vecos.co.id",
    loginUrl: "https://shiro.velocity.ai.id:2222/evo/email/accounts#",
  },
  {
    label: "HRD",
    email: "hrd@vecos.co.id",
    loginUrl: "https://shiro.velocity.ai.id:2222/evo/email/accounts#",
  },
  {
    label: "Info",
    email: "info@vecos.co.id",
    loginUrl: "https://shiro.velocity.ai.id:2222/evo/email/accounts#",
  },
  {
    label: "Nurul",
    email: "nurul@vecos.co.id",
    loginUrl: "https://shiro.velocity.ai.id:2222/evo/email/accounts#",
  },
  {
    label: "Operations",
    email: "operations@vecos.co.id",
    loginUrl: "https://shiro.velocity.ai.id:2222/evo/email/accounts#",
  },
  {
    label: "Procurement",
    email: "procurement@vecos.co.id",
    loginUrl: "https://shiro.velocity.ai.id:2222/evo/email/accounts#",
  },
];

export default function WebmailPage() {
  return (
    <div className="min-h-screen w-full bg-[#eef1f5] text-zinc-900 font-sans py-10 sm:py-14 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white rounded-2xl border border-zinc-200/90 shadow-xs p-5 sm:p-7">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-[#C81E27] text-[11px] font-extrabold uppercase tracking-wider">
              VECOS Webmail Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
              Daftar Akun Email VECOS
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600">
              Pilih akun email di bawah ini lalu klik tombol{" "}
              <span className="font-bold text-zinc-900">Login</span> untuk masuk ke halaman webmail.
            </p>
          </div>

          <Link
            href="/"
            className="self-start sm:self-center inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs sm:text-sm font-bold transition-colors shrink-0"
          >
            ← Kembali ke Beranda
          </Link>
        </div>

        {/* Grid Card Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {webmailAccounts.map((account) => {
            const initial = account.label.charAt(0).toUpperCase();
            return (
              <div
                key={account.email}
                className="bg-white rounded-2xl border border-zinc-200/90 shadow-xs hover:shadow-md hover:border-red-200 transition-all p-5 flex flex-col justify-between gap-5"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-red-50 border border-red-200/80 text-[#C81E27] flex items-center justify-center font-black text-base shrink-0">
                    {initial}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-zinc-400">
                      {account.label}
                    </p>
                    <h2 className="text-sm sm:text-base font-extrabold text-zinc-950 break-all mt-0.5">
                      {account.email}
                    </h2>
                  </div>
                </div>

                <a
                  href={account.loginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#C81E27] hover:bg-[#b01820] active:scale-[0.99] text-white text-xs sm:text-sm font-extrabold tracking-wide transition-all shadow-sm"
                >
                  <span>Login</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
