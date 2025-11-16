import React, { useState, forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      className = "",
      disabled,
      onMouseEnter,
      onMouseLeave,
      ...props
    },
    ref
  ) => {
    const [isHovered, setIsHovered] = useState(false);

    const variantStyles: Record<ButtonVariant, string> = {
      primary: "bg-violet-600 hover:bg-violet-500 text-white",
      secondary: "bg-purple-600 hover:bg-purple-500 text-white",
      outline:
        "bg-transparent border-2 border-violet-500 text-violet-400 hover:bg-violet-500/10",
      ghost: "bg-transparent text-violet-400 hover:bg-violet-500/20",
    };

    const sizeStyles: Record<ButtonSize, string> = {
      sm: "py-2 px-4 text-sm",
      md: "py-3 px-6 text-base",
      lg: "py-4 px-8 text-lg",
    };

    const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
      setIsHovered(true);
      onMouseEnter?.(e);
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
      setIsHovered(false);
      onMouseLeave?.(e);
    };

    return (
      <button
        ref={ref}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        disabled={disabled || isLoading}
        className={`${fullWidth ? "w-full" : ""} ${variantStyles[variant]} ${
          sizeStyles[size]
        } font-bold rounded-xl transition-all duration-300 flex items-center justify-center group disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
        style={{
          boxShadow:
            isHovered && variant === "primary"
              ? "0 10px 40px rgba(139, 92, 246, 0.5)"
              : "none",
        }}
        {...props}
      >
        {isLoading ? (
          <span className="animate-spin inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
        ) : (
          <>
            {leftIcon && <span className="mr-2">{leftIcon}</span>}
            {children}
            {rightIcon && (
              <span
                className={`ml-2 transition-transform duration-300 ${
                  isHovered ? "translate-x-1" : ""
                }`}
              >
                {rightIcon}
              </span>
            )}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
