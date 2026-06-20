import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaPlay } from "react-icons/fa";

import "./Hero.css";

import logo from "../../assets/logo/zrow-error-logo.png";

import hero1 from "../../assets/hero/hero1.jpg";
import hero2 from "../../assets/hero/hero2.jpg";
import hero3 from "../../assets/hero/hero3.jpg";
import hero4 from "../../assets/hero/hero4.jpg";

function Hero() {

  const slides = [
    hero1,
    hero2,
    hero3,
    hero4
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentSlide(
        prev => (prev + 1) % slides.length
      );

    }, 6000);

    return () => clearInterval(interval);

  }, []);

  return (

    <section id="hero" className="hero">

      {slides.map((image, index) => (

        <div
          key={index}
          className={`hero-slide ${
            index === currentSlide
              ? "active"
              : ""
          }`}
          style={{
            backgroundImage: `url(${image})`
          }}
        />

      ))}

      <div className="hero-overlay" />

      <div className="hero-glow" />

      <div className="hero-content">

        <motion.img
          src={logo}
          alt="Z_row Error"
          className="hero-logo"
          initial={{
            opacity: 0,
            y: -25,
            scale: 0.95
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1
          }}
          transition={{
            duration: 1.8,
            ease: [0.22, 1, 0.36, 1]
          }}
        />

        <motion.h1
          className="hero-title"
          initial={{
            opacity: 0,
            y: 50,
            scale: 0.96
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1
          }}
          transition={{
            duration: 1.8,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          Where Music Meets <span>Moments</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1.8,
            delay: 0.4,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          Crafting unforgettable live experiences for weddings,
          corporates, concerts, cultural festivals and celebrations.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1.8,
            delay: 0.6,
            ease: [0.22, 1, 0.36, 1]
          }}
        >

          <a
            href="#contact"
            className="book-btn"
          >
            Book Now
          </a>

          <a
            href="#videos"
            className="watch-btn"
          >
            <FaPlay />
            Watch Performances
          </a>

        </motion.div>

        <div className="hero-indicators">

          {slides.map((_, index) => (

            <button
              key={index}
              onClick={() =>
                setCurrentSlide(index)
              }
              className={
                currentSlide === index
                  ? "active-dot"
                  : ""
              }
            />

          ))}

        </div>

      </div>

    </section>

  );
}

export default Hero;