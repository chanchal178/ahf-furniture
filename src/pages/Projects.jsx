import { Link } from "react-router-dom";
import miniGolf from "../assets/projects/mini-golf-3.jpeg";
import bungalow from "../assets/projects/yogeshwar-01.jpg";
import tanishq from "../assets/projects/tanishq-09.jpg";

const projects = [
  {
    id: "mini-golf-arena-cafe",
    title: "Mini Golf Arena & Cafe",
    category: "Hospitality & Recreation",
    location: "STC, SP Ring Road, Ahmedabad",
    image: miniGolf,
    description: "Custom furniture and interior elements for an entertainment and café space."
  },
  {
    id: "yogeshwar-bungalows",
    title: "Bungalows – 6, Yogeshwar Society",
    category: "Residential",
    location: "6, Yogeshwar Society",
    image: bungalow,
    description: "Customized furniture and interior solutions for a residential bungalow."
  },
  {
    id: "tanishq-jewellers",
    title: "Tanishq Jewellers",
    category: "Retail & Jewellery Showroom",
    location: "Ahmedabad",
    image: tanishq,
    description: "Custom showroom furniture, display units, partitions and interior detailing for a jewellery retail space."
  }
];

export default function Projects() {
  return (
    <section className="section-wrap projects-page">
      <div className="projects-intro">
        <span>AHF FURNITURE PORTFOLIO</span>
        <span>Selected work · 03 projects</span>
      </div>
      <div className="section-heading">
        <div><p className="eyebrow">OUR WORK</p><h2>Spaces we've <em>helped shape.</em></h2></div>
        <p>A selection of completed commercial and residential furniture work by AHF Furniture.</p>
      </div>
      <div className="portfolio-grid">
        {projects.map((project) => (
          <article className="portfolio-card" key={project.id}>
            <Link className="portfolio-image" to={`/projects/${project.id}`}>
              <img src={project.image} alt={project.title} loading="lazy" />
              <span>View project ↗</span>
            </Link>
            <div className="home-project-meta">
              <div><small>{project.category}</small><h3>{project.title}</h3><p>{project.location}</p></div>
              <span>↗</span>
            </div>
            <p className="portfolio-description">{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
