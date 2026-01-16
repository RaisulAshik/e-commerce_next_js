"use client";

import Link from "next/link";
import { Box, Typography, Button } from "@mui/material";

// Icons
const CheckIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const TruckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);

export default function ConfirmationPage() {
  const orderNumber = `ORD-${Date.now().toString().slice(-8)}`;
  const estimatedDelivery = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <Box sx={{ textAlign: "center", py: 6 }}>
      {/* Success Animation */}
      <Box
        sx={{
          width: 100,
          height: 100,
          borderRadius: "50%",
          bgcolor: "#f0fdf4",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mx: "auto",
          mb: 4,
          animation: "pulse 2s infinite",
          "@keyframes pulse": {
            "0%": { boxShadow: "0 0 0 0 rgba(34, 197, 94, 0.4)" },
            "70%": { boxShadow: "0 0 0 20px rgba(34, 197, 94, 0)" },
            "100%": { boxShadow: "0 0 0 0 rgba(34, 197, 94, 0)" },
          },
        }}
      >
        <Box sx={{ color: "#16a34a" }}><CheckIcon /></Box>
      </Box>

      <Typography sx={{ fontFamily: "Georgia, serif", fontSize: { xs: 28, md: 36 }, fontWeight: 400, color: "#1a1a1a", mb: 2 }}>
        Thank You for Your Order!
      </Typography>

      <Typography sx={{ fontSize: 16, color: "#666", mb: 4, maxWidth: 500, mx: "auto" }}>
        Your order has been confirmed and will be shipped soon. We&apos;ve sent a confirmation email with all the details.
      </Typography>

      {/* Order Details Card */}
      <Box
        sx={{
          bgcolor: "#fafafa",
          borderRadius: 4,
          p: 4,
          maxWidth: 500,
          mx: "auto",
          mb: 4,
          textAlign: "left",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3, pb: 3, borderBottom: "1px solid #e5e5e5" }}>
          <Box>
            <Typography sx={{ fontSize: 12, color: "#999", letterSpacing: 1, mb: 0.5 }}>ORDER NUMBER</Typography>
            <Typography sx={{ fontSize: 18, fontWeight: 600, color: "#1a1a1a" }}>{orderNumber}</Typography>
          </Box>
          <Box sx={{ textAlign: "right" }}>
            <Typography sx={{ fontSize: 12, color: "#999", letterSpacing: 1, mb: 0.5 }}>ESTIMATED DELIVERY</Typography>
            <Typography sx={{ fontSize: 14, fontWeight: 500, color: "#1a1a1a" }}>{estimatedDelivery}</Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <Box sx={{ color: "#1a1a1a" }}><TruckIcon /></Box>
          <Box>
            <Typography sx={{ fontSize: 14, fontWeight: 500, color: "#1a1a1a" }}>Standard Shipping</Typography>
            <Typography sx={{ fontSize: 13, color: "#666" }}>Tracking info will be sent to your email</Typography>
          </Box>
        </Box>
      </Box>

      {/* Action Buttons */}
      <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
        <Button
          component={Link}
          href="/account/orders"
          sx={{
            px: 4,
            py: 1.5,
            bgcolor: "#1a1a1a",
            color: "#fff",
            borderRadius: 2,
            fontSize: 14,
            fontWeight: 500,
            textTransform: "none",
            "&:hover": { bgcolor: "#2d2d2d" },
          }}
        >
          View Order Details
        </Button>
        <Button
          component={Link}
          href="/products"
          sx={{
            px: 4,
            py: 1.5,
            border: "1px solid #e5e5e5",
            borderRadius: 2,
            fontSize: 14,
            fontWeight: 500,
            color: "#1a1a1a",
            textTransform: "none",
            "&:hover": { bgcolor: "#f5f5f5", borderColor: "#ccc" },
          }}
        >
          Continue Shopping
        </Button>
      </Box>

      {/* Help Link */}
      <Typography sx={{ fontSize: 13, color: "#999", mt: 4 }}>
        Need help? <Link href="/contact" style={{ color: "#1a1a1a", textDecoration: "underline" }}>Contact Support</Link>
      </Typography>
    </Box>
  );
}