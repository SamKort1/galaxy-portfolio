import type { Metadata } from "next";
import Link from "next/link";
import { aiDetail } from "@/content/ai";
import { profile } from "@/content/profile";
import { AiDetail } from "@/components/sections/AiDetail";

export const metadata: Metadata = {
  title: `How I work with AI — ${profile.name}`,
  description: aiDetail.lede,
};

export default function AiPage() {
  return (
    <>
      <div className="scene" aria-hidden="true" />
      <header className="relative z-10">
        <nav aria-label="Primary" className="mx-auto flex max-w-[1560px] items-center justify-between px-5 py-5 md:px-10">
          <Link href="/" className="font-mono text-[11px] uppercase tracking-[0.32em] text-bone">
            {profile.name}
          </Link>
          <Link href="/#how" className="pill">
            <span aria-hidden="true">←</span> Back
          </Link>
        </nav>
      </header>

      <main className="relative z-10">
        <div className="shell pb-20 pt-16 md:pb-28 md:pt-24">
          <p className="eyebrow">How I work with AI</p>
          <h1 className="display mt-6 max-w-4xl">{aiDetail.heading}</h1>
          <p className="lede mt-7 max-w-2xl">{aiDetail.lede}</p>

          <dl className="mt-14 grid max-w-4xl grid-cols-2 gap-x-8 gap-y-9 border-t border-line pt-8 sm:grid-cols-4">
            {aiDetail.numbers.map((stat) => (
              <div key={stat.label}>
                <dd className="figure">{stat.value}</dd>
                <dt className="mt-3 text-[13px] leading-snug text-ash">{stat.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-7 text-[13px] text-smoke">{aiDetail.numbersSource}</p>
        </div>

        <AiDetail />
      </main>
    </>
  );
}
