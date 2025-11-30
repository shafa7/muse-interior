// /src/components/projects/ImagePreview.tsx
'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ImagePreviewProps {
  images: string[];
  title: string;
}

const ImagePreview = ({ images, title }: ImagePreviewProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const goToPrev = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) => 
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl">
      <img
        src={images[currentImageIndex]}
        alt={`${title} - View ${currentImageIndex + 1}`}
        className="w-full h-full object-cover transition-opacity duration-500"
      />
      
      {/* Navigation Controls */}
      {images.length > 1 && (
        <>
          <button 
            onClick={goToPrev} 
            className="absolute left-4 top-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-all z-10 -translate-y-1/2"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button 
            onClick={goToNext} 
            className="absolute right-4 top-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-all z-10 -translate-y-1/2"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      {/* Indicator Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <div 
            key={index}
            className={`h-2 w-2 rounded-full transition-colors ${
              index === currentImageIndex ? 'bg-primary' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImagePreview;