import React, { useState } from 'react';
import { foodMenuItems, filterCategories } from '../data/data';
import './FoodMenu.css';

const StarRating = ({ count }) => (
  <div className="rating-wrapper">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 512 512" fill="var(--deep-saffron)">
        <path d="M394 480a16 16 0 01-9.39-3L256 383.76 127.39 477a16 16 0 01-24.55-18.08L153 310.35 23 221.2a16 16 0 019-29.2h160.38l48.4-148.95a16 16 0 0130.44 0l48.4 149H480a16 16 0 019.05 29.2L359 310.35l50.2 148.57A16 16 0 01394 480z" />
      </svg>
    ))}
  </div>
);

const FoodMenu = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? foodMenuItems
    : foodMenuItems.filter(item =>
        item.tag.toLowerCase() === activeFilter.toLowerCase()
      );

  return (
    <section className="section food-menu" id="food-menu">
      <div className="container">
        <p className="section-subtitle">Popular Dishes</p>
        <h2 className="h2 section-title">
          Our Delicious <span className="span">Foods</span>
        </h2>
        <p className="section-text">
          Food is any substance consumed to provide nutritional support for an organism.
        </p>

        {/* Filter Buttons */}
        <ul className="filter-list">
          {filterCategories.map((cat) => (
            <li key={cat}>
              <button
                className={`filter-btn${activeFilter === cat ? ' active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>

        {/* Food Items */}
        <ul className="food-menu-list">
          {filtered.map((item) => (
            <li key={item.id} className="food-menu-item">
              <div className="food-menu-card">
                <div className="card-banner">
                  <img
                    src={item.image}
                    width="300"
                    height="300"
                    loading="lazy"
                    alt={item.name}
                    className="w-100"
                  />
                  <div className="badge">{item.discount}</div>
                  <button className="btn food-menu-btn">Order Now</button>
                </div>

                <div className="card-meta">
                  <p className="category">{item.category}</p>
                  <StarRating count={item.rating} />
                </div>

                <h3 className="h3 card-title">{item.name}</h3>

                <div className="price-wrapper">
                  <p className="price-label">Price:</p>
                  <span className="price">${item.price.toFixed(2)}</span>
                  <del className="old-price">${item.oldPrice.toFixed(2)}</del>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {filtered.length === 0 && (
          <p className="no-results">No items found in this category.</p>
        )}
      </div>
    </section>
  );
};

export default FoodMenu;
