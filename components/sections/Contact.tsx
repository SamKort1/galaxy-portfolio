import { profile } from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" data-chapter="contact" className="relative flex min-h-[100svh] flex-col">
      <div className="contact-scrim" aria-hidden="true" />
      <div className="shell relative flex flex-1 flex-col items-center justify-center py-28 text-center">
        <Reveal>
          <p className="eyebrow">
            <span className="text-ember">05</span>
            <span className="mx-3 inline-block h-px w-8 bg-line align-middle" />
            Contact
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-7 text-[clamp(3rem,9.5vw,9.5rem)] font-medium leading-[0.9] tracking-[-0.045em]">
            Get in touch.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="lede mx-auto mt-7 max-w-xl">
            Email is the fastest way to reach me. The form below works too.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="text-link mt-8 inline-block text-[clamp(1.25rem,2.6vw,2.25rem)] tracking-[-0.02em] text-bone"
          >
            {profile.email}
          </a>
        </Reveal>

        <Reveal delay={0.18} className="mt-12 w-full max-w-xl">
          <div className="panel p-6 md:p-8">
            <ContactForm />
          </div>
        </Reveal>

        <Reveal delay={0.22}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {profile.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="pill">
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
            <a href="/cv" className="pill">
              CV
            </a>
          </div>
        </Reveal>
      </div>

      <footer className="shell relative flex w-full flex-wrap items-center justify-between gap-4 border-t border-line py-6">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ash">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ash">
          Built with Next.js and three.js
        </p>
        <a href="#top" className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ash hover:text-bone">
          Back to top ↑
        </a>
      </footer>
    </section>
  );
}
