import "./Booking.css";
import Select from "react-select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Reveal from "../Reveal/Reveal";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaInstagram,
  FaMapMarkerAlt
} from "react-icons/fa";

function Booking() {

  const [selectedDate, setSelectedDate] = useState(null);

  const [selectedEvent, setSelectedEvent] = useState(null);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    event_type: "",
    message: ""
  });

  const eventOptions = [
    { value: "corporate", label: "Corporate Event" },
    { value: "wedding", label: "Wedding Celebration" },
    { value: "festival", label: "Cultural Festival" },
    { value: "concert", label: "Public Concert" },
    { value: "private", label: "Private Event" },
    { value: "other", label: "Other" }
  ];

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!formData.event_type) {

      toast.error("Please select an Event Type");
      return;

    }

    if (!selectedDate) {

      toast.error("Please select an Event Date");
      return;

    }

    setLoading(true);

    const templateParams = {

      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      event_type: formData.event_type,

      event_date: selectedDate
        ? selectedDate.toLocaleDateString("en-GB")
        : "",

      message: formData.message

    };

    emailjs
      .send(
        "service_aops2ik",
        "template_709zgvh",
        templateParams,
        "ByT4--RXCTzZ4bt4z"
      )
      .then(() => {

        return emailjs.send(
          "service_aops2ik",
          "template_pqyudbe",
          templateParams,
          "ByT4--RXCTzZ4bt4z"
        );

      })
      .then(() => {

        toast.success(
          "Enquiry received! Check your email for confirmation."
        );

        setFormData({
          name: "",
          phone: "",
          email: "",
          event_type: "",
          message: ""
        });

        setSelectedDate(null);
        setSelectedEvent(null);
        setLoading(false);

      })
      .catch((error) => {

        console.error(error);

        setLoading(false);

        toast.error(
          "Something went wrong. Please try again."
        );

      });

  };

  return (
    <Reveal>

      <section
        id="contact"
        className="booking-section"
      >

        <div className="booking-container">

          <div className="booking-info">

            <span className="booking-tag">
              BOOKINGS & ENQUIRIES
            </span>

            <h2>
              Let's Create An
              <br />
              Unforgettable Event
            </h2>

            <p>
              Tell us about your event and we'll
              get back to you with a customized
              live music experience.
            </p>

            <div className="contact-list">

              <div className="contact-item">
                <FaPhoneAlt />
                <span>
                  <a href="tel:7604945782">
                    7604945782
                  </a>

                  {" / "}

                  <a href="tel:9841157411">
                    9841157411
                  </a>
                </span>
              </div>

              <div className="contact-item">
                <FaEnvelope />
                <a href="mailto:zrowerror@gmail.com">
                  zrowerror@gmail.com
                </a>
              </div>

              <div className="contact-item">
                <FaInstagram />
                <a
                  href="https://instagram.com/z_rowerror"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @z_rowerror
                </a>
              </div>

              <div className="contact-item">
                <FaMapMarkerAlt />
                <span>
                  Chennai, Tamil Nadu
                </span>
              </div>

            </div>

          </div>

          <div className="booking-form-card">

            <form onSubmit={handleSubmit}>

              <div className="input-group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="input-group">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    if (value.length <= 10) {
                      setFormData({
                        ...formData,
                        phone: value
                      });
                    }
                  }}
                  placeholder="Phone Number"
                  required
                />
              </div>

              <div className="input-group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                />
              </div>

              <div className="input-group">

                <Select
                  options={eventOptions}
                  value={selectedEvent}
                  placeholder="Select Event Type"
                  className="custom-select"
                  classNamePrefix="select"
                  components={{
                    IndicatorSeparator: () => null
                  }}
                  onChange={(option) => {

                    setSelectedEvent(option);

                    setFormData({
                      ...formData,
                      event_type: option.label
                    });

                  }}
                />
              </div>

              <div className="input-group">

                <DatePicker
                  selected={selectedDate}
                  onChange={(date) =>
                    setSelectedDate(date)
                  }
                  placeholderText="Select Event Date"
                  className="custom-datepicker"
                  dateFormat="dd/MM/yyyy"
                  minDate={new Date()}
                  onKeyDown={(e) => e.preventDefault()}
                />
              </div>

              <div className="input-group">

                <textarea
                  rows="5"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your event..."
                ></textarea>

              </div>

              <button
                type="submit"
                className="booking-btn"
                disabled={loading}
              >
                {
                  loading
                    ? "Sending..."
                    : "Request Consultation"
                }
              </button>
            </form>

          </div>

        </div>

      </section>

    </Reveal>
  );
}

export default Booking;