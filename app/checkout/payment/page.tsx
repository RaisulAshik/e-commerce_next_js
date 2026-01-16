"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Box, Typography, TextField, Grid, Button, Radio, RadioGroup, FormControlLabel } from "@mui/material";

// Icons
const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const CreditCardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>
  </svg>
);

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

export default function PaymentPage() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [saveCard, setSaveCard] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Navigate to confirmation
    router.push("/checkout/confirmation");
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {/* Payment Method Selection */}
      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 400, color: "#1a1a1a", mb: 3 }}>
          Payment Method
        </Typography>
        <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
          {/* Credit Card */}
          <Box
            sx={{
              border: paymentMethod === "card" ? "2px solid #1a1a1a" : "1px solid #e5e5e5",
              borderRadius: 3,
              p: 2.5,
              mb: 2,
              cursor: "pointer",
              transition: "all 0.2s",
              bgcolor: paymentMethod === "card" ? "#fafafa" : "#fff",
            }}
            onClick={() => setPaymentMethod("card")}
          >
            <FormControlLabel
              value="card"
              control={<Radio sx={{ color: "#ccc", "&.Mui-checked": { color: "#1a1a1a" } }} />}
              label={
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <CreditCardIcon />
                  <Typography sx={{ fontSize: 15, fontWeight: 500, color: "#1a1a1a" }}>Credit / Debit Card</Typography>
                  <Box sx={{ display: "flex", gap: 1, ml: "auto" }}>
                    <Box sx={{ width: 36, height: 24, bgcolor: "#1a1a1a", borderRadius: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Typography sx={{ fontSize: 8, color: "#fff", fontWeight: 700 }}>VISA</Typography>
                    </Box>
                    <Box sx={{ width: 36, height: 24, bgcolor: "#eb001b", borderRadius: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Typography sx={{ fontSize: 7, color: "#fff", fontWeight: 700 }}>MC</Typography>
                    </Box>
                    <Box sx={{ width: 36, height: 24, bgcolor: "#006fcf", borderRadius: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Typography sx={{ fontSize: 6, color: "#fff", fontWeight: 700 }}>AMEX</Typography>
                    </Box>
                  </Box>
                </Box>
              }
              sx={{ width: "100%", m: 0, "& .MuiFormControlLabel-label": { width: "100%" } }}
            />
          </Box>

          {/* PayPal */}
          <Box
            sx={{
              border: paymentMethod === "paypal" ? "2px solid #1a1a1a" : "1px solid #e5e5e5",
              borderRadius: 3,
              p: 2.5,
              mb: 2,
              cursor: "pointer",
              transition: "all 0.2s",
              bgcolor: paymentMethod === "paypal" ? "#fafafa" : "#fff",
            }}
            onClick={() => setPaymentMethod("paypal")}
          >
            <FormControlLabel
              value="paypal"
              control={<Radio sx={{ color: "#ccc", "&.Mui-checked": { color: "#1a1a1a" } }} />}
              label={
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box sx={{ width: 60, height: 24, bgcolor: "#003087", borderRadius: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Typography sx={{ fontSize: 10, color: "#fff", fontWeight: 700 }}>PayPal</Typography>
                  </Box>
                  <Typography sx={{ fontSize: 15, fontWeight: 500, color: "#1a1a1a" }}>PayPal</Typography>
                </Box>
              }
              sx={{ width: "100%", m: 0 }}
            />
          </Box>

          {/* Apple Pay */}
          <Box
            sx={{
              border: paymentMethod === "applepay" ? "2px solid #1a1a1a" : "1px solid #e5e5e5",
              borderRadius: 3,
              p: 2.5,
              cursor: "pointer",
              transition: "all 0.2s",
              bgcolor: paymentMethod === "applepay" ? "#fafafa" : "#fff",
            }}
            onClick={() => setPaymentMethod("applepay")}
          >
            <FormControlLabel
              value="applepay"
              control={<Radio sx={{ color: "#ccc", "&.Mui-checked": { color: "#1a1a1a" } }} />}
              label={
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box sx={{ width: 60, height: 24, bgcolor: "#000", borderRadius: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Typography sx={{ fontSize: 10, color: "#fff", fontWeight: 500 }}> Pay</Typography>
                  </Box>
                  <Typography sx={{ fontSize: 15, fontWeight: 500, color: "#1a1a1a" }}>Apple Pay</Typography>
                </Box>
              }
              sx={{ width: "100%", m: 0 }}
            />
          </Box>
        </RadioGroup>
      </Box>

      {/* Card Details - Only show if card is selected */}
      {paymentMethod === "card" && (
        <Box sx={{ mb: 4 }}>
          <Typography sx={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 400, color: "#1a1a1a", mb: 3 }}>
            Card Details
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <StyledTextField label="Card Number" required placeholder="1234 5678 9012 3456" />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <StyledTextField label="Name on Card" required placeholder="John Doe" />
            </Grid>
            <Grid size={{ xs: 6 }}>
              <StyledTextField label="Expiry Date" required placeholder="MM/YY" />
            </Grid>
            <Grid size={{ xs: 6 }}>
              <StyledTextField label="Security Code (CVV)" required placeholder="123" />
            </Grid>
          </Grid>

          {/* Save Card */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              mt: 2,
              cursor: "pointer",
            }}
            onClick={() => setSaveCard(!saveCard)}
          >
            <Box
              sx={{
                width: 20,
                height: 20,
                borderRadius: 1,
                border: saveCard ? "none" : "1.5px solid #ccc",
                bgcolor: saveCard ? "#1a1a1a" : "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s",
                color: "#fff",
              }}
            >
              {saveCard && <CheckIcon />}
            </Box>
            <Typography sx={{ fontSize: 14, color: "#666" }}>Save card for future purchases</Typography>
          </Box>
        </Box>
      )}

      {/* Billing Address */}
      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 400, color: "#1a1a1a", mb: 3 }}>
          Billing Address
        </Typography>
        <Box
          sx={{
            border: "1px solid #e5e5e5",
            borderRadius: 3,
            p: 2.5,
            bgcolor: "#fafafa",
          }}
        >
          <FormControlLabel
            control={<Radio checked sx={{ color: "#1a1a1a", "&.Mui-checked": { color: "#1a1a1a" } }} />}
            label={<Typography sx={{ fontSize: 14, color: "#1a1a1a" }}>Same as shipping address</Typography>}
          />
        </Box>
      </Box>

      {/* Security Notice */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          p: 2,
          bgcolor: "#f0fdf4",
          borderRadius: 2,
          mb: 4,
        }}
      >
        <Box sx={{ color: "#16a34a" }}><LockIcon /></Box>
        <Typography sx={{ fontSize: 13, color: "#166534" }}>
          Your payment information is encrypted and secure. We never store your full card details.
        </Typography>
      </Box>

      {/* Buttons */}
      <Box sx={{ display: "flex", gap: 2 }}>
        <Button
          href="/checkout/shipping"
          sx={{
            flex: 1,
            py: 2,
            border: "1px solid #e5e5e5",
            borderRadius: 2,
            fontSize: 15,
            fontWeight: 500,
            color: "#1a1a1a",
            textTransform: "none",
            "&:hover": { bgcolor: "#f5f5f5", borderColor: "#ccc" },
          }}
        >
          Back
        </Button>
        <Button
          type="submit"
          disabled={isProcessing}
          sx={{
            flex: 2,
            py: 2,
            bgcolor: "#1a1a1a",
            color: "#fff",
            borderRadius: 2,
            fontSize: 15,
            fontWeight: 500,
            textTransform: "none",
            display: "flex",
            alignItems: "center",
            gap: 1,
            "&:hover": { bgcolor: "#2d2d2d" },
            "&.Mui-disabled": { bgcolor: "#666", color: "#fff" },
          }}
        >
          {isProcessing ? (
            "Processing..."
          ) : (
            <>
              <LockIcon /> Place Order
            </>
          )}
        </Button>
      </Box>
    </Box>
  );
}