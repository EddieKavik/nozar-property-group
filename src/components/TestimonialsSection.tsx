'use client';

import { useState, useEffect } from 'react';
import { useRef } from 'react';
import Image from 'next/image';
import { StarIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const ref = useRef(null);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'Phoenix, AZ',
      rating: 5,
      text: 'Nozar Property Group made selling my distressed property so easy. They offered a fair price and closed quickly. No repairs needed on my part!',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&auto=format'
    },
    {
      name: 'Michael Chen',
      location: 'Tucson, AZ',
      rating: 5,
      text: 'Professional, transparent, and fast. They took care of everything and I had cash in hand within a week. Highly recommend!',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&auto=format'
    },
    {
      name: 'Maria Rodriguez',
      location: 'Mesa, AZ',
      rating: 5,
      text: 'I inherited a property that needed major work. Nozar Property Group gave me a fair offer and handled all the paperwork. Stress-free process.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&auto=format'
    },
    {
      name: 'David Thompson',
      location: 'Scottsdale, AZ',
      rating: 5,
      text: 'Great experience from start to finish. They were honest about the property value and made the entire process simple and straightforward.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&auto=format'
    },
    {
      name: 'Lisa Williams',
      location: 'Chandler, AZ',
      rating: 5,
      text: 'I was skeptical at first, but they delivered exactly what they promised. Fair price, fast closing, and no hidden fees. Excellent service!',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=64&h=64&fit=crop&auto=format'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="section-padding bg-charcoal-50 pt-24">
      <div className="container-custom">
        <div ref={ref} className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-charcoal-900 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-charcoal-700 max-w-3xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what property owners say about working with us.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Testimonial Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12 text-center">
            <div className="mb-6">
              <div className="flex justify-center space-x-1 mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <StarIcon key={i} className="h-6 w-6 text-gold-400" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl text-charcoal-700 leading-relaxed mb-8">
                &quot;{testimonials[currentTestimonial].text}&quot;
              </blockquote>
            </div>
            
            <div className="flex items-center justify-center space-x-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-teal-200">
                <Image 
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <div className="font-bold text-charcoal-900 text-lg">
                  {testimonials[currentTestimonial].name}
                </div>
                <div className="text-charcoal-600">
                  {testimonials[currentTestimonial].location}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-teal-50 transition-colors duration-200"
            aria-label="Previous testimonial"
          >
            <ChevronLeftIcon className="h-6 w-6 text-charcoal-600" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-teal-50 transition-colors duration-200"
            aria-label="Next testimonial"
          >
            <ChevronRightIcon className="h-6 w-6 text-charcoal-600" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? 'bg-teal-600 scale-125'
                    : 'bg-charcoal-300 hover:bg-charcoal-400'
                }`}
                onClick={() => setCurrentTestimonial(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-teal-600">500+</div>
            <div className="text-charcoal-700 font-medium">Happy Clients</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-teal-600">4.9/5</div>
            <div className="text-charcoal-700 font-medium">Average Rating</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-teal-600">15+</div>
            <div className="text-charcoal-700 font-medium">Years Experience</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-teal-600">100%</div>
            <div className="text-charcoal-700 font-medium">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}
