import { Link } from 'react-router-dom';
import { LuArrowRight,LuSparkles } from "react-icons/lu";

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-5xl mx-auto">
        <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:pb-28 xl:pb-32 pt-20">
          <main className="mt-10 mx-auto max-w-5xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            {/* Text content */}
            <div className="sm:text-center">
              <h1 className="hero-heading text-4xl tracking-tight sm:text-5xl md:text-6xl">
                <span className="block text-gray-900 dark:text-white transition-colors">Construction Business</span>
                <span className="block text-indigo-600 dark:text-indigo-400 font-medium transition-colors">Transformation with AI zero tasking</span>
              </h1>
              <p className="mt-3 text-base text-gray-500 dark:text-gray-400 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl transition-colors">
                Introducing DBP6 Project AI to fully automate progress reporting, construction delay notifications, delay analysis, and interim claim submissions
              </p>

              {/* Image for desktop - hidden on mobile */}
              <div className="hidden lg:block mt-8">
                <img
                  className="w-full h-[400px] object-cover rounded-lg shadow-xl"
                  src="https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&q=80"
                  alt="AI Humanoid Visualization"
                />
              </div>

              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center">
                <div className="rounded-md shadow">
                  <Link
                    to="/join"
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 md:py-4 md:text-lg md:px-10 transition-colors"
                  >
                    Join the Crowd <LuArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <Link
                    to="/schedule-demo"
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-900 hover:bg-indigo-200 dark:hover:bg-indigo-800 md:py-4 md:text-lg md:px-10 transition-colors"
                  >
                    Schedule Demo <LuSparkles className="ml-2 h-5 w-5" />
                  </Link>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Image for mobile only */}
      <div className="lg:hidden">
        <img
          className="h-56 w-full object-cover sm:h-72 md:h-96"
          src="https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&q=80"
          alt="AI Humanoid Visualization"
        />
      </div>
    </div>
  );
}