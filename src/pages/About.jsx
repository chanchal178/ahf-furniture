<<<<<<< HEAD
import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">THE PEOPLE & PURPOSE</p><h1>Designed with purpose.<br /><em>Made with care.</em></h1>
        <p>Get to know the thinking and craftsmanship behind AHF Furniture.</p>
      </section>
      <section className="about-story section-wrap">
        <div className="about-photo"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1100" alt="Carefully designed interior" /></div>
        <div className="about-text">
          <p className="eyebrow">OUR STORY</p><h2>We believe every space deserves <em>the right fit.</em></h2>
          <p>AHF Furniture creates furniture solutions for residential and commercial spaces. We care about the way a piece looks, how it functions and how well it belongs in the space around it.</p>
          <p>Our approach is built on quality, trust and craftsmanship—working closely with customers to understand what they need and deliver with care.</p>
          <Link to="/contact" className="text-link">Let's talk about your space ↗</Link>
        </div>
      </section>
      <section className="values-section">
        <p className="eyebrow">WHAT GUIDES US</p><h2>Our values, in every detail.</h2>
        <div className="values-grid">
          <article><span>01</span><h3>Quality first</h3><p>We value careful material choices and workmanship that stands up to everyday use.</p></article>
          <article><span>02</span><h3>Thoughtful design</h3><p>We focus on furniture that balances appearance, comfort and practical function.</p></article>
          <article><span>03</span><h3>Trust & care</h3><p>We believe clear communication and customer satisfaction matter at every step.</p></article>
        </div>
      </section>
    </>
  );
}
=======

function About() {
  return (
    <section className="page-section">

      <p className="eyebrow">ABOUT AHF FURNITURE</p>

      <h1>Our Story</h1>

      <p className="description">
        Welcome to AHF Furniture.

        We are passionate about creating beautiful,
        comfortable and functional spaces.

        Our business is built on quality, trust
        and craftsmanship.
      </p>

      <div className="about-grid">

        <div>
          <h2>Who We Are</h2>

          <p>
            AHF Furniture is dedicated to providing
            quality furniture solutions for residential
            and commercial spaces.
          </p>
        </div>

        <div>
          <h2>Our Mission</h2>

          <p>
            Our mission is to deliver exceptional quality,
            elegant designs and customer satisfaction.
          </p>
        </div>

        <div>
          <h2>Our Vision</h2>

          <p>
            Our vision is to build lasting relationships
            with customers through quality,
            reliability and innovation.
          </p>
        </div>

      </div>

    </section>
  );
}

export default About;
>>>>>>> 3ab5d83024020cb812286478a9e4688c5161c07c
