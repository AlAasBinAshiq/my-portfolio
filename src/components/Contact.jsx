import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-overlay">
        <div className="contact-card">
          <h1 className="contact-title">Get in Touch</h1>
          <p className="contact-subtitle">Feel free to reach out for collaborations or inquiries</p>
          <div className="contact-form">
            <form>
              <input type="text" placeholder="Your Name" className="form-input" />
              <input type="email" placeholder="Your Email" className="form-input" />
              <textarea placeholder="Your Message" className="form-textarea"></textarea>
              <button type="submit" className="btn-submit">Send Message</button>
            </form>
          </div>
          <div className="contact-details">
            <h3 className="details-title">Contact Info</h3>
            <p className="details-text">Email: abbasialaas@gmail.com</p>
            <p className="details-text">Phone: 0315 5925787</p>
          </div>
          <div className="social-links">
            <a href="#" className="social-link">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="#" className="social-link">
              <i className="fab fa-github"></i>
            </a>
           
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;