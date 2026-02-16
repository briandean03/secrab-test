import { LuLock, LuCheck, LuShieldCheck, LuUserCheck } from 'react-icons/lu';

export default function Privacy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8">
        <div className="flex items-center mb-8">
          <LuLock className="h-8 w-8 text-[#40E0D0] mr-3" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Privacy Policy</h1>
        </div>

        <div className="prose dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">1. Information We Collect</h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <LuUserCheck className="h-5 w-5 text-[#40E0D0] mt-1 mr-3" />
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">Personal Information</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    We collect information that you provide directly to us, including:
                  </p>
                  <ul className="mt-2 space-y-2 text-gray-600 dark:text-gray-300">
                    <li>• Name and contact information</li>
                    <li>• Shipping and billing addresses</li>
                    <li>• Payment information</li>
                    <li>• Email address and phone number</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">2. How We Use Your Information</h2>
            <div className="bg-[#40E0D0]/5 dark:bg-[#40E0D0]/10 rounded-lg p-6">
              <div className="space-y-4">
                {[
                  'Process your orders and transactions',
                  'Send order confirmations and updates',
                  'Respond to your comments and questions',
                  'Send marketing communications (with your consent)',
                  'Improve our services and user experience',
                  'Protect against fraudulent activities'
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <LuCheck className="h-5 w-5 text-[#40E0D0] mt-1 mr-3" />
                    <p className="text-gray-600 dark:text-gray-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">3. Information Security</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <LuShieldCheck className="h-6 w-6 text-[#40E0D0] mr-2" />
                  <h3 className="font-medium text-gray-900 dark:text-white">Data Protection</h3>
                </div>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li>• Encrypted data transmission</li>
                  <li>• Secure payment processing</li>
                  <li>• Regular security audits</li>
                  <li>• Limited access controls</li>
                </ul>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <LuLock className="h-6 w-6 text-[#40E0D0] mr-2" />
                  <h3 className="font-medium text-gray-900 dark:text-white">Your Rights</h3>
                </div>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li>• Access your data</li>
                  <li>• Request data deletion</li>
                  <li>• Opt-out of marketing</li>
                  <li>• Update your information</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">4. Cookies and Tracking</h2>
            <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg">
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                We use cookies and similar tracking technologies to:
              </p>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Remember your preferences</li>
                <li>• Understand how you use our website</li>
                <li>• Improve our services</li>
                <li>• Provide personalized experiences</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">5. Third-Party Services</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              We may share your information with trusted third parties who assist us in operating our website, conducting our business, or servicing you. These third parties are contractually obligated to keep your information confidential.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">6. Contact Us</h2>
            <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg">
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                If you have any questions about our Privacy Policy, please contact us:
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