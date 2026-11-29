import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Volunteer Dashboard",
  description: "Volunteer shift dashboard for Gita Mahotsav.",
  applicationName: "Gita Mahotsav Volunteer Dashboard",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Volunteer Dashboard", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  themeColor: "#5c1a0c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}>
      <body className="min-h-full bg-[#2a0b06] text-slate-200">
        {children}
        <Toaster
          theme="dark"
          position="top-center"
          richColors
          toastOptions={{
            className: "glass !rounded-xl !text-slate-100",
          }}
        />
      </body>
    </html>
  );
}
