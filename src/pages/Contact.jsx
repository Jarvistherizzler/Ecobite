import { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to a server
    console.log('Form submitted:', formData);
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1 className="fade-in-up">Get in Touch</h1>
          <p className="contact-subtitle fade-in-up">
            We'd love to hear from you! Let's start a conversation.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info">
              <h2>Contact Information</h2>
              <p className="info-intro">
                Have questions about EcoBite? Want to place a bulk order?
                Or just want to learn more about our mission? We're here to help!
              </p>

              <div className="info-items">
                <div className="info-item">
                  <div className="info-icon">📧</div>
                  <div className="info-text">
                    <h3>Email</h3>
                    <a href="mailto:hello@ecobite.com">hello@ecobite.com</a>
                    <a href="mailto:orders@ecobite.com">orders@ecobite.com</a>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">📱</div>
                  <div className="info-text">
                    <h3>Phone</h3>
                    <p>+1 (555) 123-4567</p>
                    <p className="info-note">Mon-Fri, 9am-5pm EST</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">📍</div>
                  <div className="info-text">
                    <h3>Address</h3>
                    <p>123 Green Innovation Hub</p>
                    <p>Eco City, EC 12345</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">🌐</div>
                  <div className="info-text">
                    <h3>Social Media</h3>
                    <div className="social-links">
                      <a href="#" aria-label="Facebook">Facebook</a>
                      <a href="#" aria-label="Instagram">Instagram</a>
                      <a href="#" aria-label="Twitter">Twitter</a>
                      <a href="#" aria-label="LinkedIn">LinkedIn</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <div className="card">
                <h2>Send Us a Message</h2>
                {submitted ? (
                  <div className="success-message">
                    <div className="success-icon">✓</div>
                    <h3>Thank you for reaching out!</h3>
                    <p>We'll get back to you as soon as possible.</p>
                  </div>
                ) : (
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label htmlFor="name">Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="subject">Subject *</label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="bulk">Bulk Order</option>
                        <option value="partnership">Partnership Opportunity</option>
                        <option value="feedback">Feedback</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="message">Message *</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="6"
                        placeholder="Tell us more about your inquiry..."
                      ></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary">
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Inquiries */}
      <section className="business-section">
        <div className="container">
          <div className="section-title">
            <h2>Business Inquiries</h2>
            <p>Interested in partnering with EcoBite?</p>
          </div>

          <div className="business-grid">
            <div className="business-card card">
              <div className="business-icon">🏢</div>
              <h3>Wholesale Orders</h3>
              <p>
                Looking to stock EcoBite in your restaurant, cafe, or store?
                Contact us for wholesale pricing and partnership opportunities.
              </p>
            </div>

            <div className="business-card card">
              <div className="business-icon">🤝</div>
              <h3>Partnerships</h3>
              <p>
                Interested in collaborating? We're always looking for partners
                who share our vision for a sustainable future.
              </p>
            </div>

            <div className="business-card card">
              <div className="business-icon">🎓</div>
              <h3>Educational Programs</h3>
              <p>
                Schools and institutions: Learn about our educational programs
                and workshops on sustainability and innovation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
