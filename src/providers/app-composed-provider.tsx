"use client";

import React from 'react';
import { AuthProvider } from '@/contexts/auth-context';
import { ThemeProvider } from '@/providers/theme-provider';
import { Toaster } from "@/components/ui/toaster";

/**
 * APP COMPOSED PROVIDER
 * Consolidates all global context providers into a single clean wrapper.
 */
export function AppComposedProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        {children}
        <Toaster />
      </AuthProvider>
    </ThemeProvider>
  );
}
