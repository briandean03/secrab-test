import { useState, FormEvent } from 'react';

import { LuCalendar,LuClock,LuLoaderCircle } from "react-icons/lu";

import { addDays, setHours, setMinutes, isWeekend, format } from 'date-fns';
import toast from 'react-hot-toast';

const WORKING_HOURS = {
  start: 8.5,
  end: 18,
};

export default function DemoScheduler() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const maxDate = addDays(today, 30);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = new Date(e.target.value);
    if (!isWeekend(date)) {
      setSelectedDate(date);
    } else {
      toast.error('Please select a weekday');
    }
  };

  const getTimeSlots = () => {
    if (!selectedDate) return [];

    const slots = [];
    for (let hour = WORKING_HOURS.start; hour < WORKING_HOURS.end; hour += 0.5) {
      const wholeHour = Math.floor(hour);
      const minutes = (hour % 1) * 60;
      const time = setMinutes(setHours(selectedDate, wholeHour), minutes);
      slots.push(time);
    }
    return slots;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedDate) {
      toast.error('Please select a date and time');
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Demo scheduled successfully! We will send you a confirmation email.');
      setEmail('');
      setSelectedDate(null);
    } catch (error) {
      toast.error('Failed to schedule demo. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-32 transition-colors">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8">
          <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-8">Schedule a Demo</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select Date *
              </label>
              <div className="relative">
                <LuCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-10" size={20} />
                <input
                  type="date"
                  min={addDays(today, 1).toISOString().split('T')[0]}
                  max={maxDate.toISOString().split('T')[0]}
                  onChange={handleDateChange}
                  className="block w-full pl-10 rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            {selectedDate && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Select Time *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {getTimeSlots().map((time) => (
                    <button
                      key={time.toISOString()}
                      type="button"
                      onClick={() => setSelectedDate(time)}
                      className={`flex items-center justify-center px-3 py-2 border rounded-md text-sm ${
                        selectedDate.getTime() === time.getTime()
                          ? 'bg-indigo-600 dark:bg-indigo-500 text-white border-indigo-600 dark:border-indigo-500'
                          : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-indigo-500 dark:hover:border-indigo-400'
                      } transition-colors`}
                    >
                      <LuClock size={16} className="mr-1" />
                      {format(time, 'h:mm a')}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting || !selectedDate || !email}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-colors"
            >
              {isSubmitting ? (
                <LuLoaderCircle className="animate-spin h-5 w-5" />
              ) : (
                'Schedule Demo'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}