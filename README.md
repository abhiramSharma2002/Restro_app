# 🍔 Foodie - React Restaurant Website

A fully responsive, production-ready React rebuild of the Foodie restaurant website.

## 📁 Folder Structure

```
foodie-react/
├── public/
│   ├── images/              ← All images
│   ├── favicon.svg
│   └── index.html
├── src/
│   ├── components/          ← Reusable UI components
│   │   ├── Header.jsx / .css
│   │   ├── SearchBox.jsx / .css
│   │   ├── Footer.jsx / .css
│   │   └── BackToTop.jsx
│   ├── sections/            ← Page sections
│   │   ├── Hero.jsx / .css
│   │   ├── Promo.jsx / .css
│   │   ├── About.jsx / .css
│   │   ├── FoodMenu.jsx / .css
│   │   ├── CTA.jsx / .css
│   │   ├── Delivery.jsx / .css
│   │   ├── Testimonials.jsx / .css
│   │   ├── Banner.jsx / .css
│   │   └── Blog.jsx / .css
│   ├── data/
│   │   └── data.js          ← All static content
│   ├── styles/
│   │   ├── variables.css    ← CSS custom properties
│   │   └── global.css       ← Global reset & reusable styles
│   ├── App.js
│   └── index.js
├── vercel.json
└── package.json
```

## 🚀 Getting Started

```bash
npm install
npm start      # Development server at localhost:3000
npm run build  # Production build
```

## ☁️ Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or push to GitHub and import at vercel.com — Framework: Create React App, Output: build

## ☁️ Deploy to Render

New Static Site → Build: `npm install && npm run build` → Publish: `build`

## ✨ Features

- Mobile-first responsive design
- Food menu filter (All / Pizza / Burger / Drinks / Sandwich)
- Full-screen search overlay (Esc to close)
- Table booking form with validation
- Animated hero, delivery slide-in, card hover effects
- Back-to-top button
- Mobile hamburger nav with overlay

## 🎨 Customization

Edit `src/data/data.js` to change menu items, testimonials, blog posts.
Edit `src/styles/variables.css` to change colors and fonts.
