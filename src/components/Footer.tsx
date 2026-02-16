import { LuMail,LuPhone,LuClock,LuMapPin } from "react-icons/lu";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12"> {/* Changed from max-w-7xl */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <h3 className="text-xl font-semibold text-white logo-text">neuraia</h3>
            </div>
            <div className="flex items-start space-x-2 mb-3">
              <LuMapPin className="h-5 w-5 mt-1 text-indigo-400" />
              <div>
                <p>Neuraia Digital</p>
                <p>Dubai Silicon Oasis</p>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <LuPhone className="h-5 w-5 text-indigo-400" />
                <p>Tel: +971 4 333 5105</p>
              </div>
              <div className="flex items-center space-x-2">
                <LuMail className="h-5 w-5 text-indigo-400" />
                <a href="mailto:transform@neuraia.digital" className="hover:text-indigo-400 transition-colors">
                  transform@neuraia.digital
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <LuClock className="h-5 w-5 text-indigo-400" />
                <p>8:30AM - 6PM Mon to Fri</p>
              </div>
            </div>
          </div>

          {/* Product Inquiries */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Product Inquiries</h3>
            <div className="flex items-center space-x-2 mb-3">
              <LuPhone className="h-5 w-5 text-indigo-400" />
              <div>
                <p>Call Zaid:</p>
                <a href="tel:+971568267064" className="hover:text-indigo-400 transition-colors">
                  +971 56 826 7064
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm">
              <a href="https://www.neuraia.digital" className="hover:text-indigo-400 transition-colors">
                www.neuraia.digital
              </a>
            </div>
            <div className="text-sm text-gray-500">
              This website is designed by an AI agent
            </div>
            <div className="text-sm">
              © {new Date().getFullYear()} Neuraia Digital. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}