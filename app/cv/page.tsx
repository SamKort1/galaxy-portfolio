import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cv } from "@/content/cv";
import { profile } from "@/content/profile";
import "./cv.css";

export const metadata: Metadata = {
  title: `${profile.name} — CV`,
  description: `Curriculum vitae of ${profile.name}, ${profile.role.toLowerCase()} in Amsterdam.`,
};

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/**
 * The CV as a page. `npm run cv` prints this route to public/cv.pdf, so the
 * PDF and the site always read from the same content files.
 */
export default function CvPage() {
  return (
    <main className="cv-wrap">
      <p className="cv-actions">
        <Link href="/">← Back to the site</Link>
        <a href={profile.cv} download>
          Download PDF
        </a>
      </p>

      <article className="cv-sheet">
        <aside className="cv-side">
          <Image
            src={profile.portrait}
            alt={`Portrait of ${profile.name}`}
            width={320}
            height={400}
            priority
            className="cv-photo"
          />

          <section>
            <h2>Contact</h2>
            <ul className="cv-plain">
              <li>{profile.location}</li>
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <a href={profile.site}>{bare(profile.site)}</a>
              </li>
              {profile.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{bare(link.href)}</a>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Skills</h2>
            <dl className="cv-skills">
              {cv.skills.map((group) => (
                <div key={group.group}>
                  <dt>{group.group}</dt>
                  <dd>{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2>Languages</h2>
            <ul className="cv-plain">
              {cv.languages.map((language) => (
                <li key={language.name}>
                  {language.name} <span>{language.level}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Outside work</h2>
            <p>{cv.interests}</p>
          </section>
        </aside>

        <div className="cv-main">
          <header>
            <h1>{profile.name}</h1>
            <p className="cv-role">{profile.role}</p>
            {cv.summary.map((paragraph, i) => (
              <p key={i} className="cv-summary">
                {paragraph}
              </p>
            ))}
          </header>

          <section>
            <h2>Experience</h2>
            {cv.experience.map((job) => (
              <div key={job.title + job.org} className="cv-entry">
                <div className="cv-entry-head">
                  <h3>
                    {job.title} <span>· {job.org}</span>
                  </h3>
                  <p>{job.period}</p>
                </div>
                <ul>
                  {job.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h2>Own projects</h2>
            {cv.projects.map((project) => (
              <div key={project.name} className="cv-entry">
                <div className="cv-entry-head">
                  <h3>
                    {project.name} <span>· {project.kind}</span>
                  </h3>
                  <p>{project.period}</p>
                </div>
                <p className="cv-text">{project.text}</p>
              </div>
            ))}
          </section>

          <section>
            <h2>Education</h2>
            {cv.education.map((school) => (
              <div key={school.title + school.period} className="cv-entry">
                <div className="cv-entry-head">
                  <h3>
                    {school.title} <span>· {school.org}</span>
                  </h3>
                  <p>{school.period}</p>
                </div>
                {school.text ? <p className="cv-text">{school.text}</p> : null}
              </div>
            ))}
          </section>
        </div>
      </article>
    </main>
  );
}
