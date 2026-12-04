import { Link, useParams } from "react-router-dom";
import miniPhoto3 from "../assets/projects/mini-golf-3.jpeg";
import miniPhoto4 from "../assets/projects/mini-golf-4.jpeg";
import miniPhoto5 from "../assets/projects/mini-golf-5.jpeg";
import miniPhoto6 from "../assets/projects/mini-golf-6.jpeg";
import miniPhoto7 from "../assets/projects/mini-golf-7.jpeg";
import miniPhoto8 from "../assets/projects/mini-golf-8.jpeg";
import miniPhoto9 from "../assets/projects/mini-golf-9.jpeg";
import miniPhoto10 from "../assets/projects/mini-golf-10.jpeg";
import miniPhoto11 from "../assets/projects/mini-golf-11.jpeg";
import miniPhoto12 from "../assets/projects/mini-golf-12.jpeg";
import yogeshwar01 from "../assets/projects/yogeshwar-01.jpg";
import yogeshwar02 from "../assets/projects/yogeshwar-02.jpg";
import yogeshwar03 from "../assets/projects/yogeshwar-03.jpg";
import yogeshwar04 from "../assets/projects/yogeshwar-04.jpg";
import yogeshwar05 from "../assets/projects/yogeshwar-05.jpg";
import yogeshwar06 from "../assets/projects/yogeshwar-06.jpg";
import yogeshwar07 from "../assets/projects/yogeshwar-07.jpg";
import yogeshwar08 from "../assets/projects/yogeshwar-08.jpg";

import tanishq01 from "../assets/projects/tanishq-01.jpg";
import tanishq02 from "../assets/projects/tanishq-02.jpg";
import tanishq03 from "../assets/projects/tanishq-03.jpg";
import tanishq04 from "../assets/projects/tanishq-04.jpg";
import tanishq05 from "../assets/projects/tanishq-05.jpg";
import tanishq06 from "../assets/projects/tanishq-06.jpg";
import tanishq07 from "../assets/projects/tanishq-07.jpg";
import tanishq08 from "../assets/projects/tanishq-08.jpg";
import tanishq09 from "../assets/projects/tanishq-09.jpg";

const projects = {
  "mini-golf-arena-cafe": {
    title: "Mini Golf Arena & Cafe",
    category: "Entertainment & Recreation · Commercial Furniture",
    location: "STC SP Ring Road, Ahmedabad",
    description: "AHF Furniture contributed customized furniture and interior elements to Mini Golf Arena & Cafe. The work includes seating, counters, partitions, reception and other functional furniture solutions created for the space.",
    work: ["Custom chairs", "Seating arrangements", "Café counter", "Ceiling work", "Reception", "Golf stand", "Entry space partition", "Storage wardrobes", "Dining tables", "Low, medium and high partitions", "Custom doors", "Washbasin area", "Reception backside partition"],
    images: [miniPhoto3, miniPhoto4, miniPhoto5, miniPhoto6, miniPhoto7, miniPhoto8, miniPhoto9, miniPhoto10, miniPhoto11, miniPhoto12]
  },
  "yogeshwar-bungalows": {
    title: "Bungalows – 6, Yogeshwar Society",
    category: "Residential · Custom Furniture & Interiors",
    location: "6, Yogeshwar Society",
    description: "AHF Furniture provided customized furniture and interior solutions for this residential bungalow. The project includes thoughtfully designed TV units, beds, wardrobes, wall panelling, kitchen furniture, doors, washbasin and crockery units, dressing unit and temple.",
    work: ["TV unit", "Beds", "Wardrobes", "Wall panelling", "Kitchen furniture", "Doors", "Washbasin and crockery units", "Dressing unit", "Temple"],
    images: [yogeshwar01, yogeshwar02, yogeshwar03, yogeshwar04, yogeshwar05, yogeshwar06, yogeshwar07, yogeshwar08]
  },
  "tanishq-jewellers": {
    title: "Tanishq Jewellers",
    category: "Retail & Jewellery Showroom · Commercial Interiors",
    location: "Ahmedabad",
    description: "AHF Furniture completed custom furniture and interior work for a Tanishq jewellery showroom, including display counters, seating, decorative partitions, reception and wall detailing.",
    work: ["Jewellery display counters", "Showroom seating", "Decorative partitions", "Reception and work counters", "Wall panelling and feature detailing", "Custom display fixtures"],
    images: [tanishq01, tanishq02, tanishq03, tanishq04, tanishq05, tanishq06, tanishq07, tanishq08, tanishq09]
  }
};

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects[id];
  if (!project) return <section className="page-hero"><p className="eyebrow">PROJECT NOT FOUND</p><h1>Let's find the right space.</h1><Link className="text-link" to="/projects">Back to projects ↗</Link></section>;
  return <>
    <section className="page-hero detail-heading">
      <Link className="text-link" to="/projects">← Back to Our Projects</Link>
      <p className="eyebrow">AHF FURNITURE PORTFOLIO</p>
      <h1>{project.title}</h1>
      <p className="project-category">{project.category}</p>
      <p>{project.location}</p>
      <p className="detail-intro">{project.description}</p>
    </section>
    <section className="project-detail section-wrap">
      <h2 className="gallery-title">Project Gallery</h2>
      <div className="detail-gallery">
        {project.images.map((src, i) => <img key={src} className="detail-gallery-image" src={src} alt={`${project.title} – project photograph ${i + 1}`} loading="lazy" />)}
      </div>
      <div className="detail-copy">
        <div><p className="eyebrow">WORK COMPLETED BY AHF FURNITURE</p><h2>Made for the <em>space.</em></h2></div>
        <ul className="work-list">{project.work.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
      <Link className="btn" to="/contact">Enquire about a similar project <span>↗</span></Link>
    </section>
  </>;
}
