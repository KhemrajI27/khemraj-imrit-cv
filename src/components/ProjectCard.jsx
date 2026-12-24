// src/components/ProjectCard.jsx
export default function ProjectCard({ project }) {
    return (
        <article className="card project-card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>

            {project.tech?.length > 0 && (
                <ul className="chips" aria-label="Technologies">
                    {project.tech.map((t) => (
                        <li className="chip" key={t}>{t}</li>
                    ))}
                </ul>
            )}

            <div className="card-links">
                {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">View code ↗</a>
                )}
                {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a>
                )}
            </div>
        </article>
    );
}