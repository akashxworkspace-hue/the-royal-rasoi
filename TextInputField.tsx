import type { InputHTMLAttributes, ReactNode } from 'react';

interface TextInputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  rightAdornment?: ReactNode;
}

export function TextInputField({
  id,
  label,
  rightAdornment,
  className = '',
  ...props
}: TextInputFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-medium tracking-wide text-espresso-700"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          className={`h-12 w-full rounded-md border border-cream-300 bg-ivory-50/70 px-4 text-sm text-espresso-900 placeholder:text-espresso-400 transition-[border-color,background-color,box-shadow] duration-200 hover:border-beige-300 focus:border-gold-600 focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-gold-300/35 ${
            rightAdornment ? 'pr-12' : ''
          } ${className}`}
          {...props}
        />
        {rightAdornment && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">{rightAdornment}</div>
        )}
      </div>
    </div>
  );
}
