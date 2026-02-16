import { useTheme } from '../context/ThemeContext';

export default function Logo({ className = "h-8 w-8" }: { className?: string }) {
  const { isDarkMode } = useTheme();

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#40E0D0" />
          <stop offset="100%" stopColor="#20B2AA" />
        </linearGradient>
      </defs>
      <path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
        fill={isDarkMode ? '#1F2937' : '#F3F4F6'}
      />
      <path
        d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"
        fill="url(#logoGradient)"
      />
      <path
        d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"
        fill={isDarkMode ? '#F3F4F6' : '#1F2937'}
      />
    </svg>
  );
}