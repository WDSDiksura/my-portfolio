import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonialsData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

// ===================================================================
// Testimonials: Social Proof & Client Endorsements Carousel
// Smooth transition animations, star ratings, and auto-rotation
// ===================================================================

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto slide every 6 seconds unless user is hovering
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const current = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Client Trust</span>
          <h2 className="section-title">What Collaborators Say</h2>
          <p className="section-subtitle">
            Feedback from engineering leaders, product managers, and founders I've had the pleasure to work with.
          </p>
        </div>

        <div
          className="testimonial-container"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <SpotlightCard className="testimonial-card">
            <div className="quote-badge">
              <Quote size={28} className="quote-icon" />
            </div>

            {/* Star Rating */}
            <div className="rating-stars">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
              ))}
            </div>

            {/* Testimonial Quote */}
            <p className="testimonial-quote">"{current.quote}"</p>

            {/* Author Profile */}
            <div className="testimonial-author">
              <img
                src={current.avatar}
                alt={current.author}
                className="author-avatar"
              />
              <div>
                <h4 className="author-name">{current.author}</h4>
                <p className="author-meta">
                  {current.role} &bull; <span className="author-company">{current.company}</span>
                </p>
              </div>
            </div>

            {/* Carousel Navigation Buttons */}
            <div className="testimonial-controls">
              <button
                onClick={handlePrev}
                className="testimonial-nav-btn"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="testimonial-dots">
                {testimonialsData.map((_, idx) => (
                  <button
                    key={idx}
                    className={`dot ${idx === currentIndex ? 'active' : ''}`}
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="testimonial-nav-btn"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
