import { useEffect, useState } from "react";
import AOS from "aos";
import aqsamImage from "../assets/aqsam.jpeg";

function Counter({ end, suffix = "", decimal = false }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 30);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        start = end;
        clearInterval(timer);
      }

      setCount(start);
    }, 30);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <>
      {decimal ? count.toFixed(1) : Math.floor(count)}
      {suffix}
    </>
  );
}

function About() {
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">
          About Me
        </h2>

        <div className="about-grid">
          <div className="avatar-wrap" data-aos="zoom-in" data-aos-delay="150">
            <img src={aqsamImage} alt="Aqsam Javed" />
          </div>

          <div className="about-content" data-aos="fade-left" data-aos-delay="250">
            <h3>Aqsam Javed</h3>

            <p className="small">
              Shopify Expert | Store Designer | Shopify Developer
            </p>

            <p>
              Professional Shopify Expert with 1.5+ years of experience building
              modern, high-converting Shopify stores for businesses worldwide.
            </p>

            <p>
              Successfully helped 50+ clients launch and grow dropshipping,
              white-label, and private-label e-commerce brands.
            </p>

            <p>
              Specialized in Shopify store design, theme customization,
              conversion-focused layouts, and mobile-responsive user experiences.
            </p>

            <p>
              My focus is creating fast, SEO-friendly Shopify stores that drive
              traffic, increase conversions, and help brands scale.
            </p>

            <div className="stats">
              <div className="stat-card" data-aos="fade-up" data-aos-delay="350">
                <strong>
                  <Counter end={1.5} suffix="+" decimal />
                </strong>
                <span>Years Experience</span>
              </div>

              <div className="stat-card" data-aos="fade-up" data-aos-delay="450">
                <strong>
                  <Counter end={50} suffix="+" />
                </strong>
                <span>Projects Completed</span>
              </div>

              <div className="stat-card" data-aos="fade-up" data-aos-delay="550">
                <strong>
                  <Counter end={100} suffix="%" />
                </strong>
                <span>Client Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;