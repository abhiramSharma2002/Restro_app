import React, { useEffect, useRef } from 'react';
import './Delivery.css';

const Delivery = () => {
  const deliveryBoyRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
          }
        });
      },
      { threshold: 0.3 }
    );

    if (deliveryBoyRef.current) {
      observer.observe(deliveryBoyRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section section-divider gray delivery">
      <div className="container delivery-inner">
        <div className="delivery-content">
          <h2 className="h2 delivery-title">
            A Moments Of Delivered On{' '}
            <span className="span">Right Time</span> & Place
          </h2>
          <p className="delivery-text">
            The restaurants in Hangzhou also catered to many northern Chinese who had fled south
            from Kaifeng during the Jurchen invasion of the 1120s, while it is also known that
            many restaurants were run by families.
          </p>
          <button className="btn btn-hover">Order Now</button>
        </div>

        <figure className="delivery-banner">
          <img
            src="/images/delivery-banner-bg.png"
            width="700"
            height="602"
            loading="lazy"
            alt="Clouds"
            className="w-100"
          />
          <img
            ref={deliveryBoyRef}
            src="/images/delivery-boy.svg"
            width="1000"
            height="880"
            loading="lazy"
            alt="Delivery Boy"
            className="w-100 delivery-img"
          />
        </figure>
      </div>
    </section>
  );
};

export default Delivery;
