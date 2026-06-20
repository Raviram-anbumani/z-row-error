import "./Testimonials.css";
import Reveal from "../Reveal/Reveal";

const testimonials = [
  {
    initials: "PR",
    name: "Priya R.",
    role: "Wedding Client",
    review:
      "Z_row Error brought incredible energy to our wedding. Guests were on the dance floor all evening."
  },
  {
    initials: "AK",
    name: "Arun K.",
    role: "Corporate Event",
    review:
      "Professional, punctual and highly engaging. The perfect choice for our annual corporate gathering."
  },
  {
    initials: "SR",
    name: "Sneha R.",
    role: "Festival Organizer",
    review:
      "Their multilingual performance connected with every audience member and created an amazing atmosphere."
  },
  {
    initials: "KS",
    name: "Karthik S.",
    role: "Private Event",
    review:
      "Fantastic musicianship and stage presence. Everyone kept asking where we found this band."
  },
  {
    initials: "VK",
    name: "Vignesh K.",
    role: "Concert Audience",
    review:
      "A unique fusion of styles that kept the audience entertained from start to finish."
  }
];

function Testimonials() {
  return (
    <Reveal>
      <section
        id="testimonials"
        className="testimonials-section"
      >
        <div className="testimonials-header">

          <span className="testimonials-tag">
            TESTIMONIALS
          </span>

          <h2>
            What Our Audience Says
          </h2>

          <p>
            Memorable performances. Lasting impressions.
          </p>

        </div>

        <div className="marquee">

          <div className="marquee-track">

            {[...testimonials, ...testimonials].map(
              (item, index) => (
                <div
                  className="testimonial-item"
                  key={index}
                >
                  <div className="testimonial-user">
                    <div className="avatar-placeholder">
                        {item.initials}
                    </div>

                    <div>

                        <h4>{item.name}</h4>

                        <span>{item.role}</span>

                    </div>

                    </div>
                    <p>
                    "{item.review}"
                    </p>
                </div>
              )
            )}

          </div>

        </div>

        <div className="review-cta">

            <h3>
                Share Your Z_row Error Experience
            </h3>

            <p>
                Your feedback helps us improve and helps
                future clients discover our live performances.
            </p>

            <a
                href="#"
                className="review-btn"
            >
                Leave A Google Review
            </a>

        </div>

      </section>
    </Reveal>
  );
}

export default Testimonials;