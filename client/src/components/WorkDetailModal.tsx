import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { FeaturedWork } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";

interface WorkDetailModalProps {
  work: FeaturedWork | null;
  onClose: () => void;
}

export default function WorkDetailModal({ work, onClose }: WorkDetailModalProps) {
  return (
    <Dialog open={Boolean(work)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl bg-[#FAF8F4] border-foreground/15 p-0 overflow-hidden gap-0 rounded-[2px]">
        {work && (
          <div>
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#121211]">
              <img
                src={work.image}
                alt={work.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <DialogHeader className="space-y-2 text-left">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-meta text-[11px] tracking-[0.14em] uppercase text-[#8C7A63]">
                  <span>{work.year}</span>
                  <span>·</span>
                  <span>{work.categoryLabel}</span>
                </div>
                <DialogTitle className="font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-[0.02em] text-foreground">
                  {work.title}
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm text-muted-foreground font-mono-meta tracking-[0.04em]">
                  {work.titleEn}
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-foreground/12 text-sm">
                <div>
                  <span className="block font-mono-meta text-[10px] tracking-[0.18em] uppercase text-muted-foreground mb-1">
                    CLIENT / BROADCASTER
                  </span>
                  <span className="text-foreground font-medium">{work.client}</span>
                </div>
                <div>
                  <span className="block font-mono-meta text-[10px] tracking-[0.18em] uppercase text-muted-foreground mb-1">
                    MY ROLE
                  </span>
                  <span className="text-foreground font-medium">{work.role}</span>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm sm:text-[15px] leading-relaxed text-foreground/88">
                  {work.summary}
                </p>
                <div className="bg-[#F2EFE8] border-l-2 border-[#8C7A63] px-4 py-3.5">
                  <span className="block font-mono-meta text-[10px] tracking-[0.18em] uppercase text-[#8C7A63] mb-1.5">
                    PRODUCER&apos;S NOTE｜製作人筆記
                  </span>
                  <p className="text-sm leading-relaxed text-foreground/85">
                    {work.producerNote}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                {work.watchUrl ? (
                  <a
                    href={work.watchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-foreground text-background px-5 py-2.5 text-xs sm:text-sm tracking-[0.08em] hover:bg-foreground/88 transition-colors"
                  >
                    <span>{work.watchLabel ?? "前往觀看作品"}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 bg-foreground text-background px-5 py-2.5 text-xs sm:text-sm tracking-[0.08em] hover:bg-foreground/88 transition-colors"
                  >
                    <span>洽詢同類型製作合作</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs tracking-[0.14em] uppercase font-mono-meta text-muted-foreground hover:text-foreground transition-colors"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
