"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Box, Typography, TextField, Grid, Button, Radio, RadioGroup, FormControlLabel } from "@mui/material";

// Styled Input Component
const StyledTextField = ({ label, ...props }: { label: string; [key: string]: unknown }) => (
  <Box sx={{ position: "relative" }}>
    <Typography
      sx={{
        fontSize: 12,
        color: "#666",
        mb: 0.75,
        fontWeight: 500,
        letterSpacing: 0.3,
      }}
    >
      {label}
    </Typography>
    <TextField
      {...props}
      fullWidth
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: 2,
          bgcolor: "#fafafa",
          "& fieldset": { borderColor: "#e5e5e5" },
          "&:hover fieldset": { borderColor: "#ccc" },
          "&.Mui-focused fieldset": { borderColor: "#1a1a1a", borderWidth: 1 },
        },
        "& .MuiOutlinedInput-input": { py: 1.5, fontSize: 14 },
      }}
    />
  </Box>
);

export default function ShippingPage() {
  const router = useRouter();
  const [shippingMethod, setShippingMethod] = useState("standard");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Save shipping data to store/localStorage here
    router.push("/checkout/payment");
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {/* Contact Information */}
      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 400, color: "#1a1a1a", mb: 3 }}>
          Contact Information
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
            <StyledTextField label="Email Address" type="email" required placeholder="your@email.com" />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <StyledTextField label="Phone Number" type="tel" required placeholder="+1 (555) 000-0000" />
          </Grid>
        </Grid>
      </Box>

      {/* Shipping Address */}
      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 400, color: "#1a1a1a", mb: 3 }}>
          Shipping Address
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <StyledTextField label="First Name" required placeholder="John" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <StyledTextField label="Last Name" required placeholder="Doe" />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <StyledTextField label="Street Address" required placeholder="123 Main Street" />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <StyledTextField label="Apartment, suite, etc. (optional)" placeholder="Apt 4B" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <StyledTextField label="City" required placeholder="New York" />
          </Grid>
          <Grid size={{ xs: 6, sm: 3 }}>
            <StyledTextField label="State" required placeholder="NY" />
          </Grid>
          <Grid size={{ xs: 6, sm: 3 }}>
            <StyledTextField label="ZIP Code" required placeholder="10001" />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <StyledTextField label="Country" required placeholder="United States" />
          </Grid>
        </Grid>
      </Box>

      {/* Shipping Method */}
      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 400, color: "#1a1a1a", mb: 3 }}>
          Shipping Method
        </Typography>
        <RadioGroup value={shippingMethod} onChange={(e) => setShippingMethod(e.target.value)}>
          {/* Standard Shipping */}
          <Box
            sx={{
              border: shippingMethod === "standard" ? "2px solid #1a1a1a" : "1px solid #e5e5e5",
              borderRadius: 3,
              p: 2.5,
              mb: 2,
              cursor: "pointer",
              transition: "all 0.2s",
              bgcolor: shippingMethod === "standard" ? "#fafafa" : "#fff",
            }}
            onClick={() => setShippingMethod("standard")}
          >
            <FormControlLabel
              value="standard"
              control={<Radio sx={{ color: "#ccc", "&.Mui-checked": { color: "#1a1a1a" } }} />}
              label={
                <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
                  <Box>
                    <Typography sx={{ fontSize: 15, fontWeight: 500, color: "#1a1a1a" }}>Standard Shipping</Typography>
                    <Typography sx={{ fontSize: 13, color: "#666" }}>5-7 business days</Typography>
                  </Box>
                  <Typography sx={{ fontSize: 15, fontWeight: 600, color: "#16a34a" }}>FREE</Typography>
                </Box>
              }
              sx={{ width: "100%", m: 0, "& .MuiFormControlLabel-label": { width: "100%" } }}
            />
          </Box>

          {/* Express Shipping */}
          <Box
            sx={{
              border: shippingMethod === "express" ? "2px solid #1a1a1a" : "1px solid #e5e5e5",
              borderRadius: 3,
              p: 2.5,
              mb: 2,
              cursor: "pointer",
              transition: "all 0.2s",
              bgcolor: shippingMethod === "express" ? "#fafafa" : "#fff",
            }}
            onClick={() => setShippingMethod("express")}
          >
            <FormControlLabel
              value="express"
              control={<Radio sx={{ color: "#ccc", "&.Mui-checked": { color: "#1a1a1a" } }} />}
              label={
                <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
                  <Box>
                    <Typography sx={{ fontSize: 15, fontWeight: 500, color: "#1a1a1a" }}>Express Shipping</Typography>
                    <Typography sx={{ fontSize: 13, color: "#666" }}>2-3 business days</Typography>
                  </Box>
                  <Typography sx={{ fontSize: 15, fontWeight: 600, color: "#1a1a1a" }}>$12.99</Typography>
                </Box>
              }
              sx={{ width: "100%", m: 0, "& .MuiFormControlLabel-label": { width: "100%" } }}
            />
          </Box>

          {/* Next Day Shipping */}
          <Box
            sx={{
              border: shippingMethod === "nextday" ? "2px solid #1a1a1a" : "1px solid #e5e5e5",
              borderRadius: 3,
              p: 2.5,
              cursor: "pointer",
              transition: "all 0.2s",
              bgcolor: shippingMethod === "nextday" ? "#fafafa" : "#fff",
            }}
            onClick={() => setShippingMethod("nextday")}
          >
            <FormControlLabel
              value="nextday"
              control={<Radio sx={{ color: "#ccc", "&.Mui-checked": { color: "#1a1a1a" } }} />}
              label={
                <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
                  <Box>
                    <Typography sx={{ fontSize: 15, fontWeight: 500, color: "#1a1a1a" }}>Next Day Delivery</Typography>
                    <Typography sx={{ fontSize: 13, color: "#666" }}>Order before 2pm</Typography>
                  </Box>
                  <Typography sx={{ fontSize: 15, fontWeight: 600, color: "#1a1a1a" }}>$24.99</Typography>
                </Box>
              }
              sx={{ width: "100%", m: 0, "& .MuiFormControlLabel-label": { width: "100%" } }}
            />
          </Box>
        </RadioGroup>
      </Box>

      {/* Continue Button */}
      <Button
        type="submit"
        fullWidth
        sx={{
          py: 2,
          bgcolor: "#1a1a1a",
          color: "#fff",
          borderRadius: 2,
          fontSize: 15,
          fontWeight: 500,
          textTransform: "none",
          "&:hover": { bgcolor: "#2d2d2d" },
        }}
      >
        Continue to Payment
      </Button>
    </Box>
  );
}