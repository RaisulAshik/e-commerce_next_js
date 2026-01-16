"use client";
import { Box, Typography } from "@mui/material";
// Footer Payments
export function FooterPayments() {
  const methods = ["VISA", "Master", "PayPal", "Stripe"];
  return (
    <Box>
      <Typography variant="caption" fontWeight={600} color="white">We Accept</Typography>
      <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
        {methods.map((method) => (
          <Box key={method} sx={{ px: 1.5, py: 0.5, bgcolor: "rgba(255,255,255,0.1)", borderRadius: 1 }}>
            <Typography variant="caption" color="white">{method}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default FooterPayments;