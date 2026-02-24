"use client";

import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
}

export default function Card({
  children,
  className = "",
  padding = "md",
}: CardProps) {
  const paddings = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-10",
  };

  return (
    <div
      className={`
        bg-white
        border border-[#E5E4E0] rounded
        ${paddings[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
