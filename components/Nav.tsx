import { profile } from "@/content/profile";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#how", label: "How I work" },
  { href: "#experience", label: "Experience" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="nav-scrim" aria-hidden="true" />
      <div className="progress-bar" aria-hidden="true" />
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1560px] items-center justify-between px-5 py-5 md:px-10"
      >
        <a href="#top" className="font-mono text-[11px] uppercase tracking-[0.32em] text-bone">
          {profile.name}
        </a>
        <ul className="nav-links hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="pill">
          Get in touch
        </a>
      </nav>
    </header>
  );
}
