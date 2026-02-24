import { Card, Button, Input, Badge } from "@/components/ui";
import SecondaryPanel from "@/components/SecondaryPanel";

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#F7F6F3]">
      <div className="w-full py-10 border-b border-[#E5E4E0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h1 className="font-serif text-4xl font-medium text-[#111111] tracking-tight">
            Design System Foundation
          </h1>
          <p className="mt-3 text-lg text-[#6B6B6B] max-w-[720px]">
            A calm, intentional, and coherent design system for the Job Notification App. Built for serious B2C product experiences.
          </p>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        <div className="flex gap-10">
          <div className="flex-[0.7] min-w-0">
      {/* Primary Workspace Content */}
      <div className="space-y-10">
        {/* Component Showcase */}
        <Card padding="lg">
          <h2 className="font-serif text-2xl font-medium text-[#111111] mb-6">
            Core Components
          </h2>
          
          {/* Buttons */}
          <div className="space-y-4 mb-8">
            <h3 className="text-sm font-medium text-[#6B6B6B] uppercase tracking-wide">
              Buttons
            </h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" size="md">
                Primary Button
              </Button>
              <Button variant="secondary" size="md">
                Secondary Button
              </Button>
              <Button variant="ghost" size="md">
                Ghost Button
              </Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" size="sm">
                Small
              </Button>
              <Button variant="primary" size="md">
                Medium
              </Button>
              <Button variant="primary" size="lg">
                Large
              </Button>
            </div>
          </div>

          {/* Badges */}
          <div className="space-y-4 mb-8">
            <h3 className="text-sm font-medium text-[#6B6B6B] uppercase tracking-wide">
              Badges
            </h3>
            <div className="flex flex-wrap gap-4">
              <Badge variant="default">Default</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="accent">Accent</Badge>
            </div>
          </div>

          {/* Inputs */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-[#6B6B6B] uppercase tracking-wide">
              Form Inputs
            </h3>
            <div className="grid gap-6 max-w-md">
              <Input
                label="Email Address"
                placeholder="you@example.com"
                helperText="We will never share your email."
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                error="Password must be at least 8 characters."
              />
            </div>
          </div>
        </Card>

        {/* Typography Showcase */}
        <Card padding="lg">
          <h2 className="font-serif text-2xl font-medium text-[#111111] mb-6">
            Typography System
          </h2>
          <div className="space-y-6">
            <div>
              <h1 className="font-serif text-4xl text-[#111111]">
                Heading 1 - Serif, Large, Confident
              </h1>
              <p className="text-sm text-[#6B6B6B] mt-2">
                Newsreader, 2.5rem, font-weight 500
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-[#111111]">
                Heading 2 - Clear Hierarchy
              </h2>
              <p className="text-sm text-[#6B6B6B] mt-2">
                Newsreader, 2rem, font-weight 500
              </p>
            </div>
            <div>
              <h3 className="font-serif text-xl text-[#111111]">
                Heading 3 - Section Titles
              </h3>
              <p className="text-sm text-[#6B6B6B] mt-2">
                Newsreader, 1.5rem, font-weight 500
              </p>
            </div>
            <div>
              <p className="text-base text-[#111111] leading-relaxed max-w-[720px]">
                Body text uses Inter, a clean sans-serif at 16–18px with 
                line-height of 1.6–1.8. This ensures excellent readability 
                across all devices. The maximum width for text blocks is 
                720px to maintain optimal reading experience.
              </p>
              <p className="text-sm text-[#6B6B6B] mt-2">
                Inter, 16px, line-height 1.7
              </p>
            </div>
          </div>
        </Card>

        {/* Color System */}
        <Card padding="lg">
          <h2 className="font-serif text-2xl font-medium text-[#111111] mb-6">
            Color System
          </h2>
          <p className="text-[#6B6B6B] mb-6 max-w-[720px]">
            Maximum 4 colors across the entire UI. No gradients, no glassmorphism, 
            no neon colors. Calm, intentional, and coherent.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="h-20 bg-[#F7F6F3] border border-[#E5E4E0] rounded" />
              <p className="text-sm font-medium text-[#111111]">Background</p>
              <p className="text-xs text-[#6B6B6B]">#F7F6F3</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-[#111111] border border-[#111111] rounded" />
              <p className="text-sm font-medium text-[#111111]">Foreground</p>
              <p className="text-xs text-[#6B6B6B]">#111111</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-[#8B0000] border border-[#8B0000] rounded" />
              <p className="text-sm font-medium text-[#111111]">Accent</p>
              <p className="text-xs text-[#6B6B6B]">#8B0000</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-[#6B6B6B] border border-[#6B6B6B] rounded" />
              <p className="text-sm font-medium text-[#111111]">Muted</p>
              <p className="text-xs text-[#6B6B6B]">#6B6B6B</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-[#4A7C59] border border-[#4A7C59] rounded" />
              <p className="text-sm font-medium text-[#111111]">Success</p>
              <p className="text-xs text-[#6B6B6B]">#4A7C59</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-[#B8860B] border border-[#B8860B] rounded" />
              <p className="text-sm font-medium text-[#111111]">Warning</p>
              <p className="text-xs text-[#6B6B6B]">#B8860B</p>
            </div>
          </div>
        </Card>

        {/* Spacing System */}
        <Card padding="lg">
          <h2 className="font-serif text-2xl font-medium text-[#111111] mb-6">
            Spacing Scale
          </h2>
          <p className="text-[#6B6B6B] mb-6 max-w-[720px]">
            Only use these values: 8px, 16px, 24px, 40px, 64px. 
            Never use random spacing values like 13px or 27px. 
            Whitespace must feel intentional.
          </p>
          <div className="space-y-4">
            {[8, 16, 24, 40, 64].map((size) => (
              <div key={size} className="flex items-center gap-4">
                <div
                  className="bg-[#8B0000] h-4"
                  style={{ width: `${size}px` }}
                />
                <span className="text-sm text-[#6B6B6B]">{size}px</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Empty State Example */}
        <Card padding="lg">
          <h2 className="font-serif text-2xl font-medium text-[#111111] mb-6">
            Empty State Pattern
          </h2>
          <div className="text-center py-10 border border-dashed border-[#E5E4E0] rounded">
            <h3 className="font-serif text-xl text-[#111111] mb-2">
              No notifications yet
            </h3>
            <p className="text-[#6B6B6B] mb-6 max-w-md mx-auto">
              Set up your job preferences to start receiving relevant 
              notifications. We will match you with opportunities that fit 
              your criteria.
            </p>
            <Button variant="primary">Configure Preferences</Button>
          </div>
        </Card>

        {/* Error State Example */}
        <Card padding="lg">
          <h2 className="font-serif text-2xl font-medium text-[#111111] mb-6">
            Error State Pattern
          </h2>
          <div className="p-6 bg-[#8B0000]/5 border border-[#8B0000]/20 rounded">
            <h3 className="font-medium text-[#8B0000] mb-2">
              Unable to save changes
            </h3>
            <p className="text-[#6B6B6B] mb-4">
              We encountered an issue while saving your preferences. 
              Please check your internet connection and try again. 
              If the problem persists, contact support.
            </p>
            <div className="flex gap-4">
              <Button variant="primary" size="sm">
                Try Again
              </Button>
              <Button variant="ghost" size="sm">
                Contact Support
              </Button>
            </div>
          </div>
        </Card>
      </div>
          </div>
          <div className="flex-[0.3] min-w-0">
            <SecondaryPanel />
          </div>
        </div>
      </div>
    </main>
  );
}
