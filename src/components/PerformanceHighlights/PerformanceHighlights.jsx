import "./PerformanceHighlights.css";
import Reveal from "../Reveal/Reveal";
import fusionImg from "../../assets/performance/fusion.jpg";
import liveImg from "../../assets/performance/live-stage.jpg";
import multilingualImg from "../../assets/performance/multilingual.jpg";

function PerformanceHighlights() {

  const sections = [
    {
      title: "Fusion Arrangements",
      description:
        "Contemporary arrangements that blend diverse musical styles into fresh and engaging live performances.",
      image: fusionImg
    },
    {
      title: "Live Stage Performances",
      description:
        "High-energy performances designed to connect with audiences and create a vibrant atmosphere for every event.",
      image: liveImg
    },
    {
      title: "Multilingual Repertoire",
      description:
        "A versatile repertoire spanning Tamil, Hindi and English music to engage audiences across cultures and generations.",
      image: multilingualImg
    }
  ];

  return (
<Reveal>
    <section className="performance-section">

      <div className="performance-header">

        <span>OUR SPECIALITY</span>

        <h2>
          What We Bring To The Stage
        </h2>

        <p>
          Dynamic performances crafted to engage audiences,
          elevate events and create memorable experiences.
        </p>

      </div>

      <div className="performance-container">

        {sections.map((item, index) => (

          <div
            className={`performance-row ${
              index % 2 === 1 ? "reverse" : ""
            }`}
            key={index}
          >

            <div className="performance-image">

              <img
                src={item.image}
                alt={item.title}
              />

            </div>

            <div className="performance-content">

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          </div>

        ))}

      </div>

    </section>
    </Reveal>

  );
}

export default PerformanceHighlights;