// src/components/Hero.js
import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      {/*<video autoPlay loop muted playsInline className="hero-video">
        <source src="background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>*/}
      <img src="/Background.png" alt="Background" className="hero-video" />

      <div className="hero-content">
        <h1>
          Smarter Finance for Every <br />
          Business
        </h1>
        <p>
          From real-time transaction tracking to intelligent budgeting, Koshpal
          helps businesses of all sizes manage money efficiently and make
          faster, smarter decisions.
        </p>
        <div className="cta-row">
          <a
            href="#getintouch"
            className="hero-cta"
            aria-label="Request a Demo"
          >
            <span className="cta-icon" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="3"
                  y="4"
                  width="18"
                  height="17"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path d="M3 9H21" stroke="currentColor" strokeWidth="1.6" />
                <path d="M8 3V7" stroke="currentColor" strokeWidth="1.6" />
                <path d="M16 3V7" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
            Request a Demo
          </a>
          <a
            href="#features"
            className="hero-cta secondary"
            aria-label="Explore Features"
          >
            Explore Features
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
