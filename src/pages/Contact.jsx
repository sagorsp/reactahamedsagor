import React from 'react';

function Contact() {
  return (
    <section id="contact-page">
      <div className="container">
        <h2>Let's Talk</h2>
        <p className="contact-subtitle">Have a project in mind or just want to say hi? My inbox is always open.</p>

        <div className="contact-wrapper">
          {/* Form */}
          <form 
            action="https://formspree.io/f/xdkporan"
            method="POST" 
            className="contact-form"
          >
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="6" required></textarea>
            </div>
            <button type="submit" className="cta-button form-submit-btn">Send Message</button>
          </form>

          {/* Contact Info */}
          <div className="contact-info">
            <h3>Contact Info</h3>
            <p>Feel free to reach out via email or connect with me on social media.</p>
            
            <div className="info-item">
              <i className="fas fa-envelope"></i>
              <a href="mailto:shagurhd@gmail.com">Mail To Admin</a>
            </div>
            <div className="info-item">
              <i className="fas fa-map-marker-alt"></i>
              <span>Dhaka, Bangladesh</span>
            </div>
            
            <div className="social-links-contact">
              <a href="https://www.linkedin.com/in/sagorsp/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
              <a href="https://github.com/sagorsp" target="_blank" rel="noopener noreferrer" aria-label="Github"><i className="fab fa-Github"></i></a>
              <a href="https://twitter.com/sag0rsp" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="https://facebook.com/sag0r.sp" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-Facebook"></i></a>
        
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;