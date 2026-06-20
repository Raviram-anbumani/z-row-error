import "./About.css";
import Reveal from "../Reveal/Reveal";
import aboutImage from "../../assets/about/about-band.jpg";

function About() {

  return (
    <Reveal>
    <section id="about" className="about-section">

      <div className="about-container">

        <div className="about-content">

          <span className="about-tag">
            ABOUT THE BAND
          </span>

          <h2>
            Music. Energy. Experience.
          </h2>

          <p>
            Z_row Error is a Chennai-based live music band
            specializing in fusion arrangements, multilingual
            performances and engaging live entertainment for
            corporate events, weddings, cultural festivals
            and public concerts.
          </p>

          <p>
            With a focus on musical excellence, stage presence
            and audience engagement, we create experiences
            that leave a lasting impression long after the
            final note is played.
          </p>

          <div className="about-highlights">

            <div className="highlight-box">
              <h3>Fusion</h3>
            </div>

            <div className="highlight-box">
              <h3>Multilingual</h3>
            </div>

            <div className="highlight-box">
              <h3>Live Entertainment</h3>
            </div>

          </div>

        </div>

        <div className="about-image">

          <img
            src={aboutImage}
            alt="Z_row Error"
          />

        </div>

      </div>

    </section>
    </Reveal>
  );
}

export default About;