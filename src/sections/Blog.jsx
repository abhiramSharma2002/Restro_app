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

                {/* IMAGE */}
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

                {/* CONTENT */}
                <div className="blog-content">

                  {/* META */}
                  <div className="blog-meta">

                    {/* DATE LINK FIX */}
                    <a href="#!" className="meta-link">
                      <time dateTime={post.date}>{post.displayDate}</time>
                    </a>

                    {/* AUTHOR LINK FIX */}
                    <a href="#!" className="meta-link">
                      <span>{post.author}</span>
                    </a>

                  </div>

                  {/* TITLE FIX */}
                  <h3 className="h3 blog-title">
                    <a href="#!">{post.title}</a>
                  </h3>

                  <p className="blog-text">{post.text}</p>

                  {/* READ MORE FIX */}
                  <a href="#!" className="read-more">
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