import Image from "next/image";
import { aiDetail } from "@/content/ai";
import { Reveal } from "@/components/ui/Reveal";

function SubHeading({ kicker, children }: { kicker: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <p className="eyebrow">{kicker}</p>
      <h2 className="mt-5 max-w-3xl text-[clamp(1.875rem,3.4vw,3rem)] font-medium leading-[1.04] tracking-[-0.03em]">
        {children}
      </h2>
    </Reveal>
  );
}

/** The long version of "How I work with AI". Lives on /ai so the home page can stay short. */
export function AiDetail() {
  const { skills, sessions, work, rules, art } = aiDetail;

  return (
    <div className="shell space-y-28 pb-28 md:space-y-36 md:pb-40">
      <div>
        <SubHeading kicker="01 · Skills">{skills.title}</SubHeading>
        <Reveal delay={0.05}>
          <p className="lede mt-6 max-w-2xl">{skills.intro}</p>
        </Reveal>
        <div className="mt-10 grid gap-px bg-line md:grid-cols-2">
          {skills.items.map((skill, i) => (
            <Reveal key={skill.name} delay={0.05 * i} className="h-full">
              <article className="flex h-full flex-col bg-ink/85 p-7 backdrop-blur-xl md:p-9">
                <p className="font-mono text-[13px] text-ember">/{skill.name}</p>
                <h3 className="mt-4 text-xl font-medium leading-tight tracking-[-0.02em]">{skill.purpose}</h3>
                <p className="prose-dim mt-3">{skill.how}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <SubHeading kicker="02 · The game">{sessions.title}</SubHeading>
          <div className="mt-7 space-y-4">
            {sessions.body.map((paragraph, i) => (
              <Reveal key={i} delay={0.04 * i}>
                <p className="prose-dim">{paragraph}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-7">
              {sessions.facts.map((fact) => (
                <div key={fact.label}>
                  <dd className="figure">{fact.value}</dd>
                  <dt className="mt-2 text-[13px] leading-snug text-ash">{fact.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="md:col-span-7">
          <Reveal>
            <figure>
              <div className="frame relative aspect-[1280/1000] overflow-hidden bg-coal">
                <Image
                  src="/media/galactic-war-board.jpg"
                  alt="The ticket board I built for the game: open, in progress, in review and done."
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 text-[13px] text-smoke">{sessions.boardCaption}</figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <p className="eyebrow">{sessions.rosterLabel}</p>
            <ul className="mt-4 border-t border-line">
              {sessions.roster.map((agent) => (
                <li key={agent.name} className="grid gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[10rem_9.5rem_1fr]">
                  <span className="font-mono text-[13px] text-bone">{agent.name}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ember">{agent.model}</span>
                  <span className="text-[14px] leading-snug text-ash">{agent.job}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <SubHeading kicker="03 · At work">{work.title}</SubHeading>
        </div>
        <div className="space-y-4 md:col-span-6 md:col-start-7 md:pt-9">
          {work.body.map((paragraph, i) => (
            <Reveal key={i} delay={0.04 * i}>
              <p className="prose-dim">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div>
        <SubHeading kicker="04 · Rules">{rules.title}</SubHeading>
        <ol className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {rules.items.map((item, i) => (
            <li key={item.title} className="bg-ink/85 p-7 backdrop-blur-xl md:p-8">
              <Reveal delay={0.04 * i}>
                <h3 className="text-lg font-medium tracking-[-0.02em]">{item.title}</h3>
                <p className="prose-dim mt-3">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <SubHeading kicker="05 · 3D and images">{art.title}</SubHeading>
          <div className="mt-7 space-y-4">
            {art.body.map((paragraph, i) => (
              <Reveal key={i} delay={0.04 * i}>
                <p className="prose-dim">{paragraph}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.06}>
            <ol className="mt-8 border-t border-line">
              {art.steps.map((step, i) => (
                <li key={step.tool} className="grid grid-cols-[2.5rem_8.5rem_1fr] gap-x-3 border-b border-line py-4">
                  <span className="font-mono text-[11px] text-ember">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[15px] text-bone">{step.tool}</span>
                  <span className="text-[14px] leading-snug text-ash">{step.job}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
        <Reveal className="md:col-span-7">
          <figure>
            <div className="frame relative aspect-[1600/1030] overflow-hidden bg-coal">
              <Image
                src="/media/galactic-war-faction.jpg"
                alt="Faction design board: five infantry variants, four rifles and two ships in one palette."
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[13px] text-smoke">{art.caption}</figcaption>
          </figure>
        </Reveal>
      </div>
    </div>
  );
}
