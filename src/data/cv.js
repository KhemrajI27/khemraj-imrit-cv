export const cv = {
   name: "Khemraj Imrit",
   title: "Software Eningeer",
   photo: "/profile.jpg",
   summary:
      "Full-stack developer with a software engineering bootcamp background and 10+ years of experience leading teams and solving complex problems in high-stakes environments. I build with React, Node.js/Express, and PostgreSQL, and I care about clean, maintainable code and clear communication.", // Need to reword!!
   location: "Middletown, NY",
   email: "khemraj.imrit27@gmail.com",
   phone: "718-938-1386",
   links: {
      github: "https://github.com/KhemrajI27",
      linkedin: "https://www.linkedin.com/in/khemraj-imrit-5419b2302/",
   },
   skills: [
      {
         category: "Languages",
         items: ["JavaScript", "Python", "Java", "HTML", "CSS", "SQL"],
      },
      {
         category: "Frameworks & Libraries",
         items: ["React", "Node.js", "Express", "Flask", "Django", "jQuery", "Jasmine"],
      },
      {
         category: "Tools & Technologies",
         items: [
            "Git",
            "GitHub",
            "PostgreSQL",
            "MySQL",
            "MongoDB",
            "SQLAlchemy",
            "Bootstrap",
            "API Integration",
            "DevOps",
            "Slack",
         ],
      },
   ],
   experience: [
      {
         role: "Software Engineering Bootcamp Fellow",
         company: "Stony Brook University",
         period: "April 2024 - Nov 2025",
         bullets: [
            "Developed Jobly, a full-stack job board enabling small businesses to post openings, track applications, and communicate with applicants — built with React, Node.js/Express, and PostgreSQL as a free alternative to traditional recruitment tools.",
            "Built Snack or Booze, a dynamic menu management app for a café, refactoring static components into reusable ones and integrating a React front end with a RESTful JSON backend (dashboards, forms, listings, error handling, Jest tests).",
            "Developed MusicFinder, a full-stack music discovery platform with MusicBrainz API search, saved favorites, and JWT auth, using React + React Router + Bootstrap on the front end and Node.js/Express + PostgreSQL on the backend (tested with Jest and React Testing Library).",
         ],
      },
      {
         role: "Pharmacy Lead Technician & Inventory Specialist",
         company: "CVS Pharmacy",
         period: "June 2014 – Present",
         bullets: [
            "Led and mentored a team of 20+ technicians, owning weekly scheduling and daily task delegation — applying Agile principles of team management and task allocation.",
            "Diagnosed and resolved complex insurance claim conflicts by investigating root causes and implementing fixes, closely mirroring debugging and troubleshooting in a production environment.",
            "Served as the primary communication bridge between pharmacists, technicians, and patients, translating complex medical and insurance information into clear terms while fostering an open, collaborative team culture.",
         ],
      },
   ],
   projects: [
      {
         name: "Jobly",
         description:
            "Full-stack job board where small businesses can post openings, track applications, and communicate with applicants.",
         tech: ["React", "Node.js", "Express", "PostgreSQL"],
         github: "https://github.com/KhemrajI27/React_Jobly_Assessment",
         demo: "", // optional live URL
      },
      {
         name: "Snack or Booze",
         description:
            "Dynamic café menu management app with reusable components, dashboards, forms, and a RESTful JSON backend.",
         tech: ["React", "Express", "Jest"],
         github: "https://github.com/KhemrajI27/Snack_or_Booze_Assessment",
         demo: "",
      },
      {
         name: "MusicFinder",
         description:
            "Music discovery platform with MusicBrainz API search, saved favorites, and JWT authentication.",
         tech: ["React", "React Router", "Bootstrap", "Node.js", "Express", "PostgreSQL", "JWT"],
         github: "https://github.com/KhemrajI27/Capstone_Final_Project",
         demo: "",
      },
   ],
   education: [
      {
         degree: "Software Engineering Bootcamp Certificate",
         school: "Stony Brook University",
         period: "April 2024 - Nov 2025",
      },
      {
         degree: "Associate of Arts (A.A.), Liberal Arts",
         school: "Queens College",
         period: "June 2014",
      },
   ],
};
