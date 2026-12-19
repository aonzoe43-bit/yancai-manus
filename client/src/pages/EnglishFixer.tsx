import SiteHeader from "@/components/SiteHeader";
import {
  BROADCAST_PARTNERS,
  CONTACT_INFO,
  EN_PROCESS,
  EN_SERVICES,
  FILMOGRAPHY,
} from "@/data/portfolio";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "wouter";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const },
};

export default function EnglishFixer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      toast.success("Email copied: " + CONTACT_INFO.email);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F5F3EE] text-[#141413]">
      <SiteHeader mode="en" />

      <main>
        {/* HERO */}
        <section className="pt-5 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
          <div className="editorial-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7 order-1"
              >
                <div className="flex items-center gap-3 mb-4 sm:mb-6">
                  <span className="h-px w-8 bg-[#8C7A63]" aria-hidden="true" />
                  <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#8C7A63]">
                    LOCAL PRODUCER · FIXER · TAIWAN
                  </span>
                </div>

                <h1 className="font-serif-en text-[2.6rem] sm:text-[3.7rem] lg:text-[4.3rem] font-medium leading-[1.08] tracking-[-0.01em] text-foreground">
                  Filming in Taiwan?
                  <br />
                  I produce it with you.
                </h1>

                <p className="mt-6 text-base sm:text-[17px] leading-[1.8] text-muted-foreground max-w-xl">
                  I am <strong className="font-medium text-foreground">Wei Chia-Ling (Zoe Wei)</strong>, a documentary producer, director and local fixer with <strong className="font-medium text-foreground">25+ years</strong> of factual production experience in Taiwan. Through my producer-led studio, Yancai Creation, I take your project personally and assemble the right local team—research, scouting, contributors, crew and field production, through one accountable point of contact.
                </p>

                <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
                  <a
                    href="#en-contact"
                    className="inline-flex items-center gap-2.5 bg-foreground text-background px-6 py-3.5 text-sm tracking-[0.06em] hover:bg-foreground/86 transition-colors"
                  >
                    <span>Discuss Your Shoot</span>
                    <ArrowDownRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#en-services"
                    className="inline-flex items-center gap-2 border border-foreground/26 text-foreground px-6 py-3.5 text-sm tracking-[0.06em] hover:border-foreground transition-colors"
                  >
                    <span>Explore Services</span>
                  </a>
                </div>

                <div className="mt-12 pt-7 border-t border-foreground/14 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl">
                  <div>
                    <p className="font-serif-en text-2xl sm:text-3xl font-medium text-foreground leading-none">
                      25<span className="text-[#8C7A63]">+</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Years in factual &amp; TV production
                    </p>
                  </div>
                  <div>
                    <p className="font-serif-en text-xl sm:text-2xl font-medium text-foreground leading-none">
                      Public Media
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      PTS · TaiwanPlus · TITV
                    </p>
                  </div>
                  <div>
                    <p className="font-serif-en text-xl sm:text-2xl font-medium text-foreground leading-none">
                      Co-Productions
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      France TV · ARTE · NHK · ZDF
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 order-2"
              >
                <div className="relative max-w-[330px] sm:max-w-[360px] lg:ml-auto pb-8 pl-6 sm:pl-10">
                  <div
                    aria-hidden="true"
                    className="absolute top-5 right-0 w-[78%] h-[78%] rounded-2xl bg-[#E4DDD0]"
                  />
                  <div className="relative ml-auto w-[215px] sm:w-[245px] lg:w-[265px] aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(20,20,19,0.12)]">
                    <img
                      src="/images/zoe-portrait.png"
                      alt="Wei Chia-Ling (Zoe Wei) — Documentary Producer & Local Fixer in Taiwan"
                      className="w-full h-full object-cover object-top editorial-portrait-warm"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#3B2F23]/18 via-transparent to-transparent pointer-events-none"
                    />
                  </div>
                  <div className="absolute left-0 bottom-0 w-[148px] sm:w-[168px] rounded-xl overflow-hidden shadow-[0_16px_36px_rgba(20,20,19,0.18)] ring-4 ring-[#F5F3EE]">
                    <img
                      src="/images/zoe-field.png"
                      alt="Producer Wei Chia-Ling working with a camera on location in Taiwan"
                      className="w-full aspect-[4/3] object-cover object-center"
                    />
                    <div className="bg-[#141413]/85 text-[#F5F3EE] px-2.5 py-1.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D99B52] shrink-0" />
                      <span className="font-mono-meta text-[9px] tracking-[0.14em] uppercase truncate">
                        ON SET · TAIWAN
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="border-y border-foreground/14 bg-[#EFECE5]/65 py-8">
          <div className="editorial-container flex flex-wrap items-center justify-between gap-6">
            <span className="font-mono-meta text-[10px] tracking-[0.2em] uppercase text-[#8C7A63]">
              BROADCASTERS &amp; CO-PRODUCTION PARTNERS
            </span>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
              {BROADCAST_PARTNERS.map((p) => (
                <span
                  key={p.en}
                  className="font-serif-en text-lg font-medium text-foreground/78"
                >
                  {p.en}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* QUOTE BAND */}
        <section className="bg-[#121211] text-[#F2EFE9] py-20 sm:py-24">
          <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono-meta text-[11px] tracking-[0.24em] uppercase text-[#B5A187] mb-6">
                THE PRODUCER
              </p>
              <blockquote className="font-serif-en text-3xl sm:text-5xl font-medium leading-[1.18] text-[#F5F3EE]">
                &ldquo;You are not hiring a company.
                <br />
                You are hiring my judgment.&rdquo;
              </blockquote>
              <p className="mt-7 text-[15px] leading-[1.85] text-[#F2EFE9]/75 max-w-xl">
                I founded Yancai Creation Co., Ltd. in 2021 after more than two decades in television, documentary and public media. I lead every project myself and bring in long-term local collaborators sized to your story—with direct communication and one person accountable from research through wrap.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="max-w-[340px] lg:ml-auto rounded-2xl overflow-hidden">
                <img
                  src="/images/zoe-field.png"
                  alt="Producer Wei Chia-Ling working on location in Taiwan"
                  className="w-full aspect-[4/3] object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6 SERVICES */}
        <section id="en-services" className="py-20 sm:py-28">
          <div className="editorial-container">
            <motion.div {...fadeUp} className="max-w-2xl mb-14">
              <p className="font-mono-meta text-[11px] tracking-[0.22em] uppercase text-[#8C7A63] mb-3">
                01 / PRODUCTION SERVICES IN TAIWAN
              </p>
              <h2 className="font-serif-en text-3xl sm:text-5xl font-medium tracking-[-0.01em] text-foreground">
                Local knowledge, production-ready.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                From first research to the last day on location, I coordinate the practical details while keeping your editorial purpose firmly in view.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/14 border border-foreground/14">
              {EN_SERVICES.map((item) => (
                <div key={item.index} className="bg-[#FAF8F4] p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-serif-en text-2xl text-[#8C7A63]">
                        {item.index}
                      </span>
                      <span className="font-mono-meta text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-serif-en text-2xl font-medium text-foreground mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-[1.8] text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SELECTED CREDITS */}
        <section
          id="en-credits"
          className="py-20 sm:py-28 border-t border-foreground/14 bg-[#EFECE5]/55"
        >
          <div className="editorial-container">
            <motion.div
              {...fadeUp}
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
            >
              <div>
                <p className="font-mono-meta text-[11px] tracking-[0.22em] uppercase text-[#8C7A63] mb-3">
                  02 / SELECTED CREDITS
                </p>
                <h2 className="font-serif-en text-3xl sm:text-5xl font-medium text-foreground">
                  Work I have produced
                </h2>
              </div>
              <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
                International co-productions, public-media factual series and children&apos;s programmes—with my exact role stated plainly on each credit. Production team member on a work nominated at the 59th Golden Bell Awards.
              </p>
            </motion.div>

            <div className="divide-y divide-foreground/12 border-y border-foreground/15">
              {FILMOGRAPHY.map((credit) => (
                <div
                  key={credit.id}
                  className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                >
                  <div className="md:col-span-2 font-mono-meta text-xs tracking-[0.12em] text-muted-foreground">
                    {credit.year}
                  </div>
                  <div className="md:col-span-4">
                    <span className="font-serif-en text-xl font-medium text-foreground">
                      {credit.titleEn}
                    </span>
                    <span className="block text-xs text-muted-foreground mt-0.5">
                      {credit.title}
                    </span>
                  </div>
                  <div className="md:col-span-3 text-sm text-foreground/80">
                    {credit.broadcasterEn}
                  </div>
                  <div className="md:col-span-3 md:text-right text-sm font-medium text-foreground">
                    {credit.roleEn}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW I WORK */}
        <section id="en-process" className="py-20 sm:py-28 border-t border-foreground/14">
          <div className="editorial-container">
            <motion.div {...fadeUp} className="mb-14">
              <p className="font-mono-meta text-[11px] tracking-[0.22em] uppercase text-[#8C7A63] mb-3">
                03 / HOW I WORK
              </p>
              <h2 className="font-serif-en text-3xl sm:text-5xl font-medium text-foreground">
                Clear steps. Good fieldwork.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {EN_PROCESS.map((item) => (
                <div key={item.step} className="border-t border-foreground/20 pt-6">
                  <span className="font-mono-meta text-xs tracking-[0.16em] text-[#8C7A63]">
                    STEP {item.step}
                  </span>
                  <h3 className="font-serif-en text-2xl font-medium text-foreground mt-3 mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.8] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="en-contact"
          className="py-20 sm:py-28 border-t border-foreground/14 bg-[#141413] text-[#F5F3EE]"
        >
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="font-mono-meta text-[11px] tracking-[0.22em] uppercase text-[#B5A187] mb-4">
                PLANNING A PRODUCTION IN TAIWAN?
              </p>
              <h2 className="font-serif-en text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] text-[#F5F3EE]">
                Let&apos;s talk. I reply personally.
              </h2>
              <p className="mt-6 text-[15px] sm:text-base leading-[1.85] text-[#F5F3EE]/76 max-w-xl">
                Tell me what you are making, where you are in the process, and what kind of local support would help. A few lines about your story, timing and locations are enough to start.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2.5 bg-[#F5F3EE] text-[#141413] px-6 py-3.5 text-sm tracking-[0.04em] hover:bg-[#E5E0D5] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{CONTACT_INFO.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 border border-[#F5F3EE]/30 px-4 py-3.5 text-xs font-mono-meta tracking-[0.14em] uppercase text-[#F5F3EE] hover:border-[#F5F3EE] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#B5A187]" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>

                <a
                  href={CONTACT_INFO.lineUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#F5F3EE]/30 px-5 py-3.5 text-sm text-[#F5F3EE] hover:border-[#F5F3EE] transition-colors"
                >
                  <span>LINE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="mt-14 pt-8 border-t border-[#F5F3EE]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#F5F3EE]/60">
                <span className="font-mono-meta tracking-[0.14em] uppercase">
                  © {new Date().getFullYear()} YAN CAI CREATION CO., LTD. · WEI CHIA-LING
                </span>
                <Link
                  href="/"
                  className="text-[#B5A187] hover:text-[#F5F3EE] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>返回魏嘉伶繁體中文個人主站</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
