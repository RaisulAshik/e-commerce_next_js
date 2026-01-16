"use client";

import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

export function SnackbarProvider({ children }: { readonly children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#333",
            color: "#fff",
            borderRadius: "8px",
            padding: "12px 16px",
          },
          success: {
            iconTheme: {
              primary: "#4caf50",
              secondary: "#fff",
            },
          },
          error: {
            iconTheme: {
              primary: "#d32f2f",
              secondary: "#fff",
            },
          },
        }}
      />
    </>
  );
}

export default SnackbarProvider;