import { FILMOGRAPHY, type WorkCategory } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

type FilterValue = "all" | WorkCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "全部片單" },
  { value: "international", label: "國際合製" },
  { value: "public", label: "公共媒體" },
  { value: "series", label: "長期系列" },
];

export default function FilmographySection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const items =
    activeFilter === "all"
      ? FILMOGRAPHY
      : FILMOGRAPHY.filter((item) => item.category === activeFilter);

  return (
    <div className="mt-20 sm:mt-24 pt-12 border-t border-foreground/15">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#8C7A63] mb-2">
            SELECTED FILMOGRAPHY
          </p>
          <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-[0.04em] text-foreground">
            完整作品與合作年表
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`px-3.5 py-1.5 text-xs tracking-[0.08em] border transition-colors ${
                  active
                    ? "bg-foreground text-background border-foreground"
                    : "bg-transparent text-foreground/72 border-foreground/18 hover:border-foreground/50 hover:text-foreground"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-foreground/12 border-y border-foreground/15">
        {items.map((item) => (
          <div
            key={item.id}
            className="group py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline hover:bg-[#EFECE4]/70 transition-colors px-2 -mx-2"
          >
            <div className="md:col-span-2 font-mono-meta text-xs tracking-[0.12em] text-muted-foreground">
              {item.year}
            </div>

            <div className="md:col-span-4">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="font-serif-editorial text-lg font-semibold text-foreground tracking-[0.02em]">
                  {item.title}
                </span>
                {item.watchUrl && (
                  <a
                    href={item.watchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono-meta text-[10px] tracking-[0.14em] uppercase text-[#8C7A63] hover:text-foreground transition-colors"
                    aria-label={`觀看 ${item.title}`}
                  >
                    WATCH
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
              <p className="font-mono-meta text-[11px] text-muted-foreground mt-0.5">
                {item.titleEn}
              </p>
            </div>

            <div className="md:col-span-3 text-sm text-foreground/80">
              {item.broadcaster}
            </div>

            <div className="md:col-span-3 md:text-right">
              <span className="text-sm font-medium text-foreground">
                {item.role}
              </span>
              {item.note && (
                <p className="text-[11px] text-[#8C7A63] mt-0.5">{item.note}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-5 text-xs text-muted-foreground tracking-[0.04em]">
        * 完整清單涵蓋公共媒體系列、兒少內容與跨國合製代表專案，均如實標註實際擔任職稱。
      </p>
    </div>
  );
}
