import React from 'react';
import { IoMdMail } from 'react-icons/io';
import { motion } from 'framer-motion';
interface ShowVerificationMessageProps {
  resendTimer: number;
  handleResendEmail: () => void;
}

const ShowVerificationMessage: React.FC<ShowVerificationMessageProps> = ({ resendTimer, handleResendEmail }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto mt-8 p-6 bg-white rounded-xl "
    >
      <div className="flex flex-col items-center space-y-6">
        {/* Icon Container with Gradient Background */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#40E0D0] to-[#20B2AA] rounded-full opacity-10 animate-pulse" />
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="relative p-4"
          >
            <IoMdMail className="h-16 w-16 text-[#20B2AA]" />
          </motion.div>
        </div>

        {/* Message */}
        <div className="text-center space-y-2">
          <h3 className="text-xl font-semibold text-gray-800">
            Check Your Email
          </h3>
          <p className="text-gray-600">
            We've sent a verification link to your email address. Please check your inbox to complete the verification process.
          </p>
        </div>

        {/* Resend Button */}
        <motion.button
          whileHover={{ scale: resendTimer > 0 ? 1 : 1.02 }}
          whileTap={{ scale: resendTimer > 0 ? 1 : 0.98 }}
          onClick={handleResendEmail}
          disabled={resendTimer > 0}
          className={`
            w-full px-6 py-3 rounded-lg font-medium transition-all duration-200
            ${resendTimer > 0
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-[#40E0D0] to-[#20B2AA] text-white hover:shadow-lg hover:opacity-90'
            }
          `}
        >
          {resendTimer > 0
            ? `Resend available in ${resendTimer}s`
            : 'Resend Verification Email'
          }

        </motion.button>

        {/* Additional Info */}
        <p className="text-sm text-gray-500 text-left">
         No need to hurry, email can be confirmed anytime
        </p>
        <p className="text-sm text-gray-500">
          Didn't receive the email? Check your spam folder or try resending.
        </p>
      </div>
    </motion.div>
  );
};

export default ShowVerificationMessage;