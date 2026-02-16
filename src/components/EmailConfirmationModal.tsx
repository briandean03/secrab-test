import { LuMail } from 'react-icons/lu';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  email: string;
}

export default function EmailConfirmationModal({ isOpen, onClose, email }: Props) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-[#40E0D0]/20 mb-4">
            <LuMail className="h-6 w-6 text-[#40E0D0]" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Verify your email address
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            We've sent a verification email to:
            <br />
            <span className="font-medium text-gray-900 dark:text-white">{email}</span>
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Please check your inbox and click the verification link to activate your account.
            You won't be able to log in until your email is verified.
          </p>
          <button
            onClick={onClose}
            className="w-full bg-[#40E0D0] text-white py-2 px-4 rounded-md hover:bg-[#20B2AA] transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}