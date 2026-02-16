import { motion } from 'framer-motion';
import { useEffect, useState } from "react";
import { toast } from 'react-hot-toast';
import { useSearchParams, useNavigate } from "react-router-dom";
import { Loader } from '../components/Loader';

const EmailVerify = () => {
    const [searchParams] = useSearchParams();
    const [status, setStatus] = useState("Verifying...");
    const [showResend, setShowResend] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();
    const [email, setEmail] = useState("");

    useEffect(() => {
        const verifyEmail = async () => {
            const verify_email = searchParams.get("verify_email");
            const user_id = searchParams.get("user_id");
            console.log(verify_email, user_id);

            if (!verify_email || !user_id) {
                setStatus("Invalid verification link.");
                setIsLoading(false);
                return;
            }

            try {
                const response = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/wp-json/custom/v1/verify-email?verify_email=${verify_email}&user_id=${user_id}`
                );

                if (response.ok) {
                    setStatus("Email Verified Successfully!");
                    setTimeout(() => {
                        navigate("/");
                    }, 2000); // Navigate to home page after 2 seconds
                } else {
                    setStatus("Verification Failed. Invalid or expired link.");
                    setShowResend(true);
                }
            } catch (error) {
                setStatus("Network error. Please try again.");
            } finally {
                setIsLoading(false);
            }
        };

        verifyEmail();
    }, [searchParams, navigate]);

    const resendVerificationEmail = async () => {
        if (!email) {
            toast.error("Please enter your email.");
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/wp-json/wp/v2/resend-verification`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();
            if (response.ok) {
                toast.success("A new verification email has been sent!");
            } else {
                toast.error(`Error: ${data.message}`);
            }
        } catch (error) {
            toast.error("Network error. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg"
            >
                <div className="text-center mb-6">
                    {isLoading ? (
                        <div className="mb-4">
                            <Loader />
                        </div>
                    ) : (
                        <motion.div
                            initial={{ scale: 0.5 }}
                            animate={{ scale: 1 }}
                            className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-[#40E0D0] to-[#20B2AA] rounded-full flex items-center justify-center"
                        >
                            <svg
                                className="w-8 h-8 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                />
                            </svg>
                        </motion.div>
                    )}
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">{status}</h2>
                </div>

                {showResend && !isLoading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-4"
                    >
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#40E0D0] focus:border-transparent outline-none transition-all duration-200"
                            />
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={resendVerificationEmail}
                            disabled={isLoading}
                            className="w-full py-3 px-4 bg-gradient-to-r from-[#40E0D0] to-[#20B2AA] text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Resend Verification Email
                        </motion.button>
                        <p className="text-sm text-gray-500 text-center mt-4">
                            Didn't receive the email? Check your spam folder or try resending.
                        </p>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
};

export default EmailVerify;