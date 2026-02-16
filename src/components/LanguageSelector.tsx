import { useLanguage } from '../context/LanguageContext';
import { languages, Language } from '../i18n';
import { LuGlobe } from "react-icons/lu";

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="relative group">
      <button className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-[#40E0D0] dark:hover:text-[#40E0D0]">
        <LuGlobe className="h-5 w-5" />
        <span className="text-sm font-medium">{languages[language]}</span>
      </button>
      <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
        {Object.entries(languages).map(([code, name]) => (
          <button
            key={code}
            onClick={() => setLanguage(code as Language)}
            className={`block w-full text-left px-4 py-2 text-sm ${
              language === code
                ? 'text-[#40E0D0] bg-gray-100 dark:bg-gray-700'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}