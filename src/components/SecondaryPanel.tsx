"use client";

import { useState } from "react";
import { Card, Button } from "@/components/ui";

export default function SecondaryPanel() {
  const [copied, setCopied] = useState(false);

  const promptText = `Configure your job notification preferences:
- Select job categories
- Set location preferences  
- Choose notification frequency
- Add salary expectations`;

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Step Explanation */}
      <Card padding="md">
        <h3 className="font-serif text-xl font-medium text-[#111111] mb-4">
          Step Overview
        </h3>
        <p className="text-[#6B6B6B] leading-relaxed">
          This step helps you configure your job notification preferences. 
          You will select relevant job categories, set your preferred locations, 
          choose how often you want to receive notifications, and specify your 
          salary expectations.
        </p>
      </Card>

      {/* Copyable Prompt Box */}
      <Card padding="md">
        <h3 className="font-serif text-xl font-medium text-[#111111] mb-4">
          Quick Setup Prompt
        </h3>
        <div className="bg-[#F7F6F3] border border-[#E5E4E0] rounded p-4 mb-4">
          <pre className="text-sm text-[#111111] whitespace-pre-wrap font-sans">
            {promptText}
          </pre>
        </div>
        <Button
          variant={copied ? "secondary" : "primary"}
          size="sm"
          onClick={handleCopy}
          className="w-full"
        >
          {copied ? "Copied!" : "Copy Prompt"}
        </Button>
      </Card>

      {/* Help Section */}
      <Card padding="md">
        <h3 className="font-serif text-xl font-medium text-[#111111] mb-4">
          Need Help?
        </h3>
        <p className="text-[#6B6B6B] text-sm mb-4">
          If you are unsure about any setting, you can always change it later 
          in your profile preferences.
        </p>
        <Button variant="ghost" size="sm" className="w-full">
          View Documentation
        </Button>
      </Card>
    </div>
  );
}
