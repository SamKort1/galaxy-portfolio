import { skills, timeline } from "@/content/profile";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <section id="experience" data-chapter="path" className="relative py-28 md:py-44">
      <div className="shell grid md:grid-cols-12">
        <div className="md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-6">
          <ChapterHeading index="04" label="Experience">
            Work and study so far.
          </ChapterHeading>

          <ol className="mt-14 border-t border-line md:mt-20">
            {timeline.map((entry, i) => (
              <li key={entry.title + entry.period} className="border-b border-line">
                <Reveal delay={0.04 * i}>
                  <div className="grid gap-x-8 gap-y-2 py-8 sm:grid-cols-[9rem_1fr]">
                    <p className="pt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ember">{entry.period}</p>
                    <div>
                      <h3 className="text-2xl font-medium tracking-[-0.025em]">{entry.title}</h3>
                      <p className="mt-1 text-[15px] text-ash">{entry.org}</p>
                      <p className="prose-dim mt-4 max-w-xl">{entry.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className="mt-20">
            <h3 className="eyebrow">What I work with</h3>
          </Reveal>
          <dl className="mt-6 border-t border-line">
            {skills.map((group, i) => (
              <Reveal key={group.group} delay={0.04 * i}>
                <div className="grid gap-x-8 gap-y-4 border-b border-line py-6 sm:grid-cols-[9rem_1fr]">
                  <dt className="pt-1 text-[15px] text-bone">{group.group}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item} className="tag">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
