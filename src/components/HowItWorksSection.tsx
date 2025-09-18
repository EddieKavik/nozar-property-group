'use client';

import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  MagnifyingGlassIcon, 
  DocumentTextIcon, 
  CurrencyDollarIcon,
  HandRaisedIcon
} from '@heroicons/react/24/outline';

export default function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      number: '01',
      icon: MagnifyingGlassIcon,
      title: 'We Review Your Property',
      description: 'Tell us about your property and we\'ll conduct a thorough assessment to understand its condition and potential.'
    },
    {
      number: '02',
      icon: DocumentTextIcon,
      title: 'We Make a No-Obligation Offer',
      description: 'Receive a fair, transparent cash offer within 24-48 hours. No hidden fees, no surprises.'
    },
    {
      number: '03',
      icon: CurrencyDollarIcon,
      title: 'We Close Quickly',
      description: 'If you accept our offer, we can close in as little as 7 days. Fast, simple, and stress-free.'
    },
    {
      number: '04',
      icon: HandRaisedIcon,
      title: 'We Transform the Property',
      description: 'We handle all renovations and improvements, turning distressed properties into beautiful homes.'
    }
  ];

  return (
    <section id="how-it-works" className="section-padding bg-white relative overflow-hidden pt-24">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-5">
        <img 
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Real estate investment background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="container-custom relative z-10">
        <div ref={ref} className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-charcoal-900 mb-6">
            How It Works
          </h2>
          <p className="text-xl text-charcoal-700 max-w-3xl mx-auto">
            Our simple, transparent process makes selling your property easy and stress-free. 
            No repairs needed, no fees, no hassle.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Steps */}
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className={`flex items-start space-x-6 p-6 rounded-xl hover:shadow-lg transition-all duration-300 ${
                  isInView ? 'animate-slide-in-left' : 'opacity-0'
                }`}
                style={{
                  animationDelay: `${index * 0.2}s`,
                  animationFillMode: 'forwards'
                }}
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center">
                    <step.icon className="h-8 w-8 text-teal-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-2xl font-bold text-teal-600">{step.number}</span>
                    <h3 className="text-xl font-bold text-charcoal-900">{step.title}</h3>
                  </div>
                  <p className="text-charcoal-700 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl p-8 lg:p-12">
              <div className="text-center">
                <div className="w-24 h-24 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CurrencyDollarIcon className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-charcoal-900 mb-4">
                  Why Choose Us?
                </h3>
                <ul className="text-left space-y-3 text-charcoal-700">
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>No repairs or renovations needed</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>Fair, transparent pricing</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>Fast closing process</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>No hidden fees or costs</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>Professional, experienced team</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-charcoal-900 rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-xl text-charcoal-200 mb-8 max-w-2xl mx-auto">
              Get your free, no-obligation cash offer today. It only takes a few minutes.
            </p>
            <a
              href="#contact"
              className="btn-primary text-lg px-8 py-4 inline-flex items-center"
            >
              Get Your Cash Offer Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
