"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

// Hook to check if component has hydrated (client-side)
export function useHydration() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,  // Client: return true
    () => false  // Server: return false
  );
}

export default useHydration;