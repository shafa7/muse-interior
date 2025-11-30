// /src/components/sections/DesignStyles.tsx
'use client';

import { DESIGN_STYLES } from '@/data/dummyData';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DesignStyles = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? DESIGN_STYLES.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === DESIGN_STYLES.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentStyle = DESIGN_STYLES[currentIndex];

  return (
    <section id="styles" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl lg:text-5xl font-serif font-bold text-center mb-12 text-primary">
        Our Signature Styles
      </h2>
      
      {/* Image Slider Container */}
      <div className="relative overflow-hidden rounded-xl shadow-2xl group">
        
        {/* Image and Content */}
        <div 
          className="relative w-full h-[400px] md:h-[600px] bg-cover bg-center transition-opacity duration-700"
          style={{ backgroundImage: `url(${currentStyle.imageUrl})` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end">
            <div className="p-8 md:p-12 text-white max-w-3xl">
              <h3 className="text-3xl md:text-5xl font-serif font-bold mb-3">
                {currentStyle.name}
              </h3>
              <p className="text-lg md:text-xl font-sans opacity-90">
                {currentStyle.description}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <button 
          onClick={prevSlide}
          aria-label="Previous style"
          className="absolute left-0 top-1/2 -translate-y-1/2 p-4 bg-black bg-opacity-30 text-white hover:bg-opacity-50 transition-all rounded-r-lg opacity-0 group-hover:opacity-100"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button 
          onClick={nextSlide}
          aria-label="Next style"
          className="absolute right-0 top-1/2 -translate-y-1/2 p-4 bg-black bg-opacity-30 text-white hover:bg-opacity-50 transition-all rounded-l-lg opacity-0 group-hover:opacity-100"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {DESIGN_STYLES.map((_, index) => (
            <button
              key={index}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                index === currentIndex ? 'bg-primary' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignStyles;