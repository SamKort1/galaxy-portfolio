import Image from "next/image";
import { caseStudies, moreWork, workIntro, type CaseStudy } from "@/content/work";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { Gallery } from "@/components/ui/Gallery";
import { Reveal } from "@/components/ui/Reveal";

function Phones({ study }: { study: CaseStudy }) {
  return (
    <div className="flex items-start justify-center gap-3 md:gap-5">
      {study.media.map((item, i) =>
        item.kind === "image" ? (
          <div key={item.src} className={`phone ${i === 1 ? "mt-10 md:mt-16" : ""} ${i === 2 ? "hidden sm:block" : ""}`}>
            <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(min-width: 1024px) 18vw, 40vw" />
          </div>
        ) : null,
      )}
    </div>
  );
}

function Head({ study }: { study: CaseStudy }) {
  return (
    <Reveal>
      <p className="eyebrow">
        <span className="text-ember">{study.index}</span>
        <span className="mx-3 inline-block h-px w-6 bg-line align-middle" />
        {study.year}
      </p>
      <h3 className="mt-5 text-[clamp(2rem,3.6vw,3.5rem)] font-medium leading-none tracking-[-0.035em]">{study.title}</h3>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ash">{study.kind}</p>
      <p className="mt-7 text-lg leading-snug text-bone">{study.pitch}</p>
    </Reveal>
  );
}

function Body({ study }: { study: CaseStudy }) {
  return (
    <>
      <Reveal delay={0.06}>
        <div className="space-y-4">
          {study.body.map((paragraph, i) => (
            <p key={i} className="prose-dim">
              {paragraph}
            </p>
          ))}
        </div>
      </Reveal>

      {study.facts?.length ? (
        <Reveal delay={0.1}>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-7 sm:grid-cols-3">
            {study.facts.map((fact) => (
              <div key={fact.label}>
                <dd className="figure">{fact.value}</dd>
                <dt className="mt-2 text-[13px] leading-snug text-ash">{fact.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      ) : null}

      <Reveal delay={0.14} className="mt-8">
        <ul className="flex flex-wrap gap-2">
          {study.stack.map((item) => (
            <li key={item} className="tag">
              {item}
            </li>
          ))}
        </ul>
        {study.links ? (
          <div className="mt-7 flex flex-wrap gap-3">
            {study.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="pill">
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        ) : null}
        {study.note ? <p className="mt-6 text-[13px] leading-snug text-smoke">{study.note}</p> : null}
      </Reveal>
    </>
  );
}

function Study({ study, flip }: { study: CaseStudy; flip: boolean }) {
  // No media: a plain two-column text panel. Nothing is illustrated that I can't show.
  if (study.media.length === 0) {
    return (
      <article className="panel grid gap-8 p-5 md:grid-cols-12 md:gap-12 md:p-10 lg:p-14">
        <div className="md:col-span-5">
          <Head study={study} />
        </div>
        <div className="md:col-span-7 md:pt-2">
          <Body study={study} />
        </div>
      </article>
    );
  }

  const phones = study.media.every((m) => m.kind === "image" && m.fit === "contain");

  return (
    <article className="panel grid gap-10 p-5 md:grid-cols-12 md:gap-12 md:p-10 lg:p-14">
      <div className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
        <Reveal>{phones ? <Phones study={study} /> : <Gallery media={study.media} />}</Reveal>
      </div>
      <div className={`flex flex-col md:col-span-5 ${flip ? "md:order-1" : ""}`}>
        <Head study={study} />
        <div className="mt-5">
          <Body study={study} />
        </div>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" data-chapter="work" className="relative py-28 md:py-44">
      <div className="shell">
        <ChapterHeading index="02" label="Work" lede={workIntro.lede}>
          {workIntro.heading}
        </ChapterHeading>

        <div className="mt-16 space-y-6 md:mt-24 md:space-y-10">
          {caseStudies.map((study, i) => (
            <Study key={study.id} study={study} flip={i % 2 === 1} />
          ))}
        </div>

        <Reveal className="mt-24 md:mt-32">
          <h3 className="eyebrow">Smaller things</h3>
        </Reveal>
        <ul className="panel mt-6 px-5 md:px-10 [&>li:last-child]:border-b-0">
          {moreWork.map((entry, i) => {
            const row = (
              <div className="index-row grid gap-x-8 gap-y-2 py-7 md:grid-cols-12 md:py-8">
                <p className="text-2xl font-medium tracking-[-0.025em] md:col-span-3">
                  {entry.title}
                  {entry.href ? (
                    <span aria-hidden="true" className="ml-2 text-base text-ember">
                      ↗
                    </span>
                  ) : null}
                </p>
                <p className="prose-dim md:col-span-6">{entry.what}</p>
                <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-ash md:col-span-2">
                  {entry.stack}
                </p>
                <p className="font-mono text-[11px] tracking-[0.14em] text-smoke md:col-span-1 md:text-right">
                  {entry.year}
                </p>
                {entry.media ? (
                  <div className="frame relative mt-4 aspect-video w-full max-w-md overflow-hidden bg-coal md:col-span-6 md:col-start-4">
                    {entry.media.kind === "video" ? (
                      <video
                        src={entry.media.src}
                        poster={entry.media.poster}
                        className="h-full w-full object-cover"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="none"
                        aria-label={entry.media.alt}
                      />
                    ) : (
                      <Image
                        src={entry.media.src}
                        alt={entry.media.alt}
                        fill
                        sizes="448px"
                        className="object-cover object-top"
                      />
                    )}
                  </div>
                ) : null}
              </div>
            );
            return (
              <li key={entry.title} className="border-b border-line">
                <Reveal delay={0.03 * i}>
                  {entry.href ? (
                    <a href={entry.href} target="_blank" rel="noreferrer" className="block">
                      {row}
                    </a>
                  ) : (
                    row
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
