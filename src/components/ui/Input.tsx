"use client";

import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = "", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label className="text-sm font-medium text-[#111111]">{label}</label>
        )}
        <input
          ref={ref}
          className={`
            w-full px-4 py-3
            bg-white
            border border-[#E5E4E0] rounded
            text-[#111111] text-base
            placeholder:text-[#6B6B6B]
            transition-all duration-150 ease-in-out
            focus:outline-none focus:border-[#8B0000] focus:ring-1 focus:ring-[#8B0000]
            disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-[#F7F6F3]
            ${error ? "border-[#8B0000] focus:border-[#8B0000]" : ""}
            ${className}
          `}
          {...props}
        />
        {error && <p className="text-sm text-[#8B0000]">{error}</p>}
        {helperText && !error && (
          <p className="text-sm text-[#6B6B6B]">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
