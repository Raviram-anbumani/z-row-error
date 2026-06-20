import "./Footer.css";

import logo from "../../assets/logo/zrow-error-logo.png";

import {
  FaInstagram,
  FaYoutube,
  FaFacebookF,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt
} from "react-icons/fa";

function Footer() {

  return (

    <footer className="footer">

      <div className="footer-top">

        <div className="footer-brand">

          <img
            src={logo}
            alt="Z_row Error"
          />

          <p>
            Crafting unforgettable live experiences
            for weddings, corporate events, cultural
            festivals and concerts.
          </p>

        </div>

        <div className="footer-links">

          <h4>Quick Links</h4>

          <a href="#">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#videos">Videos</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>

        </div>

        <div className="footer-contact">

          <h4>Contact</h4>

          <div>
            <FaPhoneAlt />
            <a href="tel:7604945782">
              +91 7604945782
            </a>
          </div>

          <div>
            <FaPhoneAlt />
            <a href="tel:9841157411">
              +91 9841157411
            </a>
          </div>

          <div>
            <FaEnvelope />
            <a href="mailto:zrowerror@gmail.com">
              zrowerror@gmail.com
            </a>
          </div>

          <div>
            <FaMapMarkerAlt />
            <span>Chennai, Tamil Nadu</span>
          </div>

        </div>

        <div className="footer-social">

          <h4>Follow Us</h4>

          <div className="social-icons">

            <a
              href="https://instagram.com/z_rowerror"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.youtube.com/@Z_rowError"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube />
            </a>

          </div>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 Z_row Error. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;