import { motion } from 'framer-motion';

export const Loader = () => {
  return (
    <div className="flex justify-center items-center">
      <motion.div
        className="w-16 h-16 relative"
        animate={{
          rotate: 360
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <div className="absolute w-full h-full border-4 border-[#40E0D0] rounded-full opacity-20"></div>
        <div className="absolute w-full h-full border-4 border-[#20B2AA] rounded-full border-t-transparent animate-spin"></div>
      </motion.div>
    </div>
  );
};