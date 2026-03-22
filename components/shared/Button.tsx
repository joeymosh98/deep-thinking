"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

const sizeStyles: Record<string, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

const variantStyles: Record<string, string> = {
  primary:
    "bg-[#832EC5] text-white rounded-full hover:brightness-110 hover:shadow-[0_0_16px_rgba(131,46,197,0.4)]",
  secondary:
    "bg-transparent border border-[#832EC5] text-[#832EC5] rounded-full hover:bg-[#FCF6FE]",
  ghost:
    "bg-transparent border-none text-[#5A5A70] hover:text-[#832EC5]",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`
          inline-flex items-center justify-center font-medium
          transition-all duration-300 ease-in-out
          cursor-pointer
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${className}
        `}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
