import React from 'react';
import { promoItems } from '../data/data';
import './Promo.css';

// Simple icon components for each promo item
const PromoIcons = [
  // Pizza icon
  () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 64 64" fill="var(--deep-saffron)">
      <circle cx="32" cy="32" r="28" stroke="var(--deep-saffron)" strokeWidth="3" fill="none"/>
      <circle cx="32" cy="32" r="20" stroke="var(--deep-saffron)" strokeWidth="2" fill="none"/>
      <path d="M32 4 L32 32 L55 45" stroke="var(--deep-saffron)" strokeWidth="3" fill="none"/>
      <circle cx="22" cy="25" r="3" fill="var(--deep-saffron)"/>
      <circle cx="40" cy="22" r="2.5" fill="var(--deep-saffron)"/>
      <circle cx="36" cy="40" r="3" fill="var(--deep-saffron)"/>
    </svg>
  ),
  // Drink icon
  () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 64 64" fill="none">
      <rect x="20" y="8" width="24" height="8" rx="2" stroke="var(--deep-saffron)" strokeWidth="2.5"/>
      <path d="M22 16 L18 58 H46 L42 16Z" stroke="var(--deep-saffron)" strokeWidth="2.5" fill="none"/>
      <path d="M22 30 Q32 36 42 30" stroke="var(--deep-saffron)" strokeWidth="2" fill="none"/>
      <line x1="32" y1="2" x2="32" y2="8" stroke="var(--deep-saffron)" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  ),
  // Fries icon
  () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 64 64" fill="none">
      <path d="M16 28 L12 60 H52 L48 28Z" stroke="var(--deep-saffron)" strokeWidth="2.5" fill="none"/>
      <rect x="20" y="6" width="6" height="26" rx="3" stroke="var(--deep-saffron)" strokeWidth="2.5"/>
      <rect x="29" y="4" width="6" height="28" rx="3" stroke="var(--deep-saffron)" strokeWidth="2.5"/>
      <rect x="38" y="6" width="6" height="26" rx="3" stroke="var(--deep-saffron)" strokeWidth="2.5"/>
    </svg>
  ),
  // Burger icon
  () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 64 64" fill="none">
      <path d="M10 30 Q10 16 32 16 Q54 16 54 30Z" stroke="var(--deep-saffron)" strokeWidth="2.5" fill="none"/>
      <path d="M8 36 H56" stroke="var(--deep-saffron)" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M12 44 H52" stroke="var(--deep-saffron)" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M10 44 Q10 52 18 52 H46 Q54 52 54 44" stroke="var(--deep-saffron)" strokeWidth="2.5" fill="none"/>
      <path d="M14 30 Q20 26 32 28 Q44 26 50 30" stroke="var(--deep-saffron)" strokeWidth="2" fill="none"/>
    </svg>
  ),
  // Chicken icon
  () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="36" rx="20" ry="14" stroke="var(--deep-saffron)" strokeWidth="2.5"/>
      <circle cx="32" cy="18" r="10" stroke="var(--deep-saffron)" strokeWidth="2.5"/>
      <path d="M26 14 Q24 8 20 10" stroke="var(--deep-saffron)" strokeWidth="2" strokeLinecap="round"/>
      <path d="M38 14 Q40 8 44 10" stroke="var(--deep-saffron)" strokeWidth="2" strokeLinecap="round"/>
      <path d="M26 50 L24 60" stroke="var(--deep-saffron)" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M38 50 L40 60" stroke="var(--deep-saffron)" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  ),
];

const Promo = () => {
  return (
    <section className="section section-divider white promo">
      <div className="container">
        <ul className="promo-list has-scrollbar">
          {promoItems.map((item, index) => {
            const Icon = PromoIcons[index % PromoIcons.length];
            return (
              <li key={item.id} className="promo-item">
                <div className="promo-card">
                  <div className="card-icon">
                    <Icon />
                  </div>
                  <h3 className="h3 card-title">{item.title}</h3>
                  <p className="card-text">{item.text}</p>
                  <img
                    src={item.image}
                    width="300"
                    height="300"
                    loading="lazy"
                    alt={item.alt}
                    className="w-100 card-banner"
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Promo;
