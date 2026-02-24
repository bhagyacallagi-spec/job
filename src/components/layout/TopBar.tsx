"use client";

import Badge from "@/components/ui/Badge";

interface TopBarProps {
  currentStep?: number;
  totalSteps?: number;
  status?: "not-started" | "in-progress" | "shipped";
}

export default function TopBar({
  currentStep = 1,
  totalSteps = 5,
  status = "in-progress",
}: TopBarProps) {
  const statusConfig = {
    "not-started": { label: "Not Started", variant: "default" as const },
    "in-progress": { label: "In Progress", variant: "warning" as const },
    shipped: { label: "Shipped", variant: "success" as const },
  };

  const { label, variant } = statusConfig[status];

  return (
    <header className="w-full bg-white border-b border-[#E5E4E0]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">
          {/* Left: App name */}
          <div className="flex items-center">
            <span className="font-serif text-xl font-medium text-[#111111]">
              Job Notification App
            </span>
          </div>

          {/* Center: Progress indicator */}
          <div className="hidden md:flex items-center">
            <span className="text-sm text-[#6B6B6B]">
              Step {currentStep} / {totalSteps}
            </span>
          </div>

          {/* Right: Status badge */}
          <div className="flex items-center">
            <Badge variant={variant} size="md">
              {label}
            </Badge>
          </div>
        </div>
      </div>
    </header>
  );
}
