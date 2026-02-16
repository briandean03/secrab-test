
import { LuBrain,LuWorkflow,LuZap,LuChartBar ,LuShield,LuUsers } from "react-icons/lu";
const features = [
  {
    name: 'AI Dashboarding & Reporting',
    description: 'Seamlessly integrate AI capabilities into your existing business workflows and systems.',
    icon: LuBrain
  },
  {
    name: 'AI Delay Notification & Claims',
    description: 'Automate repetitive tasks and streamline operations with intelligent workflow automation.',
    icon: LuWorkflow
  },
  {
    name: 'AI Site Material Control',
    description: 'Get actionable insights with real-time data analytics and predictive modeling.',
    icon: LuChartBar
  },
  {
    name: 'AI Manpower Control',
    description: 'Fast deployment with minimal disruption to your existing operations.',
    icon: LuZap
  },
  {
    name: 'Enterprise Security',
    description: 'Bank-grade security with end-to-end encryption and compliance measures.',
    icon: LuShield
  },
  {
    name: 'Scalable Solutions',
    description: 'Solutions that grow with your business, from startups to enterprise-scale operations.',
    icon: LuUsers
  }
];

export default function Features() {
  return (
    <div id="features" className="py-24 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-indigo-600 dark:text-indigo-400 font-semibold tracking-wide uppercase">Features</h2>
          <p className="mt-2 text-3xl leading-8 tracking-tight text-gray-900 dark:text-white sm:text-4xl hero-heading">
            Enabling AI into Construction Business
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 lg:mx-auto">
            AI integration aimed at reducing your overhead costs by 2 to 3%, reducing material waste, and cost of manpower
          </p>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="relative">
                <div className="relative bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <div className="absolute -top-4 left-4">
                    <span className="inline-flex items-center justify-center p-3 bg-indigo-500 dark:bg-indigo-600 rounded-md shadow-lg">
                      <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="pt-8">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">{feature.name}</h3>
                    <p className="mt-2 text-gray-500 dark:text-gray-400">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}