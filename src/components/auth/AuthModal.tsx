import { useEffect, useState } from 'react';
import { LuX } from "react-icons/lu";
import SignInForm from './SignInForm';
import SignUpForm from './SignUpForm';
import EmailConfirmationModal from '../EmailConfirmationModal';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import ShowVerificationMessage from './ShowVerificationMessage';
import ForgotPasswordForm from './ForgotPasswordForm';
import { Link } from 'react-router-dom';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'signin' | 'signup';
}

export default function AuthModal({ isOpen, onClose, initialMode }: Props) {
  const [mode, setMode] = useState<'signin' | 'signup' | 'verification' | 'forgotPassword'>();
  const { showEmailConfirmation, setShowEmailConfirmation, pendingEmail, showVerificationMessage, setShowVerificationMessage, resendTimer, setResendTimer, authModalMode } = useAuth();

  useEffect(() => {
    setMode(initialMode);
  }, [isOpen]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendTimer > 0) {
      timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendTimer, setResendTimer]);

  const handleResendEmail = async () => {
    const pendingEmail = localStorage.getItem('pendingEmail');
    if (!pendingEmail) {
      toast.error("No pending email found. Please try again.");
      return;
    }

    setResendTimer(120);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/wp-json/wp/v2/resend-verification`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: pendingEmail }),
      });

      const data = await response.json();
      if (response.ok) {
        toast.success("A new verification email has been sent!");
      } else {
        toast.error(`❌ Error: ${data.message}`);
      }
    } catch (error) {
      toast.error("❌ Network error. Please try again.");
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md max-h-[90vh] relative overflow-hidden shadow-xl">
          <div className="p-6 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent"
            style={{ maxHeight: 'calc(90vh - 2rem)' }}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {mode === 'signin' ? 'Sign In' : mode === 'signup' ? 'Create Account' : mode === 'verification' ? 'Verify Email' : 'Forgot Password'}
              </h2>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              >
                <LuX className="h-6 w-6" />
              </button>
            </div>

            {mode === 'signin' ? (
              <SignInForm onClose={onClose} />
            ) : mode === 'signup' ? (
              <SignUpForm onClose={onClose} />
            ) : mode === 'verification' ? (
              <ShowVerificationMessage
                resendTimer={resendTimer}
                handleResendEmail={handleResendEmail}
              />
            ) : (
              <ForgotPasswordForm onClose={onClose} />
            )}

            <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
              {mode === 'signin' ? (
                <>
                  Don't have an account?{' '}
                  <button
                    onClick={() => setMode('signup')}
                    className="text-[#40E0D0] hover:text-[#20B2AA] font-medium transition-colors"
                  >
                    Sign up
                  </button>
                  <br />
                  <br />

                  <button
                    onClick={() => setMode('forgotPassword')}
                    className="text-[#40E0D0] hover:text-[#20B2AA] font-medium transition-colors"
                  >
                    Forgot your password?
                  </button>
                </>
              ) : (
                <>
                  {mode !== 'verification' && 'Already have an account? '}
                  <button
                    onClick={() => setMode('signin')}
                    className="text-[#40E0D0] hover:text-[#20B2AA] font-medium transition-colors"
                  >
                    Sign in
                  </button>
                </>
              )}
            </div>

            {mode === 'signup' && (
              <div className="mt-4 text-xs text-center text-gray-500 dark:text-gray-400">
                By signing up, you agree to our{' '}
                <Link
                  to="/terms"
                  onClick={onClose}
                  className="text-[#40E0D0] hover:text-[#20B2AA] font-medium transition-colors"
                >
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link
                  to="/privacy"
                  onClick={onClose}
                  className="text-[#40E0D0] hover:text-[#20B2AA] font-medium transition-colors"
                >
                  Privacy Policy
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}