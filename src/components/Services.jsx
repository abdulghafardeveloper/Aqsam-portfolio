import {
  Store,
  Rocket,
  Tag,
  Gauge,
  Search,
  LifeBuoy,
} from "lucide-react";

const services = [
  {
    icon: Store,
    title: "Premium Shopify Stores Setup",
    desc: "End-to-end Shopify store setup including domain, payment gateways, and shipping configurations.",
  },
  {
    icon: Rocket,
    title: "Dropshipping Store Design",
    desc: "Custom store designs tailored for dropshipping businesses, featuring high-converting product layouts.",
  },
  {
    icon: Tag,
    title: "White & Private Label Brands",
    desc: "Build and launch white label and private label stores with unique branding and product offerings.",
  },
  {
    icon: Gauge,
    title: "Mobile & Speed Optimization",
    desc: "Optimize your store's performance, speed, and conversion rates through data-driven improvements.",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    desc: "Implement SEO best practices to improve your store's visibility and organic traffic.",
  },
  {
    icon: LifeBuoy,
    title: "Ongoing Support & Guidance",
    desc: "Provide continuous support and expert guidance to ensure your store's success and growth.",
  },
];

function Services() {
  return (
    <section id="services" className="section-alt">
      <div className="container">
        <h2 className="section-title">Services Offered</h2>
        <p className="section-subtitle text-center">Specialized Shopify Solutions</p>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.title} className="service-card">
              <div className="icon-box">
                <service.icon />
              </div>

              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;