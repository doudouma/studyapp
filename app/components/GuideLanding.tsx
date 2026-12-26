import type { ReactNode } from "react";
import { ArrowRight, ChevronDown, Clock } from "lucide-react";
import { AppNav } from "~/components/HomeHeader";
import { AppFooter } from "~/components/AppFooter";
import { buttonVariants } from "~/components/ui/button";
import { cn } from "~/lib/utils";
import { GUIDE_PAGES, type GuidePage } from "~/features/guides/content";

function QuickAnswer({ guide }: { guide: GuidePage }) {
  return (
    <div className="rounded-2xl border border-[#111214]/15 bg-card p-6 shadow-sm dark:border-[#d8ff00]/20">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#111214] dark:text-[#d8ff00]">
        {guide.quickAnswer.title}
      </p>
      <p className="mt-2 text-base leading-relaxed text-foreground">{guide.quickAnswer.text}</p>
    </div>
  );
}

function CtaBlock({
  cta,
  align = "center",
}: {
  cta: GuidePage["cta"];
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-gradient-to-br from-[#111214]/5 to-transparent p-6 dark:from-[#d8ff00]/10 md:p-8",
        align === "center" && "text-center"
      )}
    >
      <h2 className="text-2xl font-bold tracking-tight text-foreground">{cta.title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
        {cta.desc}
      </p>
      <div
        className={cn(
          "mt-5 flex flex-col gap-3 sm:flex-row",
          align === "center" && "sm:justify-center"
        )}
      >
        <a href={cta.primaryHref} className={cn(buttonVariants({ size: "lg" }), "gap-2")}>
          {cta.primaryLabel}
          <ArrowRight className="size-4" />
        </a>
        {cta.secondaryLabel && cta.secondaryHref && (
          <a
            href={cta.secondaryHref}
            className={cn(buttonVariants({ size: "lg", variant: "outline" }))}
          >
            {cta.secondaryLabel}
          </a>
        )}
      </div>
      {cta.note && <p className="mt-3 text-xs text-muted-foreground">{cta.note}</p>}
    </div>
  );
}

function SectionBody({ section }: { section: GuidePage["sections"][number] }) {
  return (
    <>
      {section.paragraphs?.map((p, i) => (
        <p key={i} className="mt-4 text-base leading-relaxed text-muted-foreground">
          {p}
        </p>
      ))}

      {section.bullets && (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-foreground">
          {section.bullets.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}

      {section.steps && (
        <ol className="mt-4 space-y-3">
          {section.steps.map((step, i) => (
            <li key={i} className="flex gap-3 text-base leading-relaxed text-muted-foreground">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-border text-xs font-semibold text-foreground">
                {i + 1}
              </span>
              <span>
                <strong className="font-semibold text-foreground">{step.title}.</strong> {step.desc}
              </span>
            </li>
          ))}
        </ol>
      )}

      {section.table && (
        <div className="mt-5 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                {section.table.headers.map((h, i) => (
                  <th key={i} className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, i) => (
                <tr key={i} className="border-t border-border">
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={cn(
                        "px-4 py-3 align-top leading-relaxed",
                        j === 0 ? "font-medium text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.note && (
        <p className="mt-4 rounded-xl bg-muted/50 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          {section.note}
        </p>
      )}
    </>
  );
}

export function GuideLinksSection({
  title = "Sharing guides",
  only,
  children,
}: {
  title?: string;
  only?: string[];
  children?: ReactNode;
}) {
  const guides = only
    ? GUIDE_PAGES.filter((g) => only.includes(g.path))
    : GUIDE_PAGES;
  if (guides.length === 0) return null;
  return (
    <section className="mx-auto max-w-3xl px-6 pb-16">
      {children}
      <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{title}</h2>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {guides.map((g) => (
          <a
            key={g.path}
            href={g.path}
            className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-[#111214]/40 dark:hover:border-[#d8ff00]/40"
          >
            <span className="block text-sm font-semibold text-foreground group-hover:underline">
              {g.h1}
            </span>
            <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
              {g.quickAnswer.text.length > 120
                ? `${g.quickAnswer.text.slice(0, 117)}...`
                : g.quickAnswer.text}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function GuideLanding({ guide }: { guide: GuidePage }) {
  return (
    <div className="flex min-h-screen flex-col">
      <AppNav />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#111214]/10 via-[#111214]/[0.02] to-background pb-10 pt-16 dark:from-[#d8ff00]/10 dark:via-[#d8ff00]/[0.02] dark:to-background md:pt-24">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#111214]/20 bg-[#111214]/5 px-3 py-1 text-xs font-medium text-[#111214] dark:border-[#d8ff00]/20 dark:bg-[#d8ff00]/5 dark:text-[#d8ff00]">
              {guide.badge}
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
              {guide.h1}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {guide.subtitle}
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="size-3.5" /> Updated {guide.updated}
            </p>
          </div>
        </section>

        {/* Quick answer */}
        <section className="mx-auto max-w-3xl px-6 pb-10">
          <QuickAnswer guide={guide} />
        </section>

        {/* Steps */}
        {guide.steps && guide.steps.length > 0 && (
          <section className="mx-auto max-w-3xl px-6 pb-14">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              {guide.stepsTitle ?? "How it works"}
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {guide.steps.map((step, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-border/70 bg-card p-6"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#111214]/10 text-sm font-bold text-[#111214] dark:bg-[#d8ff00]/10 dark:text-[#d8ff00]">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Content sections */}
        <section className="mx-auto max-w-3xl space-y-12 px-6 pb-14">
          {guide.sections.map((section, i) => (
            <div key={i}>
              <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {section.title}
              </h2>
              <SectionBody section={section} />
            </div>
          ))}
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-6 pb-16">
          <h2 className="mb-8 text-center text-2xl font-bold tracking-tight md:text-3xl">
            Frequently asked questions
          </h2>
          <div className="rounded-2xl border border-border bg-card px-6">
            {guide.faqs.map((faq) => (
              <details key={faq.q} className="group border-b border-border last:border-b-0">
                <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-medium transition-colors hover:text-foreground/80 [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="pb-4 text-sm leading-relaxed text-muted-foreground">{faq.a}</div>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-3xl px-6 pb-16">
          <CtaBlock cta={guide.cta} />
        </section>

        {/* Related */}
        <section className="mx-auto max-w-3xl px-6 pb-20">
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Related guides
          </h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {guide.related.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-[#111214]/40 dark:hover:border-[#d8ff00]/40"
              >
                <span className="block text-sm font-semibold text-foreground group-hover:underline">
                  {link.label}
                </span>
                {link.desc && (
                  <span className="mt-1.5 block text-xs leading-relaxed text-muted-foreground">
                    {link.desc}
                  </span>
                )}
              </a>
            ))}
          </div>
        </section>
      </main>
      <AppFooter />
    </div>
  );
}
