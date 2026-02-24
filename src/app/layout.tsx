import type { Metadata } from "next";
import "./globals.css";
import { TopNav } from "@/components/navigation";

export const metadata: Metadata = {
  title: "Job Notification App",
  description: "Premium SaaS job notification platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <TopNav />
        {children}
      </body>
    </html>
  );
}
