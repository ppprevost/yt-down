interface Option {
  value: string;
  label: string;
}

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  label: string;
  hint?: string;
}

export function Select({ value, onChange, options, label, hint }: SelectProps) {
  return (
    <div className="mb-5">
      <label className="block font-bold text-gray-800 mb-2">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-sm bg-white cursor-pointer transition-all duration-300 appearance-none focus:outline-none focus:border-[#667eea] focus:ring-2 focus:ring-[#667eea] focus:ring-opacity-20"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </div>
      </div>
      {hint && <small className="block mt-2 text-gray-600 text-xs">{hint}</small>}
    </div>
  );
}
