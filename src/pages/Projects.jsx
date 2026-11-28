
import { Link } from "react-router-dom";
<<<<<<< HEAD
import miniGolf from "../assets/projects/mini-golf-3.jpeg";
import bungalow from "../assets/projects/yogeshwar-01.jpg";

const projects = [
  {
    id: "mini-golf-arena-cafe",
    title: "Mini Golf Arena & Cafe",
    category: "Hospitality & Recreation",
    location: "STC, SP Ring Road, Ahmedabad",
    image: miniGolf,
    description:
      "A complete furniture and interior project for a café and entertainment space, featuring custom chairs, dining tables, built-in seating, café counter, reception, ceiling work, storage wardrobes, partitions, custom doors, washbasin area and golf stand."
  },
  {
    id: "yogeshwar-bungalows",
    title: "Bungalows – 6, Yogeshwar Society",
    category: "Residential",
    location: "6, Yogeshwar Society",
    image: bungalow,
    description:
      "Customized furniture and interior work for a residential bungalow, including TV unit, beds, wardrobes, wall panelling, kitchen furniture, doors, washbasin and crockery units, dressing unit and temple."
  }
];

export default function Projects() {
  return (
    <section className="section-wrap projects-page">
      <div className="projects-intro">
        <span>AHF FURNITURE PORTFOLIO</span>
        <span>Selected work · 02 projects</span>
      </div>

      <div className="section-heading">
        <div>
          <p className="eyebrow">OUR WORK</p>
          <h2>
            Spaces we've <em>helped shape.</em>
          </h2>
        </div>

        <p>
          A selection of completed commercial and residential furniture
          work by AHF Furniture.
        </p>
      </div>

      <div className="portfolio-grid">
        {projects.map((project) => (
          <article className="portfolio-card" key={project.id}>
            <Link
              className="portfolio-image"
              to={`/projects/${project.id}`}
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />
              <span>View project ↗</span>
            </Link>

            <div className="home-project-meta">
              <div>
                <small>{project.category}</small>

                <h3>{project.title}</h3>

                <p
                  style={{
                    fontSize: "20px",
                    lineHeight: "1.6",
                    color: "#776b60",
                    marginTop: "12px",
                    fontWeight: 400
                  }}
                >
                  {project.location}
                </p>
              </div>

              <span>↗</span>
            </div>

            <p className="portfolio-description">
              {project.description}
            </p>
=======

const projects = [
  {
    title: "Mini Golf Arena & Cafe",
    category: "Entertainment & Recreation",
    description:
      "Customized furniture, seating and interior elements for a modern entertainment and cafe space.",
    image: "/images/golf-01.jpeg",
    link: "/projects/mini-golf-arena-cafe",
    available: true
  },
  {
  title: "Bungalows – 6, Yogeshwar Society",
  category: "Residential",
  description:
    "Customized furniture and interior solutions including TV units, beds, wardrobes, kitchen and more.",
  image: "/images/bungalow-01.jpeg",
  link: "/projects/yogeshwar-bungalows",
  available: true
},
 
];

function Projects() {
  return (
    <section className="page-section">
      <p className="eyebrow">AHF FURNITURE PORTFOLIO</p>
      <h1>Our Projects</h1>

      <p className="description">
        A showcase of our work, craftsmanship and commitment to excellence.
      </p>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
            />

            <div className="project-info">
              <span>{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              {project.available ? (
                <Link
                  className="text-link project-card-link"
                  to={project.link}
                >
                  Explore Project →
                </Link>
              ) : (
                <span className="project-coming-soon">
                  Project details coming soon
                </span>
              )}
            </div>
>>>>>>> 3ab5d83024020cb812286478a9e4688c5161c07c
          </article>
        ))}
      </div>
    </section>
  );
}
<<<<<<< HEAD
=======

export default Projects;
>>>>>>> 3ab5d83024020cb812286478a9e4688c5161c07c
