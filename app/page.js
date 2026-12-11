import { profile, experience, education, skills, projects } from '../lib/data.js';

const Section = ({ id, title, children }) => (
  <section id={id} className="mx-auto max-w-5xl px-5 py-14">
    <h2 className="text-3xl font-extrabold">{title}</h2>
    <div className="mt-8">{children}</div>
  </section>
);

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-ink/15 bg-paper/90 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3 text-sm font-medium">
          <a href="#top" className="font-bold">{profile.name}</a>
          <div className="flex gap-5">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto max-w-5xl px-5 pb-6 pt-20">
          <p className="font-medium text-pine">{profile.role} · {profile.location}</p>
          <h1 className="mt-3 max-w-3xl text-5xl font-extrabold leading-tight md:text-7xl">Hi, I am {profile.name.split(' ')[0]}. I build full stack web apps.</h1>
          <p className="mt-6 max-w-xl text-lg text-ink/75">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4 font-medium">
            <a href="#projects" className="rounded bg-ink px-5 py-3 text-white hover:bg-pine">See my projects</a>
            <a href={profile.github} className="rounded border border-ink px-5 py-3 hover:bg-sand">GitHub</a>
          </div>
        </section>

        <Section id="experience" title="Experience and education">
          <ol className="space-y-6">
            {experience.map((e) => (
              <li key={e.org} className="grid gap-1 md:grid-cols-[12rem_1fr]">
                <p className="text-sm font-medium text-ink/60">{e.period}</p>
                <div>
                  <h3 className="font-bold">{e.title}, {e.org}</h3>
                  <ul className="mt-1 list-disc pl-5 text-ink/80">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </li>
            ))}
            <li className="grid gap-1 md:grid-cols-[12rem_1fr]">
              <p className="text-sm font-medium text-ink/60">{education.period}</p>
              <h3 className="font-bold">{education.degree}, {education.school}</h3>
            </li>
          </ol>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.title} className="flex flex-col rounded-lg border border-ink/15 bg-white p-5">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="mt-1 text-ink/75">{p.summary}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink/85">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => <span key={s} className="rounded bg-sand px-2 py-1 text-xs font-medium">{s}</span>)}
                </div>
                {(p.github || p.live) && (
                  <div className="mt-4 flex gap-4 text-sm font-medium text-pine">
                    {p.github && <a className="underline" href={p.github}>Code</a>}
                    {p.live && <a className="underline" href={p.live}>Live demo</a>}
                  </div>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => <span key={s} className="rounded-full border border-ink/30 px-4 py-1.5 text-sm font-medium">{s}</span>)}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <p className="max-w-md text-ink/80">I am open to entry-level full stack developer roles. The quickest way to reach me is email.</p>
          <div className="mt-5 flex flex-wrap gap-4 font-medium">
            <a href={`mailto:${profile.email}`} className="rounded bg-pine px-5 py-3 text-white hover:bg-ink">Email me</a>
            <a href={profile.linkedin} className="rounded border border-ink px-5 py-3 hover:bg-sand">LinkedIn</a>
            <a href={profile.github} className="rounded border border-ink px-5 py-3 hover:bg-sand">GitHub</a>
          </div>
        </Section>
      </main>

      <footer className="border-t border-ink/15 py-6 text-center text-sm text-ink/60">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
