<<<<<<< HEAD
import { Link } from "react-router-dom";
import welcomeInterior from "../assets/welcome-interior.jpg";

const services = [
  { no: "01", title: "Custom Furniture", text: "Made-to-measure furniture designed around your space, needs and style." },
  { no: "02", title: "Commercial Spaces", text: "Functional, welcoming furniture solutions for cafés, offices and businesses." },
  { no: "03", title: "Residential Interiors", text: "Thoughtful furniture details that make everyday living feel special." }
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow light-eyebrow"><span /> AHF FURNITURE · AHMEDABAD</p>
          <h1>Crafting spaces,<br /><em>creating experiences.</em></h1>
          <p className="hero-copy">Custom furniture and thoughtful interiors, made with quality craftsmanship and attention to every detail.</p>
          <div className="hero-actions">
            <Link to="/projects" className="btn">Explore Our Work <span>↗</span></Link>
            <Link to="/about" className="hero-link">Discover AHF <span>→</span></Link>
          </div>
        </div>
        <div className="hero-note"><span>01 / 04</span><span>DESIGN · CRAFT · DETAIL</span></div>
      </section>

      <section className="intro section-wrap">
        <div className="intro-image">
          <img src={welcomeInterior} alt="Warm contemporary dining space with custom furniture" />
          <div className="image-caption">MADE FOR THE WAY YOU LIVE</div>
        </div>
        <div className="intro-copy">
          <p className="eyebrow">WELCOME TO AHF FURNITURE</p>
          <h2>Good spaces begin<br />with <em>good details.</em></h2>
          <p>Furniture is more than something you use. It shapes how a space feels, works and welcomes people. At AHF Furniture, we bring together practical design, quality materials and careful workmanship.</p>
          <Link to="/about" className="text-link">A little about us <span>↗</span></Link>
        </div>
      </section>

      <section className="services-section">
        <div className="section-heading">
          <div><p className="eyebrow">WHAT WE DO</p><h2>Made around <em>your needs.</em></h2></div>
          <p>From a single custom piece to a complete space, we focus on furniture that feels right and works beautifully.</p>
        </div>
        <div className="service-grid">
          {services.map((s) => <article className="service-card" key={s.no}>
            <span className="service-no">{s.no}</span><div><h3>{s.title}</h3><p>{s.text}</p></div><span className="service-arrow">↗</span>
          </article>)}
        </div>
      </section>

      <section className="reviews-section">
        <p className="eyebrow">CUSTOMER REVIEWS</p>
        <h2>Good work is remembered.</h2>
        <p>We’re looking forward to sharing feedback from our customers here.</p>
        <a className="text-link" href="https://www.google.com/search?q=AHF+Furniture+Gujarat+reviews" target="_blank" rel="noreferrer">Find AHF Furniture on Google <span>↗</span></a>
      </section>

      <section className="cta">
        <p className="eyebrow light-eyebrow">HAVE A SPACE IN MIND?</p>
        <h2>Let's make it <em>beautiful.</em></h2>
        <p>Tell us what you're imagining. We'd love to help bring it to life.</p>
        <Link to="/contact" className="btn btn-light">Start a Conversation <span>↗</span></Link>
=======

import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">

          <p className="eyebrow">
            AHF FURNITURE
          </p>

          <h1>
            Furniture That
            <br />
            Defines Your Space.
          </h1>

          <p>
            Discover quality craftsmanship, timeless designs
            and furniture solutions made for modern living.
          </p>

          <Link to="/projects" className="btn">
            Explore Our Projects
          </Link>

        </div>
      </section>

      <section className="section">
        <p className="eyebrow">WELCOME TO AHF FURNITURE</p>

        <h2>Creating Spaces That Inspire</h2>

        <p className="description">
          At AHF Furniture, we believe furniture is more than
          just an object. It brings comfort, elegance and
          personality to every space.

          Our commitment is to quality, design and
          customer satisfaction.
        </p>

        <Link to="/about" className="text-link">
          Discover Our Story →
        </Link>
      </section>

      <section className="section featured">
        <p className="eyebrow">OUR WORK</p>

        <h2>Projects That Speak for Us</h2>

        <p className="description">
          From residential spaces to large commercial projects,
          explore the work of AHF Furniture.
        </p>

        <Link to="/projects" className="btn">
          View All Projects
        </Link>
      </section>

      <section className="cta">
        <h2>Let's Create Something Beautiful</h2>

        <p>
          Have a project in mind?
          We'd love to hear from you.
        </p>

        <Link to="/contact" className="btn light-btn">
          Contact AHF Furniture
        </Link>
>>>>>>> 3ab5d83024020cb812286478a9e4688c5161c07c
      </section>
    </>
  );
}
<<<<<<< HEAD
=======

export default Home;
>>>>>>> 3ab5d83024020cb812286478a9e4688c5161c07c
