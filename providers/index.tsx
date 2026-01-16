"use client";

import { ReactNode } from "react";
import { QueryProvider } from "./QueryProvider";
import { StoreProvider } from "./StoreProvider";
import { ThemeProvider } from "./ThemeProvider";
import { SnackbarProvider } from "./SnackbarProvider";
import { LanguageProvider } from "@/context";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <ThemeProvider>
        <LanguageProvider>
          <StoreProvider>
            <SnackbarProvider>{children}</SnackbarProvider>
          </StoreProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}

export { QueryProvider } from "./QueryProvider";
export { StoreProvider } from "./StoreProvider";
export { ThemeProvider } from "./ThemeProvider";
export { SnackbarProvider } from "./SnackbarProvider";
export default Providers;