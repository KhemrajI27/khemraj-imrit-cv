// src/App.jsx
import { cv } from "./data/cv";
import Header from "./components/Header";
import Section from "./components/Section";
import ProjectCard from "./components/ProjectCard";

export default function App() {
  return (
    <main className="container">
      <Header cv={cv} />

      <Section title="Experience">
        {cv.experience.map((job, i) => (
          <div className="entry" key={i}>
            <div className="entry-head">
              <div>
                <strong>{job.role}</strong>
                <div className="sub">{job.company}</div>
              </div>
              <span className="period">{job.period}</span>
            </div>
            <ul className="bullets">
              {job.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section title="Projects">
        <div className="projects-grid">
          {cv.projects.map((p, i) => (
            <ProjectCard key={i} project={p} />
          ))}
        </div>
      </Section>

      <Section title="Skills">
        {cv.skills.map((s, i) => (
          <div className="skill-group" key={i}>
            <div className="skill-cat">{s.category}</div>
            <ul className="chips" aria-label={s.category}>
              {s.items.map((item) => (
                <li className="chip" key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section title="Education">
        {cv.education.map((e, i) => (
          <div className="entry" key={i}>
            <div className="entry-head">
              <div>
                <strong>{e.degree}</strong>
                <div className="sub">{e.school}</div>
              </div>
              <span className="period">{e.period}</span>
            </div>
          </div>
        ))}
      </Section>
    </main>
  );
}