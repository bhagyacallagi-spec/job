"use client";

interface ChecklistItem {
  label: string;
  checked: boolean;
}

interface ProofFooterProps {
  items?: ChecklistItem[];
}

const defaultItems: ChecklistItem[] = [
  { label: "UI Built", checked: false },
  { label: "Logic Working", checked: false },
  { label: "Test Passed", checked: false },
  { label: "Deployed", checked: false },
];

export default function ProofFooter({ items = defaultItems }: ProofFooterProps) {
  return (
    <footer className="w-full bg-white border-t border-[#E5E4E0] mt-auto">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex items-center gap-10 h-16">
          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <span
                className={`
                  inline-flex items-center justify-center w-5 h-5 border rounded
                  ${
                    item.checked
                      ? "bg-[#4A7C59] border-[#4A7C59] text-white"
                      : "border-[#E5E4E0] bg-white"
                  }
                `}
              >
                {item.checked && (
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </span>
              <span
                className={`
                  text-sm
                  ${item.checked ? "text-[#4A7C59]" : "text-[#6B6B6B]"}
                `}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
