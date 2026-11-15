import { Outfit } from "next/font/google";
import "./globals.css";

import AuthGuard from "@/components/auth/AuthGuard";
import { ToastProvider } from "@/components/ui/toast";
import { SidebarProvider } from "@/context/SidebarContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import { QueryProvider } from "@/context/QueryProvider";

const outfit = Outfit({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.className} dark:bg-gray-900`}>
        <QueryProvider>
          <ThemeProvider>
            <AuthProvider>
              <AuthGuard>
                <SidebarProvider>{children}</SidebarProvider>
              </AuthGuard>
            </AuthProvider>
            <ToastProvider />
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
