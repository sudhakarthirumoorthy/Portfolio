
// Contact Logos
import { useState } from "react";
import "./Contact.css";

import gmailLogo from "../assets/contact/gmail-svgrepo-com.svg";
import mapsLogo from "../assets/contact/google-maps-svgrepo-com.svg";
import linkedinLogo from "../assets/contact/linkedin-svgrepo-com.svg";
import githubLogo from "../assets/contact/github-svgrepo-com.svg";
function Contact() {

  // Your Email Address

  const email = "sudhakarthirumoorthy4@gmail.com";

  // Form State

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  // Contact Information

  const contactData = [
    {
      id: 1,
      logo: gmailLogo,
      title: "Gmail",
      value: email,
      link: `mailto:${email}`
    },

    {
      id: 2,
      logo: mapsLogo,
      title: "Location",
      value: "Coimbatore, Tamil Nadu, India",
      link: "https://www.google.com/maps/search/?api=1&query=Coimbatore"
    },

    {
      id: 3,
      logo: linkedinLogo,
      title: "LinkedIn",
      value: "Connect with me",
      link: "https://www.linkedin.com/in/sudhakarthiru4"
    },

    {
      id: 4,
      logo: githubLogo,
      title: "GitHub",
      value: "Explore my repositories",
      link: "https://github.com/sudhakarthirumoorthy"
    }
  ];

  // Handle Input Changes

  function handleChange(event) {

    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

    setStatus("");

  }

  // Handle Form Submission

  function handleSubmit(event) {

    event.preventDefault();

    if (email === "sudhakarthirumoorthy4@gmail.com") {
      setStatus("Please configure your contact email first.");
      return;
    }

    const subject = encodeURIComponent(
      formData.subject
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      `Message:\n${formData.message}`
    );

    window.location.href =
      `mailto:${email}?subject=${subject}&body=${body}`;

    setStatus(
      "Complete and send your message in your email application."
    );

  }

  return (

    <section id="contact" className="contact-section">

      <div className="container">

        {/* Section Heading */}

        <div className="section-heading mb-5">

          <p className="section-label">
            07 / CONTACT
          </p>

          <h2 className="section-title">
            Let's build something <span>together.</span>
          </h2>

        </div>

        {/* Contact Layout */}

        <div className="contact-wrapper">

          <div className="row g-5 align-items-start">

            {/* Left Side - Contact Information */}

            <div className="col-lg-5">

              <div className="contact-information">

                {/* Availability */}

                <div className="contact-availability">

                  <span className="availability-dot"></span>

                  Available for opportunities

                </div>

                <h3 className="contact-heading">
                  Get in touch.
                </h3>

                <p className="contact-description">
                  Have a project in mind, an exciting
                  opportunity, or just want to say hello?
                  I'd love to hear from you.
                </p>

                {/* Contact Cards */}

                <div className="contact-list">

                  {contactData.map((contact) => (

                    <a
                      className="contact-item"
                      key={contact.id}
                      href={contact.link}
                      target={
                        contact.link.startsWith("https")
                          ? "_blank"
                          : undefined
                      }
                      rel="noopener noreferrer"
                    >

                      {/* Original Brand Logo */}

                      <div className="contact-icon">

                        <img
                          src={contact.logo}
                          alt=""
                          loading="lazy"
                        />

                      </div>

                      {/* Contact Details */}

                      <div className="contact-details">

                        <p>{contact.title}</p>

                        <span>{contact.value}</span>

                      </div>

                      {/* Arrow Icon */}

                      <i
                        className="bi bi-arrow-up-right contact-arrow"
                        aria-hidden="true"
                      ></i>

                    </a>

                  ))}

                </div>

              </div>

            </div>

            {/* Right Side - Contact Form */}

            <div className="col-lg-7">

              <div className="contact-form-card">

                <h3 className="contact-form-title">
                  Send a message
                </h3>

                <p className="contact-form-subtitle">
                  Fill out the form below to get in touch.
                </p>

                <form onSubmit={handleSubmit}>

                  {/* Name and Email */}

                  <div className="row g-3">

                    <div className="col-md-6">

                      <div className="contact-form-group">

                        <label htmlFor="contact-name">
                          Your Name
                        </label>

                        <input
                          type="text"
                          id="contact-name"
                          name="name"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={handleChange}
                          autoComplete="name"
                          required
                        />

                      </div>

                    </div>

                    <div className="col-md-6">

                      <div className="contact-form-group">

                        <label htmlFor="contact-email">
                          Email Address
                        </label>

                        <input
                          type="email"
                          id="contact-email"
                          name="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          autoComplete="email"
                          required
                        />

                      </div>

                    </div>

                  </div>

                  {/* Subject */}

                  <div className="contact-form-group">

                    <label htmlFor="contact-subject">
                      Subject
                    </label>

                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      placeholder="Project opportunity"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* Message */}

                  <div className="contact-form-group">

                    <label htmlFor="contact-message">
                      Your Message
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      rows="5"
                      placeholder="Tell me about your project..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>

                  </div>

                  {/* Submit Button */}

                  <button
                    type="submit"
                    className="contact-submit"
                  >

                    Send Message

                    <i className="bi bi-send"></i>

                  </button>

                  {/* Form Status */}

                  {status && (

                    <p
                      className="contact-status"
                      role="status"
                    >
                      {status}
                    </p>

                  )}

                </form>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

export default Contact;
