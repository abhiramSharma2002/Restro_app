import React, { useState } from 'react';
import './Footer.css';

const Footer = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    persons: 'person',
    date: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Table booked! We will contact you shortly.');
    setFormData({ name: '', email: '', persons: 'person', date: '', message: '' });
  };

  return (
    <footer className="footer" id="contact">
      <div
        className="footer-top"
        style={{ backgroundImage: "url('/images/footer-illustration.png')" }}
      >
        <div className="container footer-grid">
          {/* BRAND */}
          <div className="footer-brand">
            <a href="#home" className="logo">
              Restro<span className="span">.</span>
            </a>
            <p className="footer-desc">
              Financial experts support or help you to find out which way you can raise your funds more.
            </p>
            <ul className="social-list">
              {['facebook', 'twitter', 'instagram', 'pinterest'].map((network) => (
                <li key={network}>
                 <a
  href="https://example.com"
  target="_blank"
  rel="noreferrer"
  className="social-link"
  aria-label={network}
>
                    {network === 'facebook' && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 512 512" fill="currentColor">
                        <path d="M480 257.35c0-123.7-100.3-224-224-224s-224 100.3-224 224c0 111.8 81.9 204.47 189 221.29V322.12h-56.89v-64.77H221V208c0-56.13 33.45-87.16 84.61-87.16 24.51 0 50.15 4.38 50.15 4.38v55.13H327.5c-27.81 0-36.51 17.26-36.51 35v42h62.12l-9.92 64.77H291V478.66c107.1-16.81 189-109.48 189-221.31z"/>
                      </svg>
                    )}
                    {network === 'twitter' && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 512 512" fill="currentColor">
                        <path d="M496 109.5a201.82 201.82 0 01-56.55 15.3 97.51 97.51 0 0043.33-53.6 197.79 197.79 0 01-62.56 23.5A99.14 99.14 0 00348.31 64c-54.42 0-98.46 43.4-98.46 96.9a93.21 93.21 0 002.54 22.1 280.7 280.7 0 01-203-101.3A95.69 95.69 0 0036 130.4c0 33.6 17.53 63.3 44 80.7A97.5 97.5 0 0135.22 199v1.2c0 47 34 86.1 79 95a100.76 100.76 0 01-25.94 3.4 94.38 94.38 0 01-18.51-1.8c12.51 38.5 48.92 66.5 92.05 67.3A199.59 199.59 0 0139.5 405.6a203 203 0 01-23.5-1.4A278.68 278.68 0 00166.74 448c181.36 0 280.44-147.7 280.44-275.8 0-4.2-.11-8.4-.31-12.5A198.48 198.48 0 00496 109.5z"/>
                      </svg>
                    )}
                    {network === 'instagram' && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 512 512" fill="currentColor">
                        <path d="M349.33 69.33a93.62 93.62 0 0193.34 93.34v186.66a93.62 93.62 0 01-93.34 93.34H162.67a93.62 93.62 0 01-93.34-93.34V162.67a93.62 93.62 0 0193.34-93.34h186.66m0-37.33H162.67C90.61 32 32 90.61 32 162.67v186.66C32 421.39 90.61 480 162.67 480h186.66C421.39 480 480 421.39 480 349.33V162.67C480 90.61 421.39 32 349.33 32z"/>
                        <path d="M377.33 162.67a28 28 0 1128-28 27.94 27.94 0 01-28 28zM256 181.33A74.67 74.67 0 11181.33 256 74.75 74.75 0 01256 181.33m0-37.33a112 112 0 10112 112 112 112 0 00-112-112z"/>
                      </svg>
                    )}
                    {network === 'pinterest' && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 512 512" fill="currentColor">
                        <path d="M256.05 32c-123.7 0-224 100.3-224 224 0 91.7 54.79 171.11 134.17 206.4-3.87-33.08-1-72.95 8.08-109 9.46-37.46 63.26-267.84 63.26-267.84s-16.14-32.29-16.14-80.09c0-75.09 43.55-131.27 97.75-131.27 46.09 0 68.44 34.59 68.44 76.06 0 46.31-29.5 115.62-44.74 179.92-12.73 53.72 26.95 97.47 79.92 97.47 95.88 0 160.57-123.59 160.57-269.88 0-111.26-75.41-195.35-212.06-195.35-154.47 0-250.79 115.53-250.79 244.67 0 44.44 13 76.03 33.42 100.09a13.56 13.56 0 013.22 13.05c-3.43 14.2-11.06 45.5-12.57 51.84-2 8.21-8.22 11.16-15 8.12-56.12-24.21-82.3-89.29-82.3-162.4 0-121.09 102.24-267.15 304.67-267.15 163.64 0 272.35 118.79 272.35 246.55 0 168.64-93.63 294.46-231.54 294.46-46.38 0-90.07-25.08-105-53.13 0 0-25.07 99.34-30.33 118.61a333.17 333.17 0 01-47.17 99.1A225.06 225.06 0 00256.05 480c123.7 0 224-100.3 224-224s-100.3-224-224-224z"/>
                      </svg>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <ul className="footer-list">
            <li><p className="footer-list-title">Contact Info</p></li>
            <li><p className="footer-list-item">+1 (062) 109-9222</p></li>
            <li><p className="footer-list-item">Info@YourGmail24.com</p></li>
            <li>
              <address className="footer-list-item">
                153 Williamson Plaza, Maggieberg, MT 09514
              </address>
            </li>
          </ul>

          {/* HOURS */}
          <ul className="footer-list">
            <li><p className="footer-list-title">Opening Hours</p></li>
            <li><p className="footer-list-item">Monday–Friday: 08:00–22:00</p></li>
            <li><p className="footer-list-item">Tuesday 4PM: Till Midnight</p></li>
            <li><p className="footer-list-item">Saturday: 10:00–16:00</p></li>
          </ul>

          {/* BOOKING FORM */}
          <div className="footer-form-wrap">
            <p className="footer-list-title">Book a Table</p>
            <form className="footer-form" onSubmit={handleSubmit}>
              <div className="input-row">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name"
                  className="input-field"
                  value={formData.name}
                  onChange={handleChange}
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email"
                  className="input-field"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="input-row">
                <select
                  name="persons"
                  className="input-field"
                  value={formData.persons}
                  onChange={handleChange}
                >
                  <option value="person">Person</option>
                  <option value="2">2 Person</option>
                  <option value="3">3 Person</option>
                  <option value="4">4 Person</option>
                  <option value="5">5 Person</option>
                </select>
                <input
                  type="date"
                  name="date"
                  className="input-field"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>
              <textarea
                name="message"
                required
                placeholder="Message"
                className="input-field textarea"
                value={formData.message}
                onChange={handleChange}
              />
              <button type="submit" className="btn">Book a Table</button>
            </form>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p className="copyright">
            © 2024 <a href="#!">Restro</a> All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
