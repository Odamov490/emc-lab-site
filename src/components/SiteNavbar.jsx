import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * Subpages (Sinov dasturlari, Yangiliklar) uchun yagona zamonaviy navigatsiya paneli.
 */
export default function SiteNavbar({ lang, setLang, dark, setDark }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isUz = lang === "uz";
  const path = location.pathname;

  const links = [
    { to: "/", uz: "Bosh sahifa", ru: "Главная" },
    { to: "/sinov-dasturlari", uz: "Sinov dasturlari", ru: "Программы испытаний" },
    { to: "/news", uz: "Yangiliklar", ru: "Новости" },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [path]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-slate-900/85 backdrop-blur-xl shadow-sm">
      <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate("/");
          }}
          className="group flex items-center gap-2.5 shrink-0"
        >
          <div className="p-0.5 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 shadow-sm group-hover:shadow-md transition">
            <img
              src="/favicon.png"
              alt="EMC Lab"
              className="h-9 w-9 rounded-[14px] object-cover bg-white"
            />
          </div>
          <div className="leading-tight">
            <div className="font-bold text-base tracking-tight text-slate-900 dark:text-white">
              EMC Lab
            </div>
            <div className="hidden sm:block text-[10px] font-semibold uppercase tracking-wider text-sky-600/85 dark:text-cyan-400/80">
              ISO/IEC 17025
            </div>
          </div>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-1 rounded-full bg-slate-100/90 dark:bg-slate-800/85 border border-slate-200/70 dark:border-white/10 p-1">
          {links.map((item) => {
            const active = path === item.to;
            return (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.to);
                }}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                  active
                    ? "bg-white dark:bg-slate-900 text-sky-700 dark:text-cyan-300 shadow-sm ring-1 ring-black/5 dark:ring-white/10"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {isUz ? item.uz : item.ru}
              </a>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2 shrink-0">
          {typeof setDark === "function" && (
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              title={isUz ? "Mavzuni almashtirish" : "Сменить тему"}
              aria-label={isUz ? "Mavzuni almashtirish" : "Сменить тему"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-100/80 dark:bg-slate-800/80 text-slate-700 dark:text-amber-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition"
            >
              {dark ? "☀️" : "🌙"}
            </button>
          )}

          {typeof setLang === "function" && (
            <div className="inline-flex items-center rounded-full bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-white/10 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setLang("uz")}
                className={`px-2.5 py-1 rounded-full font-semibold transition-all ${
                  isUz
                    ? "bg-white dark:bg-slate-900 text-sky-700 dark:text-cyan-300 shadow-sm"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                UZ
              </button>
              <button
                type="button"
                onClick={() => setLang("ru")}
                className={`px-2.5 py-1 rounded-full font-semibold transition-all ${
                  !isUz
                    ? "bg-white dark:bg-slate-900 text-sky-700 dark:text-cyan-300 shadow-sm"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                РУ
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-sky-500/20 hover:shadow-lg transition"
          >
            <span>{isUz ? "Kirish" : "Вход"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Menu"
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200/80 dark:border-white/10 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl px-4 py-3 space-y-2">
          {links.map((item) => {
            const active = path === item.to;
            return (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.to);
                }}
                className={`block px-3.5 py-2.5 rounded-2xl text-sm font-medium ${
                  active
                    ? "bg-sky-50 dark:bg-sky-900/40 text-sky-700 dark:text-cyan-300"
                    : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {isUz ? item.uz : item.ru}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-sky-600 to-cyan-500 text-white text-sm font-semibold sm:hidden"
          >
            {isUz ? "Kirish" : "Вход"}
          </button>
        </div>
      )}
    </header>
  );
}
