export default function ProjectCard({ project }) {
    return (
        <div className="card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            {project.tech?.length > 0 && (
                <div className="tech">{project.tech.join(" · ")}</div>
            )}
            <div className="card-links">
                {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                )}
                {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">Live ↗</a>
                )}
            </div>
        </div>
    );
}