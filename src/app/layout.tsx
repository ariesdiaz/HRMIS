import type { Metadata } from 'next';
import './globals.css';
import { AppComposedProvider } from "@/providers/app-composed-provider";
import { AppConfig } from '@/config/app.config';

export const metadata: Metadata = {
  title: `${AppConfig.name} | DILG Institutional HR Suite`,
  description: `Professional Digital Human Resource Management Information System fully aligned with ${AppConfig.compliance.standard} Framework.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=PT+Sans:wght@400;700&family=Source+Code+Pro&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-accent selection:text-accent-foreground">
        <AppComposedProvider>
          {children}
        </AppComposedProvider>
      </body>
    </html>
  );
}
