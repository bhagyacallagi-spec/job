"use client";

interface ContextHeaderProps {
  title: string;
  subtitle?: string;
}

export default function ContextHeader({ title, subtitle }: ContextHeaderProps) {
  return (
    <div className="w-full py-10 border-b border-[#E5E4E0]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <h1 className="font-serif text-4xl font-medium text-[#111111] tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 text-lg text-[#6B6B6B] max-w-[720px]">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
