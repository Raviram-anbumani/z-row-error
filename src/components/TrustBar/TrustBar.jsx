import "./TrustBar.css";
import Reveal from "../Reveal/Reveal";

import corporateImage from "../../assets/events/corporate.jpg";
import weddingImage from "../../assets/events/wedding.jpg";
import festivalImage from "../../assets/events/festival.jpg";
import concertImage from "../../assets/events/concert.jpg";
import privateImage from "../../assets/events/private.jpg";
import jamImage from "../../assets/events/jam.jpg";

function TrustBar() {

  const events = [
    {
      title: "Corporate Events",
      description:
        "Professional live entertainment for conferences, launches and annual gatherings.",
      image: corporateImage
    },

    {
      title: "Public Concerts",
      description:
        "Dynamic stage performances designed for large audiences and unforgettable nights.",
      image: concertImage
    },

    {
      title: "Cultural Festivals",
      description:
        "High-energy performances tailored for cultural programs and college festivals.",
      image: festivalImage
    },

    {
      title: "Wedding Celebrations",
      description:
        "Memorable live music experiences for receptions, sangeet nights and weddings.",
      image: weddingImage
    },

    {
      title: "Private Events",
      description:
        "Customized live music experiences for parties and special occasions.",
      image: privateImage
    },

    {
      title: "Jam Sessions",
      description:
        "Collaborative jam sessions where our musicians create unforgettable musical moments.",
      image: jamImage
    }
  ];

  return (
    <Reveal>
      <section
        id="services"
        className="trustbar"
      >

        <div className="trustbar-container">

          <div className="trustbar-header">

            <span className="section-tag">
              PERFORMING AT
            </span>

            <h2>
              Events We Bring To Life
            </h2>

            <p>
              Delivering premium live music experiences
              across a wide range of events, tailored to
              engage audiences and elevate every occasion.
            </p>

          </div>

          <div className="events-grid">

            {events.map((event, index) => (

              <div
                key={index}
                className="event-tile"
                style={{
                  backgroundImage: `url(${event.image})`
                }}
              >

                <div className="event-overlay" />

                <div className="event-content">

                  <h3>
                    {event.title}
                  </h3>

                  <p>
                    {event.description}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>
    </Reveal>
  );
}

export default TrustBar;