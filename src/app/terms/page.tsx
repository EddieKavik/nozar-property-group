import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

export default function TermsAndConditions() {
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
            <h1 className="text-2xl font-bold text-charcoal-900">Terms & Conditions</h1>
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

            <h2 className="text-3xl font-bold text-charcoal-900 mb-6">Terms & Conditions</h2>
            
            <p className="text-charcoal-700 mb-6">
              These Terms and Conditions (&quot;Terms&quot;) govern your use of the Nozar Property Group LLC website 
              and services. By accessing our website or using our services, you agree to be bound by these Terms.
            </p>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Services Description</h3>
            <p className="text-charcoal-700 mb-6">
              Nozar Property Group LLC provides real estate investment services, including but not limited to:
            </p>
            <ul className="list-disc list-inside text-charcoal-700 mb-6 space-y-2">
              <li>Property evaluation and assessment</li>
              <li>Cash offers for distressed and abandoned properties</li>
              <li>Property acquisition and renovation services</li>
              <li>Real estate investment consultation</li>
            </ul>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">SMS Communication Terms</h3>
            <div className="bg-teal-50 border border-teal-200 rounded-lg p-6 mb-6">
              <h4 className="text-lg font-semibold text-teal-900 mb-3">SMS Message Types</h4>
              <p className="text-teal-800 mb-3">
                We may send you the following types of SMS messages:
              </p>
              <ul className="list-disc list-inside text-teal-800 mb-4 space-y-1">
                <li>Property evaluation updates</li>
                <li>Cash offer notifications</li>
                <li>Closing process updates</li>
                <li>Service-related communications</li>
                <li>Appointment reminders</li>
              </ul>
              
              <h4 className="text-lg font-semibold text-teal-900 mb-3">Message Frequency</h4>
              <p className="text-teal-800 mb-3">
                Message frequency varies based on your interaction with our services. You may receive:
              </p>
              <ul className="list-disc list-inside text-teal-800 mb-4 space-y-1">
                <li>Immediate responses to your inquiries</li>
                <li>Follow-up messages within 24-48 hours</li>
                <li>Periodic updates during active transactions</li>
                <li>Occasional service announcements</li>
              </ul>
              
              <h4 className="text-lg font-semibold text-teal-900 mb-3">Message & Data Rates</h4>
              <p className="text-teal-800 mb-3">
                Message & data rates may apply. Standard messaging rates from your carrier will apply. 
                We are not responsible for any charges incurred from your mobile carrier.
              </p>
              
              <h4 className="text-lg font-semibold text-teal-900 mb-3">Opt-Out Instructions</h4>
              <p className="text-teal-800 mb-3">
                To stop receiving SMS messages:
              </p>
              <ul className="list-disc list-inside text-teal-800 mb-4 space-y-1">
                <li>Reply &quot;STOP&quot; to any message</li>
                <li>Call us at (555) 123-4567</li>
                <li>Email us at info@nozarpropertygroup.com</li>
              </ul>
              
              <h4 className="text-lg font-semibold text-teal-900 mb-3">Help & Support</h4>
              <p className="text-teal-800 mb-3">
                For help with SMS messages:
              </p>
              <ul className="list-disc list-inside text-teal-800 mb-4 space-y-1">
                <li>Reply &quot;HELP&quot; to any message</li>
                <li>Visit our support page: <a href="https://www.realtymark.net/agent-bio/jeancodio" className="text-teal-600 hover:text-teal-800 underline" target="_blank" rel="noopener noreferrer">https://www.realtymark.net/agent-bio/jeancodio</a></li>
                <li>Call us at (555) 123-4567</li>
              </ul>
            </div>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Property Evaluations and Offers</h3>
            <p className="text-charcoal-700 mb-4">
              All property evaluations and cash offers are:
            </p>
            <ul className="list-disc list-inside text-charcoal-700 mb-6 space-y-2">
              <li>Subject to property inspection and verification</li>
              <li>Valid for a limited time period (typically 7-14 days)</li>
              <li>Conditional upon accurate property information</li>
              <li>Subject to market conditions and property condition</li>
            </ul>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">No Obligation Policy</h3>
            <p className="text-charcoal-700 mb-6">
              All property evaluations and cash offers are provided with no obligation to sell. You are under 
              no obligation to accept any offer we make. We encourage you to consider all your options before 
              making a decision.
            </p>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Property Information Accuracy</h3>
            <p className="text-charcoal-700 mb-6">
              You are responsible for providing accurate information about your property. Inaccurate or 
              misleading information may affect the validity of our evaluation and offer. We reserve the 
              right to adjust or withdraw offers based on property inspection results.
            </p>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Closing Process</h3>
            <p className="text-charcoal-700 mb-4">
              If you accept our cash offer, the closing process will include:
            </p>
            <ul className="list-disc list-inside text-charcoal-700 mb-6 space-y-2">
              <li>Property title verification</li>
              <li>Final property inspection</li>
              <li>Legal documentation preparation</li>
              <li>Closing coordination with title company</li>
              <li>Funds transfer upon closing</li>
            </ul>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Limitation of Liability</h3>
            <p className="text-charcoal-700 mb-6">
              Nozar Property Group LLC shall not be liable for any indirect, incidental, special, or 
              consequential damages arising from your use of our services or website. Our total liability 
              shall not exceed the amount of any cash offer made for your property.
            </p>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Governing Law</h3>
            <p className="text-charcoal-700 mb-6">
              These Terms shall be governed by and construed in accordance with the laws of the State of 
              Arizona, without regard to conflict of law principles.
            </p>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Changes to Terms</h3>
            <p className="text-charcoal-700 mb-6">
              We reserve the right to modify these Terms at any time. We will notify you of any material 
              changes by posting the updated Terms on our website and updating the &quot;Last updated&quot; date.
            </p>

            <h3 className="text-2xl font-bold text-charcoal-900 mb-4">Contact Information</h3>
            <p className="text-charcoal-700 mb-4">
              If you have any questions about these Terms & Conditions, please contact us:
            </p>
            <div className="bg-charcoal-50 rounded-lg p-6">
              <p className="text-charcoal-700 mb-2">
                <strong>Nozar Property Group LLC</strong>
              </p>
              <p className="text-charcoal-700 mb-2">
                Phone: (555) 123-4567
              </p>
              <p className="text-charcoal-700 mb-2">
                Email: info@nozarpropertygroup.com
              </p>
              <p className="text-charcoal-700">
                Support: <a href="https://www.realtymark.net/agent-bio/jeancodio" className="text-teal-600 hover:text-teal-800 underline" target="_blank" rel="noopener noreferrer">https://www.realtymark.net/agent-bio/jeancodio</a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
