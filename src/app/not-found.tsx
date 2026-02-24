import Link from "next/link";
import { Button } from "@/components/ui";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-[#F7F6F3] flex items-center justify-center">
      <div className="text-center px-6">
        <h1 className="font-serif text-5xl font-medium text-[#111111] tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-4 text-lg text-[#6B6B6B] max-w-[720px] mx-auto">
          The page you are looking for does not exist.
        </p>
        <div className="mt-10">
          <Link href="/">
            <Button variant="primary" size="md">
              Return to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
