import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Slide from './Slide';
import './Presentation.css';

const Presentation = ({ slides }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const handleWheel = (e) => {
      if (isScrolling) return;

      if (e.deltaY > 0) {
        // Scroll down - próximo slide
        if (currentSlide < slides.length - 1) {
          setIsScrolling(true);
          setCurrentSlide(prev => prev + 1);
          setTimeout(() => setIsScrolling(false), 800);
        }
      } else {
        // Scroll up - slide anterior
        if (currentSlide > 0) {
          setIsScrolling(true);
          setCurrentSlide(prev => prev - 1);
          setTimeout(() => setIsScrolling(false), 800);
        }
      }
    };

    const handleKeyDown = (e) => {
      if (isScrolling) return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        if (currentSlide < slides.length - 1) {
          setIsScrolling(true);
          setCurrentSlide(prev => prev + 1);
          setTimeout(() => setIsScrolling(false), 800);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (currentSlide > 0) {
          setIsScrolling(true);
          setCurrentSlide(prev => prev - 1);
          setTimeout(() => setIsScrolling(false), 800);
        }
      } else if (e.key === 'Home') {
        e.preventDefault();
        setIsScrolling(true);
        setCurrentSlide(0);
        setTimeout(() => setIsScrolling(false), 800);
      } else if (e.key === 'End') {
        e.preventDefault();
        setIsScrolling(true);
        setCurrentSlide(slides.length - 1);
        setTimeout(() => setIsScrolling(false), 800);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSlide, slides.length, isScrolling]);

  return (
    <div className="presentation-container">
      <div 
        className="slides-wrapper"
        style={{
          transform: `translateX(-${currentSlide * 100}vw)`,
          transition: 'transform 0.8s cubic-bezier(0.43, 0.13, 0.23, 0.96)'
        }}
      >
        {slides.map((slide, index) => (
          <Slide 
            key={index} 
            background={slide.background}
            index={index}
          >
            {slide.content}
          </Slide>
        ))}
      </div>

      {/* Indicadores de navegação */}
      <div className="slide-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => {
              if (!isScrolling) {
                setIsScrolling(true);
                setCurrentSlide(index);
                setTimeout(() => setIsScrolling(false), 800);
              }
            }}
            aria-label={`Ir para slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Presentation;
