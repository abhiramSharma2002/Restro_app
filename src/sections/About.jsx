import React from 'react';
import { aboutList } from '../data/data';
import './About.css';

const About = () => {
  return (
    <section className="section section-divider gray about" id="about">
      <div className="container about-inner">
        <div className="about-banner">
          <img
            src="/images/about-banner.png"
            width="509"
            height="459"
            loading="lazy"
            alt="Burger with Drinks"
            className="w-100 about-img"
          />
          <img
            src="/images/sale-shape-red.png"
            width="216"
            height="226"
            alt="Get up to 50% off"
            className="abs-img scale-up-anim"
          />
        </div>

        <div className="about-content">
          <p className="section-subtitle about-subtitle">Our Story</p>

          <h2 className="h2 section-title about-title">
            Caferio, Burgers, and Best Pizzas{' '}
            <span className="span">in Town!</span>
          </h2>

          <p className="about-text">
            The restaurants in Hangzhou also catered to many northern Chinese who had fled south
            from Kaifeng during the Jurchen invasion of the 1120s, while it is also known that
            many restaurants were run by families.
          </p>

          <ul className="about-list">
            {aboutList.map((item, i) => (
              <li key={i} className="about-item">
                <span className="check-icon">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button className="btn btn-hover">Order Now</button>
        </div>
      </div>
    </section>
  );
};

export default About;
