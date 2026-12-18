import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";

interface SiteHeaderProps {
  mode: "zh" | "en";
}

function ViewfinderMark() {
  return (
    <svg
      width="22"
      height="18"
      viewBox="0 0 22 18"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-foreground"
    >
      <path d="M1 5.5V1H5.5" stroke="currentColor" strokeWidth="1.25" />
      <path d="M16.5 1H21V5.5" stroke="currentColor" strokeWidth="1.25" />
      <path d="M21 12.5V17H16.5" stroke="currentColor" strokeWidth="1.25" />
      <path d="M5.5 17H1V12.5" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="11" cy="9" r="1.6" fill="#8C7A63" />
    </svg>
  );
}

export default function SiteHeader({ mode }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const navItems =
    mode === "zh"
      ? [
          { href: "#works", label: "精選作品" },
          { href: "#services", label: "合作方式" },
          { href: "#about", label: "關於我" },
          { href: "#contact", label: "聯絡我" },
        ]
      : [
          { href: "#en-services", label: "Services" },
          { href: "#en-credits", label: "Credits" },
          { href: "#en-process", label: "How I Work" },
          { href: "#en-contact", label: "Contact" },
        ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F5F3EE]/92 backdrop-blur-md border-b border-foreground/12"
          : "bg-[#F5F3EE]/80 backdrop-blur-xs border-b border-transparent"
      }`}
    >
      <div className="editorial-container h-16 sm:h-20 flex items-center justify-between gap-4">
        <Link
          href={mode === "zh" ? "/" : "/en"}
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="魏嘉伶 Zoe Wei 首頁"
        >
          <ViewfinderMark />
          <div className="flex flex-col leading-none">
            <span className="font-serif-editorial text-lg sm:text-[1.15rem] font-semibold tracking-[0.06em] text-foreground">
              {mode === "zh" ? "魏嘉伶" : "Wei Chia-Ling"}
            </span>
            <span className="font-mono-meta text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-1">
              {mode === "zh" ? "ZOE WEI · PRODUCER" : "ZOE WEI · TAIWAN FIXER"}
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] tracking-[0.08em] text-foreground/78 hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}

          <span className="h-4 w-px bg-foreground/18" aria-hidden="true" />

          {mode === "zh" ? (
            <Link
              href="/en"
              className="font-mono-meta text-[11px] tracking-[0.14em] uppercase px-3 py-1.5 border border-foreground/22 text-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              EN · Taiwan Fixer
            </Link>
          ) : (
            <Link
              href="/"
              className="text-[12px] tracking-[0.12em] px-3 py-1.5 border border-foreground/22 text-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              繁體中文主站
            </Link>
          )}
        </nav>

        <div className="flex md:hidden items-center gap-2.5">
          {mode === "zh" ? (
            <Link
              href="/en"
              className="font-mono-meta text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-foreground/25 text-foreground"
            >
              EN
            </Link>
          ) : (
            <Link
              href="/"
              className="text-[11px] tracking-[0.08em] px-2.5 py-1 border border-foreground/25 text-foreground"
            >
              中文
            </Link>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 text-foreground hover:text-[#8C7A63] transition-colors"
            aria-label={mobileOpen ? "關閉選單" : "開啟選單"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-foreground/12 bg-[#F5F3EE] px-6 py-6">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif-editorial text-xl tracking-[0.06em] text-foreground py-1 border-b border-foreground/8"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              {mode === "zh" ? (
                <Link
                  href="/en"
                  onClick={() => setMobileOpen(false)}
                  className="inline-block font-mono-meta text-xs tracking-[0.16em] uppercase text-[#8C7A63]"
                >
                  EN · International Production Support in Taiwan →
                </Link>
              ) : (
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="inline-block text-sm tracking-[0.08em] text-[#8C7A63]"
                >
                  返回魏嘉伶中文個人主站 →
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
