"use client";

import React, { useRef } from "react";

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

type MagneticElement = HTMLAnchorElement | HTMLButtonElement;

const MAGNETIC_MAX_OFFSET = 4;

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
  const elementRef = useRef<MagneticElement | null>(null);

  const handlePointerMove = (event: React.PointerEvent<MagneticElement>) => {
    if (event.pointerType !== "mouse") return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const element = elementRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const relativeX = event.clientX - (rect.left + rect.width / 2);
    const relativeY = event.clientY - (rect.top + rect.height / 2);
    const offsetX = Math.max(
      -MAGNETIC_MAX_OFFSET,
      Math.min(MAGNETIC_MAX_OFFSET, relativeX * 0.16)
    );
    const offsetY = Math.max(
      -MAGNETIC_MAX_OFFSET,
      Math.min(MAGNETIC_MAX_OFFSET, relativeY * 0.22)
    );

    element.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
  };

  const handlePointerLeave = () => {
    const element = elementRef.current;
    if (element) {
      element.style.transform = "translate3d(0, 0, 0)";
    }
  };

  const baseClasses =
    "inline-flex items-center justify-center font-semibold rounded-full px-5 py-2.5 text-base tracking-wide transition-[transform,background-color,border-color,color,box-shadow,opacity] duration-150 ease-out will-change-transform cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary motion-reduce:transition-none";

  const variantClasses = {
    primary:
      "bg-primary text-secondary border border-primary shadow-[0_1px_2px_rgba(23,27,31,0.2)] hover:bg-primary-elevated hover:shadow-[0_6px_14px_-6px_rgba(23,27,31,0.35)] active:opacity-90",
    secondary:
      "bg-surface-elevated text-primary border border-primary/30 shadow-[0_1px_2px_rgba(23,27,31,0.06)] hover:border-primary hover:bg-primary hover:text-secondary active:opacity-90",
    outline:
      "bg-transparent text-primary border border-primary/35 hover:border-primary hover:bg-primary/5 active:opacity-90",
    red: "bg-red-700 text-white border border-red-800/40 hover:bg-red-800 active:opacity-90",
  }[variant];

  const combinedClasses = `${baseClasses} ${variantClasses} ${className}`;

  if (href) {
    if (download || target === "_blank" || href.startsWith("mailto:") || href.startsWith("http")) {
      return (
        <a
          ref={(node) => {
            elementRef.current = node;
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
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
      <Link
        ref={(node) => {
          elementRef.current = node;
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        href={href}
        className={combinedClasses}
        aria-label={ariaLabel}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={(node) => {
        elementRef.current = node;
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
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
