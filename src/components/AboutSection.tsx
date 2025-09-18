'use client';

import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { HomeIcon, WrenchScrewdriverIcon, HeartIcon } from '@heroicons/react/24/outline';

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const values = [
    {
      icon: HomeIcon,
      title: 'Property Restoration',
      description: 'We specialize in transforming distressed properties into beautiful, livable homes that enhance neighborhood value.'
    },
    {
      icon: WrenchScrewdriverIcon,
      title: 'Expert Renovations',
      description: 'Our experienced team handles all aspects of renovation, from planning to completion, ensuring quality results.'
    },
    {
      icon: HeartIcon,
      title: 'Community Impact',
      description: 'Every property we restore contributes to neighborhood improvement and community revitalization.'
    }
  ];

  return (
    <section id="about" className="section-padding bg-charcoal-50 pt-24">
      <div className="container-custom">
        <div ref={ref} className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-charcoal-900 mb-6">
            Our Mission
          </h2>
          <p className="text-xl text-charcoal-700 max-w-4xl mx-auto leading-relaxed">
            We are real estate investors focused on buying distressed and abandoned properties. 
            Our mission is to renovate and restore homes, improving neighborhoods and creating 
            opportunities for property owners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {values.map((value, index) => (
            <div
              key={value.title}
              className={`text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                isInView ? 'animate-slide-up' : 'opacity-0'
              }`}
              style={{
                animationDelay: `${index * 0.2}s`,
                animationFillMode: 'forwards'
              }}
            >
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <value.icon className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-charcoal-900 mb-4">
                {value.title}
              </h3>
              <p className="text-charcoal-700 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Image Gallery */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="relative overflow-hidden rounded-xl shadow-lg">
            <Image 
              src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=400&h=256&fit=crop&auto=format"
              alt="Before renovation - distressed property"
              width={400}
              height={256}
              className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="text-lg font-semibold">Before</h4>
              <p className="text-sm">Distressed Property</p>
            </div>
          </div>
          
          <div className="relative overflow-hidden rounded-xl shadow-lg">
            <Image 
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=256&fit=crop&auto=format"
              alt="During renovation - construction work"
              width={400}
              height={256}
              className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="text-lg font-semibold">During</h4>
              <p className="text-sm">Expert Renovation</p>
            </div>
          </div>
          
          <div className="relative overflow-hidden rounded-xl shadow-lg">
            <Image 
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=256&fit=crop&auto=format"
              alt="After renovation - beautiful home"
              width={400}
              height={256}
              className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="text-lg font-semibold">After</h4>
              <p className="text-sm">Beautiful Home</p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl lg:text-5xl font-bold text-teal-600">500+</div>
              <div className="text-charcoal-700 font-medium">Properties Restored</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl lg:text-5xl font-bold text-teal-600">$50M+</div>
              <div className="text-charcoal-700 font-medium">Property Value Created</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl lg:text-5xl font-bold text-teal-600">15+</div>
              <div className="text-charcoal-700 font-medium">Years Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl lg:text-5xl font-bold text-teal-600">100%</div>
              <div className="text-charcoal-700 font-medium">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
