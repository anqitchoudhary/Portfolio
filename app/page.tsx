import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";
import { ArrowUpRight, Chevron, GitHub, MapPin, icons } from "@/components/Icons";
import { about, education, experience, links, profile, projects, skills } from "@/data/site";

function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section">
      <h2 className="section-title">{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            {profile.handle}
          </a>
          <nav className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="top" className="container">
        {/* Hero */}
        <section className="hero">
          <div className="avatar">
            <Image src={profile.photo} alt={profile.name} width={112} height={112} priority />
          </div>
          <div className="hero-text">
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}</p>
            <p className="meta mono">
              <span>{profile.tagline}</span>
              <span className="meta-loc">
                <MapPin size={12} /> {profile.location}
              </span>
            </p>
            <p className="status mono">
              <span className="dot" /> {profile.status}
            </p>
          </div>
        </section>

        <Section title="About">
          <ul className="about">
            {about.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Section>

        <Section title="Connect">
          <div className="pills">
            {links.map((l) => {
              const Icon = icons[l.icon];
              return (
                <a key={l.label} href={l.href} className="pill" target="_blank" rel="noreferrer">
                  <Icon size={15} /> {l.label}
                </a>
              );
            })}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="timeline">
            {experience.map((e) => (
              <details key={e.company + e.role} className="entry" open>
                <summary>
                  <div>
                    <p className="entry-org">{e.company}</p>
                    <p className="entry-title">{e.role}</p>
                    <p className="entry-sub mono">
                      {e.type} <span className="sep">|</span> {e.dates}
                    </p>
                  </div>
                  <span className="chev">
                    <Chevron size={16} />
                  </span>
                </summary>
                <ul className="points">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="tags">
                  {e.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="projects">
            {projects.map((p) => (
              <article key={p.name} className="card">
                <div className="card-head">
                  <div>
                    <h3>{p.name}</h3>
                    <p className="card-sub mono">{p.subtitle}</p>
                  </div>
                  <div className="card-links">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="mini-link">
                        Live <ArrowUpRight size={13} />
                      </a>
                    )}
                    <a href={p.code} target="_blank" rel="noreferrer" className="mini-link">
                      <GitHub size={13} /> Code
                    </a>
                  </div>
                </div>
                <p className="card-desc">{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section title="Skills">
          <div className="skills">
            {skills.map((s) => (
              <div key={s.group} className="skill-row">
                <p className="skill-group mono">{s.group}</p>
                <div className="tags">
                  {s.items.map((i) => (
                    <span key={i} className="tag">
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Education">
          <div className="timeline">
            {education.map((ed) => (
              <div key={ed.school} className="entry static">
                <p className="entry-org">{ed.school}</p>
                <p className="entry-title">{ed.degree}</p>
                {ed.dates && <p className="entry-sub mono">{ed.dates}</p>}
              </div>
            ))}
          </div>
        </Section>
      </main>

      <footer className="footer">
        <div className="container footer-inner mono">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </footer>
    </>
  );
}
