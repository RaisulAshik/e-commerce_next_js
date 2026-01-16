"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Box, CircularProgress, Typography } from "@mui/material";

export default function CheckoutPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to shipping step
    router.replace("/checkout/shipping");
  }, [router]);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 400 }}>
      <CircularProgress size={40} sx={{ color: "#1a1a1a" }} />
      <Typography sx={{ mt: 2, color: "#666", fontSize: 14 }}>
        Loading checkout...
      </Typography>
    </Box>
  );
}