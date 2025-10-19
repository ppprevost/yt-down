import { Language } from '../translations';

interface LanguageButtonProps {
  currentLanguage: Language;
  targetLanguage: Language;
  flag: string;
  label: string;
  onClick: (language: Language) => void;
}

export function LanguageButton({ currentLanguage, targetLanguage, flag, label, onClick }: LanguageButtonProps) {
  const isActive = currentLanguage === targetLanguage;

  return (
    <button
      className={`px-4 py-2 rounded-lg cursor-pointer text-sm font-bold transition-all duration-300 border-2 ${
        isActive
          ? 'bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white border-[#667eea] shadow-[0_4px_12px_rgba(102,126,234,0.4)]'
          : 'bg-gray-200 text-gray-800 border-transparent hover:bg-gray-300 hover:-translate-y-0.5'
      }`}
      onClick={() => onClick(targetLanguage)}
    >
      {flag} {label}
    </button>
  );
}
