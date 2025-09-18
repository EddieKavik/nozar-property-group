import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Nozar Property Group LLC</h3>
                <p className="text-charcoal-300 text-sm">
                  Improving neighborhoods, one property at a time.
                </p>
              </div>
            </div>
            <p className="text-charcoal-300 text-sm">
              We are real estate investors focused on buying distressed and abandoned properties. 
              Our mission is to renovate and restore homes, improving neighborhoods and creating 
              opportunities for property owners.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="#about" 
                  className="text-charcoal-300 hover:text-teal-400 transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  href="#how-it-works" 
                  className="text-charcoal-300 hover:text-teal-400 transition-colors duration-200"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link 
                  href="#testimonials" 
                  className="text-charcoal-300 hover:text-teal-400 transition-colors duration-200"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link 
                  href="#contact" 
                  className="text-charcoal-300 hover:text-teal-400 transition-colors duration-200"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/privacy-policy" 
                  className="text-charcoal-300 hover:text-teal-400 transition-colors duration-200"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link 
                  href="/terms" 
                  className="text-charcoal-300 hover:text-teal-400 transition-colors duration-200"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
            <div className="pt-4">
              <h5 className="font-semibold mb-2">Contact Info</h5>
              <p className="text-charcoal-300 text-sm">
                Phone: (555) 123-4567
              </p>
              <p className="text-charcoal-300 text-sm">
                Email: info@nozarpropertygroup.com
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-charcoal-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-charcoal-300 text-sm">
              © 2025 Nozar Property Group LLC. All Rights Reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link 
                href="/privacy-policy" 
                className="text-charcoal-300 hover:text-teal-400 transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link 
                href="/terms" 
                className="text-charcoal-300 hover:text-teal-400 transition-colors duration-200"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
