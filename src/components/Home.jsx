import { useEffect } from "react";
import AOS from "aos";

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <section id="home" className="home-section">
      <div className="container">
        <div className="home-content" data-aos="fade-up">
          <h1>Aqsam</h1>

          <h2>Shopify Expert</h2>

          <p className="home-tagline">
            "Designing Stores That Drive Real Revenue."
          </p>

          <div className="home-buttons" data-aos="fade-up" data-aos-delay="200">
           

            <a href="#contact" className="btn-outline-custom">
              Hire Me
            </a>
          </div>

          <div className="portfolio-box" data-aos="fade-right" data-aos-delay="350">
            <h3>AqsamEcom – Our Portfolio</h3>
            <p>
              "We’ve built multiple high-quality Shopify stores for both local
              and international clients."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;