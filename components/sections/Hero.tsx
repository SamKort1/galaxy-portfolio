import { profile } from "@/content/profile";

export function Hero() {
  const letters = profile.name.split("");
  return (
    <section id="top" data-chapter="hero" className="relative flex min-h-[100svh] flex-col justify-end pb-7 md:pb-9">
      <div className="shell w-full">
        <div className="fade-up flex items-end justify-between gap-6" style={{ "--delay": "0.9s" } as React.CSSProperties}>
          <p className="eyebrow text-bone">
            {profile.role}
            <span className="mx-3 inline-block h-px w-8 bg-line align-middle" />
            {profile.location}
          </p>
          <p className="eyebrow hidden md:block">{profile.coordinates}</p>
        </div>

        <h1 className="wordmark mt-3 md:mt-4" aria-label={profile.name}>
          {letters.map((letter, i) =>
            letter === " " ? (
              <span key={i} className="inline-block w-[0.26em]" />
            ) : (
              <span key={i} className="rise" aria-hidden="true">
                <span style={{ "--i": i } as React.CSSProperties}>{letter}</span>
              </span>
            ),
          )}
        </h1>

        <div
          className="fade-up mt-6 grid items-end gap-8 md:mt-8 md:grid-cols-12"
          style={{ "--delay": "1.25s" } as React.CSSProperties}
        >
          <p className="text-[clamp(1.25rem,2vw,1.875rem)] leading-[1.25] tracking-[-0.02em] text-bone md:col-span-7 lg:col-span-6">
            {profile.tagline}
          </p>
          <div className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end lg:col-span-6">
            <a href="#about" className="pill">
              About me
            </a>
            <a href="#work" className="pill pill-solid">
              Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
