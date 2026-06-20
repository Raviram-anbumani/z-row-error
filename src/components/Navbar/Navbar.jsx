import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

import "./Navbar.css";

import logo from "../../assets/logo/zrow-error-logo.png";

function Navbar() {

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {

  const sections = [
    "hero",
    "about",
    "services",
    "videos",
    "gallery",
    "contact"
  ];

  const handleActiveSection = () => {

    let current = "hero";

    sections.forEach((sectionId) => {

        const section =
            document.getElementById(sectionId);

        if (!section) return;

        const rect =
            section.getBoundingClientRect();

        if (
            rect.top <= 150 &&
            rect.bottom >= 150
        ) {
            current = sectionId;
        }

    });

    setActiveSection(current);
  };

  window.addEventListener(
    "scroll",
    handleActiveSection
  );

  return () =>
    window.removeEventListener(
      "scroll",
      handleActiveSection
    );

}, []);

  return (
    <>

      <nav
        className={
          scrolled
            ? "navbar navbar-scrolled"
            : "navbar"
        }
      >

        <div className="navbar-logo">

          <img
            src={logo}
            alt="Z_row Error"
          />

        </div>

        <ul className="navbar-links">

            <li>
                <a
                href="#hero"
                className={
                    activeSection === "hero"
                    ? "active-link"
                    : ""
                }
                >
                Home
                </a>
            </li>

            <li>
                <a
                href="#services"
                className={
                    activeSection === "services"
                    ? "active-link"
                    : ""
                }
                >
                Services
                </a>
            </li>

            <li>
                <a
                href="#videos"
                className={
                    activeSection === "videos"
                    ? "active-link"
                    : ""
                }
                >
                Videos
                </a>
            </li>

            <li>
                <a
                href="#gallery"
                className={
                    activeSection === "gallery"
                    ? "active-link"
                    : ""
                }
                >
                Gallery
                </a>
            </li>

            <li>
                <a
                href="#about"
                className={
                    activeSection === "about"
                    ? "active-link"
                    : ""
                }
                >
                About
                </a>
            </li>

            <li>
                <a
                href="#contact"
                className={
                    activeSection === "contact"
                    ? "active-link"
                    : ""
                }
                >
                Contact
                </a>
            </li>

            </ul>

        <div className="navbar-actions">

          <a
            href="https://wa.me/917604945782"
            target="_blank"
            rel="noreferrer"
            className="whatsapp-button"
          >
            Let's Connect
          </a>

        </div>

        <button
          className="menu-toggle"
          onClick={() =>
            setMenuOpen(true)
          }
        >
          <FaBars />
        </button>

      </nav>

      <div
        className={
          menuOpen
            ? "mobile-menu active"
            : "mobile-menu"
        }
      >

        <button
          className="close-menu"
          onClick={closeMenu}
        >
          <FaTimes />
        </button>

        <a href="#hero" onClick={closeMenu}>
          Home
        </a>

        <a href="#about" onClick={closeMenu}>
          About
        </a>

        <a href="#services" onClick={closeMenu}>
          Services
        </a>

        <a href="#videos" onClick={closeMenu}>
          Videos
        </a>

        <a href="#gallery" onClick={closeMenu}>
          Gallery
        </a>

        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>

        <a
          href="https://wa.me/917604945782"
          target="_blank"
          rel="noreferrer"
          className="mobile-book-btn"
        >
          Let's Connect
        </a>

      </div>

    </>
  );
}

export default Navbar;