'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

export default function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);
  
  const heroImages = [
    {
      src: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&h=1080&fit=crop&auto=format',
      alt: 'Beautiful renovated home exterior',
      title: 'Before & After Transformation'
    },
    {
      src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&h=1080&fit=crop&auto=format', 
      alt: 'Modern kitchen renovation',
      title: 'Complete Home Renovations'
    },
    {
      src: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1920&h=1080&fit=crop&auto=format',
      alt: 'Restored property neighborhood',
      title: 'Neighborhood Improvement'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-0">
      {/* Background Images */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImage ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-charcoal-900/60" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="animate-fade-in">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="block">Get a Fair</span>
            <span className="block text-teal-400">Cash Offer Today</span>
          </h1>
          
          <p className="text-xl sm:text-2xl mb-8 text-charcoal-200 max-w-3xl mx-auto">
            We buy distressed and abandoned properties, renovate them, and improve neighborhoods. 
            No repairs needed, no fees, no hassle.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#contact"
              className="btn-primary text-lg px-8 py-4 inline-flex items-center"
              onClick={(e) => {
                e.preventDefault();
                const element = document.querySelector('#contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Get Your Cash Offer
            </a>
            <a
              href="#how-it-works"
              className="btn-secondary text-lg px-8 py-4 inline-flex items-center"
              onClick={(e) => {
                e.preventDefault();
                const element = document.querySelector('#how-it-works');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Learn How It Works
            </a>
          </div>
        </div>

        {/* Image Counter */}
        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex items-center justify-center space-x-3">
          {heroImages.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                index === currentImage
                  ? 'bg-teal-400 scale-125'
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              onClick={() => setCurrentImage(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce hover:scale-110 transition-transform duration-200"
        onClick={() => {
          const aboutSection = document.querySelector('#about');
          if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        aria-label="Scroll to next section"
      >
        <ChevronDownIcon className="h-8 w-8 text-white/70 hover:text-white transition-colors duration-200" />
      </button>
    </section>
  );
}
