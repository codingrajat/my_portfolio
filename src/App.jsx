import { useEffect, useState } from "react";
import { profile, projects, skills, journey, awards } from "./data.js";

function initialTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
  } catch {}
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const links = [["GitHub", profile.github], ["LinkedIn", profile.linkedin], ["Download resume", profile.resume]].filter(([, url]) => url);

  return (
    <>
      <div className="progress" />
      <nav>
        <a href="#top" className="logo">RI</a>
        <div>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? "Light" : "Dark"} mode
          </button>
        </div>
      </nav>
      <main id="top">
        <header>
          <h1><span className="detect">{profile.name}<i /></span></h1>
          <h2>{profile.role}</h2>
          <p>{profile.intro}</p>
          <a className="btn" href="#projects">See my projects</a>
        </header>

        <section id="projects" className="reveal">
          <h3>Projects</h3>
          <div className="grid">
            {projects.map((p) => (
              <article key={p.title}>
                <h4>{p.title}</h4>
                <p>{p.text}</p>
                <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                {p.link && <a href={p.link} target="_blank" rel="noreferrer">View project</a>}
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="reveal">
          <h3>Skills</h3>
          {Object.entries(skills).map(([group, items]) => (
            <div className="row" key={group}>
              <h4>{group}</h4>
              <ul className="tags">{items.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </section>

        <section className="reveal">
          <h3>Experience and education</h3>
          {journey.map((j) => (
            <div className="row" key={j.title}>
              <span>{j.year}</span>
              <div><h4>{j.title}</h4><p>{j.place}</p></div>
            </div>
          ))}
        </section>

        <section className="reveal">
          <h3>Achievements and certificates</h3>
          <ul className="awards">{awards.map((a) => <li key={a}>{a}</li>)}</ul>
        </section>

        <section id="contact" className="reveal">
          <h3>Get in touch</h3>
          <p>Based in {profile.location}.</p>
          <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
          <p>{profile.email}</p>
          {links.map(([label, url]) => <a className="link" key={label} href={url} target="_blank" rel="noreferrer">{label}</a>)}
        </section>
      </main>
    </>
  );
}
