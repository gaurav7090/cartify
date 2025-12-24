import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully! We'll contact you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="page contact-page">
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div className="contact-container">
        {/* Left Side - Contact Info */}
        <div className="contact-info-section">
          <div className="contact-info-card">
            <h3>📧 Email</h3>
            <p>support@ecommerce.com</p>
            <p className="contact-note">We reply within 24 hours</p>
          </div>

          <div className="contact-info-card">
            <h3>📞 Phone</h3>
            <p>+91 98765 43210</p>
            <p className="contact-note">Mon-Fri, 9AM-6PM</p>
          </div>

          <div className="contact-info-card">
            <h3>📍 Address</h3>
            <p>
              2nd Floor, Tech Park,<br />
              New Delhi, India - 110001
            </p>
            <p className="contact-note">Visit our store</p>
          </div>

          <div className="contact-social">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <span className="social-icon">📘</span>
              <span className="social-icon">🐦</span>
              <span className="social-icon">📷</span>
              <span className="social-icon">💼</span>
            </div>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="contact-form-section">
          <div className="contact-form-card">
            <h3>Send us a Message</h3>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;