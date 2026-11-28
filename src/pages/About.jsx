import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">THE PEOPLE & PURPOSE</p>
        <h1>
          Designed with purpose.
          <br />
          <em>Made with care.</em>
        </h1>
        <p>
          Get to know the thinking and craftsmanship behind AHF Furniture.
        </p>
      </section>

      <section className="about-story section-wrap">
        <div className="about-photo">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1100"
            alt="Carefully designed interior"
          />
        </div>

        <div className="about-text">
          <p className="eyebrow">OUR STORY</p>
          <h2>
            We believe every space deserves <em>the right fit.</em>
          </h2>

          <p>
            AHF Furniture creates furniture solutions for residential and
            commercial spaces. We care about the way a piece looks, how it
            functions and how well it belongs in the space around it.
          </p>

          <p>
            Our approach is built on quality, trust and craftsmanship—working
            closely with customers to understand what they need and deliver
            with care.
          </p>

          <Link to="/contact" className="text-link">
            Let's talk about your space ↗
          </Link>
        </div>
      </section>

      <section className="values-section">
        <p className="eyebrow">WHAT GUIDES US</p>
        <h2>Our values, in every detail.</h2>

        <div className="values-grid">
          <article>
            <span>01</span>
            <h3>Quality first</h3>
            <p>
              We value careful material choices and workmanship that stands up
              to everyday use.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Thoughtful design</h3>
            <p>
              We focus on furniture that balances appearance, comfort and
              practical function.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Trust & care</h3>
            <p>
              We believe clear communication and customer satisfaction matter
              at every step.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}