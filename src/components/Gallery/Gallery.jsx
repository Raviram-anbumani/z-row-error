import "./Gallery.css";
import Reveal from "../Reveal/Reveal";
import img1 from "../../assets/gallery/gallery1.jpg";
import img2 from "../../assets/gallery/gallery2.jpg";
import img3 from "../../assets/gallery/gallery3.jpg";
import img4 from "../../assets/gallery/gallery4.jpg";
import img5 from "../../assets/gallery/gallery5.jpg";
import img6 from "../../assets/gallery/gallery6.jpg";

function Gallery() {

  const galleryItems = [
    {
      image: img1,
      title: "Stage Performances"
    },
    {
      image: img2,
      title: "Wedding Gigs"
    },
    {
      image: img3,
      title: "Jam Sessions"
    },
    {
      image: img4,
      title: "Cultural Festival"
    },
    {
      image: img5,
      title: "Live Covers"
    },
    {
      image: img6,
      title: "Where Music meets Moments"
    }
  ];

  return (
    <Reveal>
    <section id="gallery" className="gallery-section">

      <div className="gallery-header">

        <span>GALLERY</span>

        <h2>
          Moments From The Stage
        </h2>

        <p>
          A glimpse into the performances,
          audiences and experiences that define
          Z_row Error.
        </p>

      </div>

      <div className="gallery-grid">

        {galleryItems.map((item, index) => (

          <div
            className={`gallery-item item-${index + 1}`}
            key={index}
          >

            <img
              src={item.image}
              alt={item.title}
            />

            <div className="gallery-overlay">

              <h3>{item.title}</h3>

            </div>

          </div>

        ))}

      </div>

    </section>
    </Reveal>
  );
}

export default Gallery;