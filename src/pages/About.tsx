import { LuBuilding, LuTarget, LuAward, LuUsers, LuTruck, LuShield, LuGlobe, LuHeadphones } from 'react-icons/lu';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8">
        <div className="flex items-center mb-8">
          <LuBuilding className="h-8 w-8 text-[#40E0D0] mr-3" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">About SECRAB</h1>
        </div>

        <div className="prose dark:prose-invert max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Our Story</h2>
            <div className="bg-[#40E0D0]/5 dark:bg-[#40E0D0]/10 rounded-lg p-6">
              <p className="text-gray-600 dark:text-gray-300">
                SECRAB was founded with a vision to revolutionize the auto parts industry in the UAE. We recognized the need for a reliable, transparent, and efficient marketplace where buyers could find quality used auto parts with confidence. Our platform connects verified sellers with buyers, ensuring every transaction is secure and every part meets our strict quality standards.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Our Mission</h2>
            <div className="flex items-center space-x-4 mb-6">
              <LuTarget className="h-6 w-6 text-[#40E0D0]" />
              <p className="text-gray-600 dark:text-gray-300">
                To provide the most trusted and efficient marketplace for quality used auto parts in the UAE, ensuring reliability, authenticity, and customer satisfaction in every transaction.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Why Choose SECRAB?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <LuShield className="h-6 w-6 text-[#40E0D0] mr-2" />
                  <h3 className="font-medium text-gray-900 dark:text-white">Quality Assurance</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  Every part on our platform is verified and checked for quality before listing.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <LuTruck className="h-6 w-6 text-[#40E0D0] mr-2" />
                  <h3 className="font-medium text-gray-900 dark:text-white">Fast Delivery</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  Efficient logistics network ensuring quick delivery across the UAE.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <LuAward className="h-6 w-6 text-[#40E0D0] mr-2" />
                  <h3 className="font-medium text-gray-900 dark:text-white">Warranty</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  All parts come with warranty coverage for your peace of mind.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <LuUsers className="h-6 w-6 text-[#40E0D0] mr-2" />
                  <h3 className="font-medium text-gray-900 dark:text-white">Expert Support</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  Dedicated team of automotive experts to assist with your queries.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Our Coverage</h2>
            <div className="bg-[#40E0D0]/5 dark:bg-[#40E0D0]/10 rounded-lg p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center mb-4">
                    <LuGlobe className="h-6 w-6 text-[#40E0D0] mr-2" />
                    <h3 className="font-medium text-gray-900 dark:text-white">Service Areas</h3>
                  </div>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                    <li>• Dubai</li>
                    <li>• Abu Dhabi</li>
                    <li>• Sharjah</li>
                    <li>• Ajman</li>
                    <li>• Ras Al Khaimah</li>
                    <li>• Fujairah</li>
                    <li>• Umm Al Quwain</li>
                  </ul>
                </div>
                <div>
                  <div className="flex items-center mb-4">
                    <LuHeadphones className="h-6 w-6 text-[#40E0D0] mr-2" />
                    <h3 className="font-medium text-gray-900 dark:text-white">Support Hours</h3>
                  </div>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                    <li>• Monday - Friday: 8:30 AM - 6:00 PM</li>
                    <li>• Saturday: 9:00 AM - 5:00 PM</li>
                    <li>• 24/7 Online Support</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Contact Us</h2>
            <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg">
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Have questions or need assistance? Our team is here to help:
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