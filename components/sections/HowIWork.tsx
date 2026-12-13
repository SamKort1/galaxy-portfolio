import Link from "next/link";
import { how, type Said } from "@/content/how";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PipelineTrack } from "./PipelineTrack";

function SaidList({ label, items, typed }: { label: string; items: Said[]; typed?: boolean }) {
  if (items.length === 0) return null;

  return (
    <Reveal delay={0.08} className="mt-9">
      <h4 className="eyebrow">{label}</h4>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item.text}>
            <blockquote className={`said ${typed ? "is-typed" : ""}`}>
              <p>{item.text}</p>
              <footer>{item.where}</footer>
            </blockquote>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function Block({
  title,
  body,
  label,
  items,
  typed,
}: {
  title: string;
  body: string[];
  label: string;
  items: Said[];
  typed?: boolean;
}) {
  return (
    <div>
      <Reveal>
        <h3 className="text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-[1.05] tracking-[-0.03em]">{title}</h3>
      </Reveal>
      <div className="mt-6 space-y-4">
        {body.map((paragraph, i) => (
          <Reveal key={i} delay={0.04 * i}>
            <p className={i === 0 ? "text-lg leading-relaxed text-bone" : "prose-dim"}>{paragraph}</p>
          </Reveal>
        ))}
      </div>
      <SaidList label={label} items={items} typed={typed} />
    </div>
  );
}

/** Chapter 03: how I work with people and with coding agents, then one ticket start to finish. */
export function HowIWork() {
  return (
    <section id="how" data-chapter="ai" className="relative pt-28 md:pt-44">
      <div className="shell">
        <div className="md:max-w-[56%]">
          <ChapterHeading index="03" label="How I work" lede={how.lede}>
            {how.heading}
          </ChapterHeading>

          <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
            <Block title={how.team.title} body={how.team.body} label={how.team.label} items={how.team.said} />
            <Block title={how.ai.title} body={how.ai.body} label={how.ai.label} items={how.ai.said} typed />
          </div>
        </div>
      </div>

      <PipelineTrack />

      <div className="shell pb-10">
        <Reveal className="md:max-w-[56%]">
          <p className="prose-dim">{how.more}</p>
          <Link href="/ai" className="pill mt-6">
            The full setup <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
