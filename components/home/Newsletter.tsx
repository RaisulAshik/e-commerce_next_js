"use client";

import { Box, Typography, Button } from "@mui/material";

export function Newsletter() {
  return (
    <Box sx={{ py: 8, bgcolor: "grey.50", mx: "calc(-1 * var(--padding-x))", px: "var(--padding-x)" }}>
      <Box sx={{ textAlign: "center", maxWidth: 600, mx: "auto" }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>Subscribe to Our Newsletter</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>Get the latest updates on new products and upcoming sales</Typography>
        <Box sx={{ display: "flex", gap: 2, maxWidth: 500, mx: "auto" }}>
          <input type="email" placeholder="Enter your email" style={{ flex: 1, padding: "12px 16px", borderRadius: 25, border: "1px solid #e0e0e0", fontSize: "1rem", outline: "none" }} />
          <Button variant="contained" color="error" sx={{ borderRadius: 5, px: 4 }}>Subscribe</Button>
        </Box>
      </Box>
    </Box>
  );
}

export default Newsletter;