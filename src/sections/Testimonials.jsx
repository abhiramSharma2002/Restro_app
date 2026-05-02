import React from 'react';
import { testimonials } from '../data/data';
import './Testimonials.css';

const StarRating = ({ count }) => (
  <div className="rating-wrapper">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 512 512" fill="var(--deep-saffron)">
        <path d="M394 480a16 16 0 01-9.39-3L256 383.76 127.39 477a16 16 0 01-24.55-18.08L153 310.35 23 221.2a16 16 0 019-29.2h160.38l48.4-148.95a16 16 0 0130.44 0l48.4 149H480a16 16 0 019.05 29.2L359 310.35l50.2 148.57A16 16 0 01394 480z" />
      </svg>
    ))}
  </div>
);

const Testimonials = () => {
  return (
    <section className="section section-divider white testi">
      <div className="container">
        <p className="section-subtitle">Testimonials</p>
        <h2 className="h2 section-title">
          Our Customers <span className="span">Reviews</span>
        </h2>
        <p className="section-text">
          Food is any substance consumed to provide nutritional support for an organism.
        </p>

        <ul className="testi-list has-scrollbar">
          {testimonials.map((t) => (
            <li key={t.id} className="testi-item">
              <div className="testi-card">
                <div className="profile-wrapper">
                  <figure className="avatar">
                    <img
                      src={t.image}
                      width="80"
                      height="80"
                      loading="lazy"
                      alt={t.name}
                    />
                  </figure>
                  <div>
                    <h3 className="h4 testi-name">{t.name}</h3>
                    <p className="testi-role">{t.title}</p>
                  </div>
                </div>

                <blockquote className="testi-text">{t.text}</blockquote>

                <StarRating count={t.rating} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Testimonials;
