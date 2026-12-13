import { Reveal } from "./Reveal";

type Props = {
  index: string;
  label: string;
  children: React.ReactNode;
  lede?: React.ReactNode;
};

/** Numbered eyebrow, large heading and an optional lede, shared by every chapter. */
export function ChapterHeading({ index, label, children, lede }: Props) {
  return (
    <header className="max-w-4xl">
      <Reveal>
        <p className="eyebrow">
          <span className="text-ember">{index}</span>
          <span className="mx-3 inline-block h-px w-8 bg-line align-middle" />
          {label}
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="display mt-6">{children}</h2>
      </Reveal>
      {lede ? (
        <Reveal delay={0.12}>
          <p className="lede mt-7 max-w-2xl">{lede}</p>
        </Reveal>
      ) : null}
    </header>
  );
}
