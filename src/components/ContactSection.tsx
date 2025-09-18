'use client';

import { useState } from 'react';
import { useRef } from 'react';
import { 
  PhoneIcon, 
  EnvelopeIcon, 
  MapPinIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

interface FormData {
  name: string;
  phone: string;
  email: string;
  message: string;
  smsConsent: boolean;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  smsConsent?: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    message: '',
    smsConsent: false
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  
  const ref = useRef(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    if (!formData.smsConsent) {
      newErrors.smsConsent = 'SMS consent is required to proceed';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simulate API call - replace with actual endpoint
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          phone: '',
          email: '',
          message: '',
          smsConsent: false
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  return (
    <section id="contact" className="section-padding bg-white pt-24">
      <div className="container-custom">
        <div ref={ref} className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-charcoal-900 mb-6">
            Get Your Cash Offer Today
          </h2>
            <p className="text-xl text-charcoal-700 max-w-3xl mx-auto">
              Ready to sell your property? Fill out the form below and we&apos;ll get back to you 
              with a fair cash offer within 24 hours.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-charcoal-900 mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                    <PhoneIcon className="h-6 w-6 text-teal-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-charcoal-900">Phone</div>
                    <div className="text-charcoal-700">(555) 123-4567</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                    <EnvelopeIcon className="h-6 w-6 text-teal-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-charcoal-900">Email</div>
                    <div className="text-charcoal-700">info@nozarpropertygroup.com</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                    <MapPinIcon className="h-6 w-6 text-teal-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-charcoal-900">Service Area</div>
                    <div className="text-charcoal-700">Phoenix, Tucson, Mesa, Chandler, Scottsdale & surrounding areas</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-charcoal-50 rounded-xl p-6">
              <h4 className="text-xl font-bold text-charcoal-900 mb-4">
                Why Choose Nozar Property Group?
              </h4>
              <ul className="space-y-3 text-charcoal-700">
                <li className="flex items-center space-x-3">
                  <CheckCircleIcon className="h-5 w-5 text-teal-600 flex-shrink-0" />
                  <span>No repairs or renovations needed</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircleIcon className="h-5 w-5 text-teal-600 flex-shrink-0" />
                  <span>Fair, transparent cash offers</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircleIcon className="h-5 w-5 text-teal-600 flex-shrink-0" />
                  <span>Fast closing in 7-14 days</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircleIcon className="h-5 w-5 text-teal-600 flex-shrink-0" />
                  <span>No hidden fees or costs</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircleIcon className="h-5 w-5 text-teal-600 flex-shrink-0" />
                  <span>Professional, experienced team</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-charcoal-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-charcoal-900 mb-6">
              Get Your Free Cash Offer
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-charcoal-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200 ${
                    errors.name ? 'border-red-500' : 'border-charcoal-300'
                  }`}
                  placeholder="Enter your full name"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                    <ExclamationTriangleIcon className="h-4 w-4" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Phone Field */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-charcoal-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200 ${
                    errors.phone ? 'border-red-500' : 'border-charcoal-300'
                  }`}
                  placeholder="(555) 123-4567"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                    <ExclamationTriangleIcon className="h-4 w-4" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-charcoal-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200 ${
                    errors.email ? 'border-red-500' : 'border-charcoal-300'
                  }`}
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                    <ExclamationTriangleIcon className="h-4 w-4" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-charcoal-700 mb-2">
                  Tell us about your property *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200 resize-none ${
                    errors.message ? 'border-red-500' : 'border-charcoal-300'
                  }`}
                  placeholder="Please describe your property, its condition, and any other relevant details..."
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                    <ExclamationTriangleIcon className="h-4 w-4" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* SMS Consent Checkbox */}
              <div>
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="smsConsent"
                    name="smsConsent"
                    checked={formData.smsConsent}
                    onChange={handleInputChange}
                    className={`mt-1 h-4 w-4 text-teal-600 focus:ring-teal-500 border-charcoal-300 rounded ${
                      errors.smsConsent ? 'border-red-500' : ''
                    }`}
                  />
                  <label htmlFor="smsConsent" className="text-sm text-charcoal-700">
                    I agree to receive SMS communication from Nozar Property Group LLC. 
                    Message frequency varies. Message & data rates may apply. 
                    Reply STOP to opt out. *
                  </label>
                </div>
                {errors.smsConsent && (
                  <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                    <ExclamationTriangleIcon className="h-4 w-4" />
                    <span>{errors.smsConsent}</span>
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 'Get My Cash Offer'}
              </button>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircleIcon className="h-5 w-5 text-green-600" />
                    <span className="text-green-800 font-medium">
                      Thank you! We&apos;ll contact you within 24 hours with your cash offer.
                    </span>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <ExclamationTriangleIcon className="h-5 w-5 text-red-600" />
                    <span className="text-red-800 font-medium">
                      Sorry, there was an error submitting your form. Please try again or call us directly.
                    </span>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
