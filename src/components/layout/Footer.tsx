import { LuMail, LuPhone, LuStore } from 'react-icons/lu';
import Logo from '../Logo';
import { Link } from 'react-router-dom';
import { openPartRequestPopup } from '../PartRequestPopup';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Logo />
              <span className="text-2xl font-bold text-[#40E0D0]">SECRAB</span>
            </div>
            <p className="text-gray-400">
              SECRAB is your trusted marketplace for quality used auto parts.
              We connect buyers with verified sellers to ensure the best deals and reliability.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center">
                <LuPhone className="h-5 w-5 mr-2 text-[#40E0D0]" />
                <a href="tel:+971567629390" className="hover:text-[#40E0D0]">+971 56 105 4251</a>
              </div>
              <div className="flex items-center">
                <LuMail className="h-5 w-5 mr-2 text-[#40E0D0]" />
                <a href="mailto:support@secrab.store" className="hover:text-[#40E0D0]">
                  support@secrab.store
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/orders" className="text-gray-400 hover:text-[#40E0D0]">
                  Order Tracking
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-[#40E0D0]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-[#40E0D0]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-400 hover:text-[#40E0D0]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <button
                  onClick={openPartRequestPopup}
                  className="text-gray-400 hover:text-[#40E0D0] text-left w-full"
                >
                  Cannot find a part?
                </button>
              </li>
              <li>
                <Link to="/vendor/dashboard" className="flex items-center text-[#40E0D0] hover:text-[#20B2AA]">
                  <LuStore className="h-4 w-4 mr-2" />
                  Vendor Zone
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} SECRAB Auto Parts Marketplace. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}