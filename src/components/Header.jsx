import ThemeToggle from "./ThemeToggle";

export default function Header({ cv }) {
    return (
        <header className="header">
            <ThemeToggle />
            <h1>{cv.name}</h1>
            <p className="title">{cv.title}{cv.location ? ` · ${cv.location}` : ""}</p>
            <p className="summary">{cv.summary}</p>
            <div className="links">
                {cv.email && <a href={`mailto:${cv.email}`}>{cv.email}</a>}
                {cv.links.github && <a href={cv.links.github} target="_blank" rel="noreferrer">GitHub</a>}
                {cv.links.linkedin && <a href={cv.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
                {cv.links.website && <a href={cv.links.website} target="_blank" rel="noreferrer">Website</a>}
            </div>
        </header>
    );
}