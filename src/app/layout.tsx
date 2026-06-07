import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { FavoritesProvider } from "@/components/providers/FavoritesProvider";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import BottomNav from "@/components/layout/BottomNav";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageLoader from "@/components/layout/PageLoader";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "مركز خوارزميات إنستغرام | شرح وتحليل احترافي 2026",
  description:
    "تطبيق احترافي لشرح وتحليل خوارزميات إنستغرام: الريلز، المنشورات، الستوري، الاستكشاف. نصائح وأدوات متقدمة لصناع المحتوى والمسوقين.",
  keywords: [
    "خوارزمية انستقرام",
    "خوارزمية ريلز",
    "انستقرام",
    "زيادة المتابعين",
    "صناع المحتوى",
    "تسويق رقمي",
    "Instagram algorithm",
  ],
  authors: [{ name: "مركز الخوارزميات" }],
  openGraph: {
    title: "مركز خوارزميات إنستغرام",
    description: "شرح وتحليل احترافي لخوارزميات إنستغرام 2026",
    type: "website",
    locale: "ar_AR",
  },
  manifest: "/manifest.json",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${cairo.variable} font-sans antialiased`}>
        <ThemeProvider>
          <FavoritesProvider>
            <PageLoader />
            <div className="min-h-screen flex flex-col bg-gradient-to-br from-pink-50/50 via-white to-purple-50/50 dark:from-[#0a0a0f] dark:via-[#0a0a0f] dark:to-[#10081a]">
              <Navbar />
              <Breadcrumbs />
              <div className="flex-1 flex">
                <Sidebar />
                <main className="flex-1 min-w-0 pb-24 md:pb-8">
                  <div className="page-enter">{children}</div>
                </main>
              </div>
              <BottomNav />
              <footer className="hidden md:block border-t border-black/5 dark:border-white/5 py-6 text-center text-sm text-gray-500 dark:text-gray-400 no-print">
                © 2026 مركز خوارزميات إنستغرام · جميع الحقوق محفوظة
              </footer>
            </div>
            <Toaster
              position="top-center"
              toastOptions={{
                style: {
                  background: "rgba(255,255,255,0.95)",
                  color: "#0a0a0a",
                  backdropFilter: "blur(20px)",
                  borderRadius: "16px",
                  border: "1px solid rgba(0,0,0,0.08)",
                  fontWeight: 500,
                },
              }}
            />
          </FavoritesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
