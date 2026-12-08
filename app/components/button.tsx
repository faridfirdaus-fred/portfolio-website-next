import React from "react";

import Link from "next/link";

interface ButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "outline" | "red";
  type?: "button" | "submit" | "reset";
  href?: string;
  disabled?: boolean;
  target?: string;
  rel?: string;
  download?: boolean | string;
  "aria-label"?: string;
}

const Button: React.FC<ButtonProps> = ({
  onClick,
  children,
  className = "",
  variant = "primary",
  type = "button",
  href,
  disabled = false,
  target,
  rel,
  download,
  "aria-label": ariaLabel,
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-semibold rounded-full px-5 py-2.5 text-base tracking-wide transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary";

  const variantClasses = {
    primary:
      "bg-gradient-to-b from-[#2B1A1D] to-[#1D1113] text-secondary border border-primary/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2px_6px_-1px_rgba(32,19,21,0.28),0_1px_2px_rgba(32,19,21,0.2)] hover:from-[#331F23] hover:to-[#201315] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_18px_-6px_rgba(32,19,21,0.36)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]",
    secondary:
      "bg-gradient-to-b from-[#F4F2EE] to-[#EAE7E2] text-primary border border-primary/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_3px_rgba(32,19,21,0.08)] hover:border-primary hover:from-[#2B1A1D] hover:to-[#1D1113] hover:text-secondary hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_6px_16px_-6px_rgba(32,19,21,0.3)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985]",
    outline:
      "bg-transparent text-primary border border-primary/35 hover:border-primary hover:bg-primary/5 active:scale-[0.985]",
    red: "bg-red-700 text-white border border-red-800/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_2px_6px_rgba(127,29,29,0.25)] hover:bg-red-800 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985]",
  }[variant];

  const combinedClasses = `${baseClasses} ${variantClasses} ${className}`;

  if (href) {
    if (download || target === "_blank" || href.startsWith("mailto:") || href.startsWith("http")) {
      return (
        <a
          href={href}
          target={target}
          rel={rel}
          download={download}
          className={combinedClasses}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
};

export default Button;
