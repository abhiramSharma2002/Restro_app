import React from 'react';
import { blogPosts } from '../data/data';
import './Blog.css';

const Blog = () => {
  return (
    <section className="section section-divider white blog" id="blog">
      <div className="container">
        <p className="section-subtitle">Latest Blog Posts</p>
        <h2 className="h2 section-title">
          This Is All About <span className="span">Foods</span>
        </h2>
        <p className="section-text">
          Food is any substance consumed to provide nutritional support for an organism.
        </p>

        <ul className="blog-list">
          {blogPosts.map((post) => (
            <li key={post.id} className="blog-item">
              <article className="blog-card">
                <div className="blog-banner">
                  <img
                    src={post.image}
                    width="600"
                    height="390"
                    loading="lazy"
                    alt={post.title}
                    className="w-100"
                  />
                  <span className="badge">{post.badge}</span>
                </div>

                <div className="blog-content">
                  <div className="blog-meta">
                    <a href="#" className="meta-link">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 512 512" fill="currentColor">
                        <rect x="48" y="80" width="416" height="384" rx="48" ry="48" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="44"/>
                        <circle cx="296" cy="232" r="24" fill="currentColor"/>
                        <circle cx="376" cy="232" r="24" fill="currentColor"/>
                        <circle cx="296" cy="312" r="24" fill="currentColor"/>
                        <circle cx="216" cy="312" r="24" fill="currentColor"/>
                        <circle cx="136" cy="312" r="24" fill="currentColor"/>
                        <circle cx="216" cy="232" r="24" fill="currentColor"/>
                        <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="44" d="M128 48v32M384 48v32"/>
                        <path fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="44" d="M464 160H48"/>
                      </svg>
                      <time dateTime={post.date}>{post.displayDate}</time>
                    </a>
                    <a href="#" className="meta-link">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 512 512" fill="currentColor">
                        <path d="M258.9 48C141.92 46.42 46.42 141.92 48 258.9c1.56 112.19 92.91 203.54 205.1 205.1 117 1.6 212.48-93.9 210.88-210.88C462.44 140.91 371.09 49.56 258.9 48zm126.42 327.25a4 4 0 01-6.14-.32 124.27 124.27 0 00-32.35-29.59C321.4 329 289.56 320 256 320s-65.4 9-90.83 25.34a124.24 124.24 0 00-32.35 29.58 4 4 0 01-6.14.32A175.32 175.32 0 0180 259c-1.63-97.31 78.22-178.76 175.57-179S432 158.81 432 256a175.32 175.32 0 01-46.68 119.25z"/>
                        <path d="M256 144c-19.72 0-37.55 7.39-50.22 20.82s-19 32-17.57 51.93C191.11 256 221.52 288 256 288s64.83-32 67.79-71.24c1.48-19.74-4.8-38.14-17.68-51.82C293.39 151.44 275.59 144 256 144z"/>
                      </svg>
                      <span>{post.author}</span>
                    </a>
                  </div>

                  <h3 className="h3 blog-title">
                    <a href="#">{post.title}</a>
                  </h3>

                  <p className="blog-text">{post.text}</p>

                  <a href="#" className="read-more">
                    <span>Read More</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 512 512" fill="currentColor">
                      <path d="M268 112l143.46 143.54L268 399" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="48"/>
                      <path d="M392 256H100" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="48"/>
                    </svg>
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Blog;
