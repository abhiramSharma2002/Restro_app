import React from 'react';
import { banners } from '../data/data';
import './Banner.css';

const Banner = () => {
  return (
    <section className="section section-divider gray banner-section">
      <div className="container">
        <ul className="banner-list">
          {banners.map((banner) => (
            <li key={banner.id} className={`banner-item banner-${banner.size}`}>
              <div className="banner-card">
                <img
                  src={banner.image}
                  loading="lazy"
                  alt={banner.title}
                  className="banner-img"
                />
                <div className="banner-content">
                  {banner.subtitle && (
                    <p className="banner-subtitle">{banner.subtitle}</p>
                  )}
                  <h3 className="banner-title">{banner.title}</h3>
                  <p className="banner-text">{banner.text}</p>
                  <button className="btn">Order Now</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Banner;
