import Image from "next/image";
import { profile } from "@/content/profile";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="about" data-chapter="about" className="relative py-28 md:py-44">
      <div className="shell grid gap-y-14 md:grid-cols-12">
        <div className="md:col-span-8 lg:col-span-7">
          <ChapterHeading index="01" label="About">
            {profile.aboutHeading}
          </ChapterHeading>

          <div className="mt-12 grid gap-10 sm:grid-cols-[11rem_1fr] md:mt-16">
            <Reveal>
              <figure className="portrait">
                <Image src={profile.portrait} alt="Portrait of Sam Kort" width={800} height={800} sizes="176px" />
              </figure>
            </Reveal>
            <div className="space-y-5">
              {profile.about.map((paragraph, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p className={i === 0 ? "text-xl leading-relaxed text-bone" : "prose-dim"}>{paragraph}</p>
                </Reveal>
              ))}
              <Reveal delay={0.15}>
                <div className="flex flex-wrap gap-3 pt-3">
                  <a href="/cv" className="pill">
                    CV
                  </a>
                  {profile.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="pill">
                      {link.label}
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.1} className="mt-16">
            <h3 className="eyebrow">Outside work</h3>
            <ul className="mt-5 border-t border-line">
              {profile.outside.map((line) => (
                <li key={line} className="border-b border-line py-4 text-[15px] leading-relaxed text-bone md:text-base">
                  {line}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
