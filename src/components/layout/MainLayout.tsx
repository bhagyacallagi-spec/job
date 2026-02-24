"use client";

import { ReactNode } from "react";
import TopBar from "./TopBar";
import ContextHeader from "./ContextHeader";
import ProofFooter from "./ProofFooter";

interface MainLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  currentStep?: number;
  totalSteps?: number;
  status?: "not-started" | "in-progress" | "shipped";
  secondaryPanel?: ReactNode;
  checklistItems?: { label: string; checked: boolean }[];
}

export default function MainLayout({
  children,
  title,
  subtitle,
  currentStep = 1,
  totalSteps = 5,
  status = "in-progress",
  secondaryPanel,
  checklistItems,
}: MainLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F3]">
      {/* Top Bar */}
      <TopBar
        currentStep={currentStep}
        totalSteps={totalSteps}
        status={status}
      />

      {/* Context Header */}
      <ContextHeader title={title} subtitle={subtitle} />

      {/* Main Content Area */}
      <main className="flex-1 w-full">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
          <div className="flex gap-10">
            {/* Primary Workspace (70%) */}
            <div className="flex-[0.7] min-w-0">{children}</div>

            {/* Secondary Panel (30%) */}
            {secondaryPanel && (
              <div className="flex-[0.3] min-w-0">{secondaryPanel}</div>
            )}
          </div>
        </div>
      </main>

      {/* Proof Footer */}
      <ProofFooter items={checklistItems} />
    </div>
  );
}
