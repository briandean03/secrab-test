import { LuShield, LuTriangleAlert } from 'react-icons/lu';
import { CiCircleCheck } from "react-icons/ci";

export default function TermsOfService() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8">
        <div className="flex items-center mb-8">
          <LuShield className="h-8 w-8 text-[#40E0D0] mr-3" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white print:!text-red-600">Terms of Service</h1>
        </div>

        <div className="prose dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">1. Introduction</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Welcome to SECRAB Auto Parts Marketplace. By accessing our website, you agree to these terms of service. Please read them carefully before using our platform.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">2. User Accounts</h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <CiCircleCheck className="h-5 w-5 text-green-500 mt-1 mr-3" />
                <p className="text-gray-600 dark:text-gray-300">You must be at least 18 years old to use this service</p>
              </div>
              <div className="flex items-start">
                <CiCircleCheck className="h-5 w-5 text-green-500 mt-1 mr-3" />
                <p className="text-gray-600 dark:text-gray-300">You are responsible for maintaining the security of your account</p>
              </div>
              <div className="flex items-start">
                <CiCircleCheck className="h-5 w-5 text-green-500 mt-1 mr-3" />
                <p className="text-gray-600 dark:text-gray-300">You must provide accurate and complete information when creating an account</p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">3. Product Listings</h2>
            <div className="bg-[#40E0D0]/5 dark:bg-[#40E0D0]/10 rounded-lg p-6 mb-6">
              <p className="text-gray-700 dark:text-gray-200">
                All product listings must be accurate and include:
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center text-gray-600 dark:text-gray-300">
                  <span className="h-2 w-2 bg-[#40E0D0] rounded-full mr-3"></span>
                  Accurate description of the part
                </li>
                <li className="flex items-center text-gray-600 dark:text-gray-300">
                  <span className="h-2 w-2 bg-[#40E0D0] rounded-full mr-3"></span>
                  Clear photos showing the condition
                </li>
                <li className="flex items-center text-gray-600 dark:text-gray-300">
                  <span className="h-2 w-2 bg-[#40E0D0] rounded-full mr-3"></span>
                  Correct pricing information
                </li>
                <li className="flex items-center text-gray-600 dark:text-gray-300">
                  <span className="h-2 w-2 bg-[#40E0D0] rounded-full mr-3"></span>
                  Warranty information if applicable
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">4. Shipping & Returns</h2>
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-300">
                Our shipping and returns policy includes:
              </p>
              <div className="grid grid-cols-1 gap-6">
                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">Shipping Times</h3>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <li>• Standard delivery - Local Stock: 2-3 business days</li>
                    <li>• Express delivery - Local Stock: Same business day (order before 9AM)</li>
                    <li>• Priority delivery - Foreign Stock: 4-6 business days</li>
                    <li>• International shipping: 8-12 business days</li>
                  </ul>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">Returns</h3>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <li>• Return window is as per the warranty period indicated in the product card and page</li>
                    <li>• Must be in original condition</li>
                    <li>• Return shipping paid by SECRAB. However, packaging is the Customer's responsibility</li>
                    <li>• Refunds are made within 14 days credited to the Customer's payment method</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">5. Prohibited Activities</h2>
            <div className="space-y-4">
              {[
                'Posting false or misleading information',
                'Engaging in fraudulent activities',
                'Harassing other users',
                'Violating intellectual property rights'
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <LuTriangleAlert className="h-5 w-5 text-red-500 mt-1 mr-3" />
                  <p className="text-gray-600 dark:text-gray-300">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">6. Contact Information</h2>
            <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg">
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="space-y-2 text-gray-600 dark:text-gray-300">
                <p>Email: support@secrab.store</p>
                <p>Phone: +971 56 105 4251</p>
                <p>Address: Dubai Silicon Oasis, Dubai, UAE</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}