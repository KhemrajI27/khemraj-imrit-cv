
// src/components/Header.jsx
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

function initials(name = "") {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join("");
}

export default function Header({ cv }) {
    const [imgFailed, setImgFailed] = useState(false);
    const showImg = cv.photo && !imgFailed;

    return (
        <header className="header card">
            <ThemeToggle />

            <div className="header-top">
                <div className="avatar" aria-hidden="true">
                    {showImg ? (
                        <img
                            src={cv.photo}
                            alt={`${cv.name} profile photo`}
                            onError={() => setImgFailed(true)}
                        />
                    ) : (
                        <span>{initials(cv.name)}</span>
                    )}
                </div>

                <div className="header-info">
                    <h1>{cv.name}</h1>
                    <p className="title">
                        {cv.title}
                        {cv.location ? ` · ${cv.location}` : ""}
                    </p>
                    <div className="links">
                        {cv.email && <a href={`mailto:${cv.email}`}>{cv.email}</a>}
                        {cv.links.github && (
                            <a href={cv.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                        )}
                        {cv.links.linkedin && (
                            <a href={cv.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                        )}
                        {cv.links.website && (
                            <a href={cv.links.website} target="_blank" rel="noreferrer">Website ↗</a>
                        )}
                    </div>
                </div>
            </div>

            <p className="summary">{cv.summary}</p>
        </header>
    );
}

// import ThemeToggle from "./ThemeToggle";

// export default function Header({ cv }) {
//     return (
//         <header className="header">
//             <ThemeToggle />
//             <h1>{cv.name}</h1>
//             <p className="title">{cv.title}{cv.location ? ` · ${cv.location}` : ""}</p>
//             <p className="summary">{cv.summary}</p>
//             <div className="links">
//                 {cv.email && <a href={`mailto:${cv.email}`}>{cv.email}</a>}
//                 {cv.links.github && <a href={cv.links.github} target="_blank" rel="noreferrer">GitHub</a>}
//                 {cv.links.linkedin && <a href={cv.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
//                 {cv.links.website && <a href={cv.links.website} target="_blank" rel="noreferrer">Website</a>}
//             </div>
//         </header>
//     );
// }