import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-charcoal-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container-custom py-6">
          <div className="flex items-center space-x-4">
            <Link 
              href="/" 
              className="flex items-center space-x-2 text-charcoal-600 hover:text-teal-600 transition-colors duration-200"
            >
              <ArrowLeftIcon className="h-5 w-5" />
              <span>Back to Home</span>
            </Link>
            <div className="h-6 w-px bg-charcoal-300"></div>
            <h1 className="text-2xl font-bold text-charcoal-900">Privacy Policy</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container-custom py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 lg:p-12">
          <div className="prose prose-lg max-w-none">
            <p className="text-charcoal-600 mb-8">
              <strong>Last updated:</strong> January 1, 2025
            </p>

            <h2 className="text-3xl font-bold text-charcoal-900 mb-6">Privacy Policy</h2>
            
            <p className="text-charcoal-700 mb-6">
              Nozar Property Group LLC (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
              when you visit our website or use our services.
            </p>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Information We Collect</h3>
            
            <h4 className="text-xl font-semibold text-charcoal-900 mb-3">Personal Information</h4>
            <p className="text-charcoal-700 mb-4">
              We may collect personal information that you voluntarily provide to us when you:
            </p>
            <ul className="list-disc list-inside text-charcoal-700 mb-6 space-y-2">
              <li>Fill out our contact form</li>
              <li>Request a property evaluation</li>
              <li>Communicate with us via phone, email, or SMS</li>
              <li>Provide property information for cash offers</li>
            </ul>

            <p className="text-charcoal-700 mb-4">
              This information may include:
            </p>
            <ul className="list-disc list-inside text-charcoal-700 mb-6 space-y-2">
              <li>Name and contact information (phone number, email address)</li>
              <li>Property address and details</li>
              <li>Property condition and characteristics</li>
              <li>Communication preferences</li>
            </ul>

            <h4 className="text-xl font-semibold text-charcoal-900 mb-3">Automatically Collected Information</h4>
            <p className="text-charcoal-700 mb-4">
              We may automatically collect certain information about your device and usage patterns, including:
            </p>
            <ul className="list-disc list-inside text-charcoal-700 mb-6 space-y-2">
              <li>IP address and location data</li>
              <li>Browser type and version</li>
              <li>Pages visited and time spent on our website</li>
              <li>Referring website information</li>
            </ul>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">How We Use Your Information</h3>
            <p className="text-charcoal-700 mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside text-charcoal-700 mb-6 space-y-2">
              <li>Provide property evaluation services</li>
              <li>Make cash offers for properties</li>
              <li>Communicate with you about our services</li>
              <li>Send you SMS messages about property-related matters (with your consent)</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Information Sharing</h3>
            <p className="text-charcoal-700 mb-4">
              We do not sell, trade, or otherwise transfer your personal information to third parties, except:
            </p>
            <ul className="list-disc list-inside text-charcoal-700 mb-6 space-y-2">
              <li>With your explicit consent</li>
              <li>To comply with legal requirements</li>
              <li>To protect our rights and property</li>
              <li>With trusted service providers who assist in our operations (under strict confidentiality agreements)</li>
            </ul>

            <div className="bg-teal-50 border border-teal-200 rounded-lg p-6 mb-6">
              <h4 className="text-lg font-semibold text-teal-900 mb-3">SMS Communication</h4>
              <p className="text-teal-800 mb-3">
                <strong>Important:</strong> SMS consent is not shared with third parties. Message frequency varies. 
                Message &amp; data rates may apply. Reply STOP to opt out, HELP for help.
              </p>
              <p className="text-teal-800">
                When you provide your phone number and consent to SMS communication, we may send you text messages 
                about property evaluations, cash offers, and related services. You can opt out at any time by 
                replying &quot;STOP&quot; to any message.
              </p>
            </div>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Data Security</h3>
            <p className="text-charcoal-700 mb-6">
              We implement appropriate security measures to protect your personal information against unauthorized 
              access, alteration, disclosure, or destruction. However, no method of transmission over the internet 
              or electronic storage is 100% secure.
            </p>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Your Rights</h3>
            <p className="text-charcoal-700 mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside text-charcoal-700 mb-6 space-y-2">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Opt out of SMS communications</li>
              <li>Withdraw consent at any time</li>
            </ul>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Cookies and Tracking</h3>
            <p className="text-charcoal-700 mb-6">
              We may use cookies and similar tracking technologies to enhance your experience on our website. 
              You can control cookie settings through your browser preferences.
            </p>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Changes to This Policy</h3>
            <p className="text-charcoal-700 mb-6">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting 
              the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
            </p>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Contact Us</h3>
            <p className="text-charcoal-700 mb-4">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-charcoal-50 rounded-lg p-6">
              <p className="text-charcoal-700 mb-2">
                <strong>Nozar Property Group LLC</strong>
              </p>
              <p className="text-charcoal-700 mb-2">
                Phone: (555) 123-4567
              </p>
              <p className="text-charcoal-700">
                Email: info@nozarpropertygroup.com
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
