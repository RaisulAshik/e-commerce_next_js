"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Box, Typography, Button, Divider } from "@mui/material";
import { useCartStore } from "@/store";
import { formatPrice } from "@/lib/formatters";

// Icons
const TruckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);

const CreditCardIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>
  </svg>
);

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

export default function OrderSummaryPage() {
  const router = useRouter();
  const { items, getTotal } = useCartStore();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = getTotal();
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  // Mock shipping/payment data (in real app, get from store/context)
  const shippingInfo = {
    name: "John Doe",
    address: "123 Main Street, Apt 4B",
    city: "New York, NY 10001",
    country: "United States",
    phone: "+1 (555) 123-4567",
    method: "Standard Shipping (5-7 days)",
  };

  const paymentInfo = {
    method: "Credit Card",
    cardLast4: "4242",
    cardBrand: "Visa",
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    router.push("/checkout/confirmation");
  };

  if (items.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 6 }}>
        <Typography sx={{ fontSize: "4rem", mb: 3 }}>🛒</Typography>
        <Typography sx={{ fontFamily: "Georgia, serif", fontSize: 24, color: "#1a1a1a", mb: 2 }}>
          Your cart is empty
        </Typography>
        <Button
          component={Link}
          href="/products"
          sx={{
            mt: 2,
            px: 4,
            py: 1.5,
            bgcolor: "#1a1a1a",
            color: "#fff",
            borderRadius: 2,
            textTransform: "none",
            "&:hover": { bgcolor: "#2d2d2d" },
          }}
        >
          Browse Products
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Typography sx={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 400, color: "#1a1a1a", mb: 3 }}>
        Review Your Order
      </Typography>

      {/* Shipping Information */}
      <Box sx={{ mb: 4, p: 3, bgcolor: "#fafafa", borderRadius: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <TruckIcon />
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: "#1a1a1a" }}>Shipping</Typography>
          </Box>
          <Button
            component={Link}
            href="/checkout/shipping"
            startIcon={<EditIcon />}
            sx={{ fontSize: 12, color: "#666", textTransform: "none", minWidth: "auto" }}
          >
            Edit
          </Button>
        </Box>
        <Typography sx={{ fontSize: 14, color: "#1a1a1a", fontWeight: 500 }}>{shippingInfo.name}</Typography>
        <Typography sx={{ fontSize: 13, color: "#666" }}>{shippingInfo.address}</Typography>
        <Typography sx={{ fontSize: 13, color: "#666" }}>{shippingInfo.city}</Typography>
        <Typography sx={{ fontSize: 13, color: "#666" }}>{shippingInfo.country}</Typography>
        <Typography sx={{ fontSize: 13, color: "#666", mt: 1 }}>{shippingInfo.phone}</Typography>
        <Divider sx={{ my: 2 }} />
        <Typography sx={{ fontSize: 13, color: "#16a34a", fontWeight: 500 }}>{shippingInfo.method}</Typography>
      </Box>

      {/* Payment Information */}
      <Box sx={{ mb: 4, p: 3, bgcolor: "#fafafa", borderRadius: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <CreditCardIcon />
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: "#1a1a1a" }}>Payment</Typography>
          </Box>
          <Button
            component={Link}
            href="/checkout/payment"
            startIcon={<EditIcon />}
            sx={{ fontSize: 12, color: "#666", textTransform: "none", minWidth: "auto" }}
          >
            Edit
          </Button>
        </Box>
        <Typography sx={{ fontSize: 14, color: "#1a1a1a" }}>
          {paymentInfo.cardBrand} ending in {paymentInfo.cardLast4}
        </Typography>
      </Box>

      {/* Order Items */}
      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontSize: 14, fontWeight: 600, color: "#1a1a1a", mb: 2 }}>
          Order Items ({items.length})
        </Typography>
        {items.map((item) => (
          <Box
            key={item.id}
            sx={{
              display: "flex",
              gap: 2,
              py: 2,
              borderBottom: "1px solid #f0f0f0",
              "&:last-child": { borderBottom: "none" },
            }}
          >
            <Box
              sx={{
                width: 60,
                height: 60,
                bgcolor: "#f5f5f5",
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.5rem",
              }}
            >
              👜
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography sx={{ fontSize: 14, fontWeight: 500, color: "#1a1a1a" }}>{item.product.name}</Typography>
              <Typography sx={{ fontSize: 12, color: "#999" }}>Qty: {item.quantity}</Typography>
            </Box>
            <Typography sx={{ fontSize: 14, fontWeight: 500, color: "#1a1a1a" }}>
              {formatPrice(item.product.price * item.quantity)}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Order Total */}
      <Box sx={{ p: 3, bgcolor: "#fafafa", borderRadius: 3, mb: 4 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
          <Typography sx={{ fontSize: 14, color: "#666" }}>Subtotal</Typography>
          <Typography sx={{ fontSize: 14, color: "#1a1a1a" }}>{formatPrice(subtotal)}</Typography>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
          <Typography sx={{ fontSize: 14, color: "#666" }}>Shipping</Typography>
          <Typography sx={{ fontSize: 14, color: shipping === 0 ? "#16a34a" : "#1a1a1a" }}>
            {shipping === 0 ? "FREE" : formatPrice(shipping)}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          <Typography sx={{ fontSize: 14, color: "#666" }}>Tax</Typography>
          <Typography sx={{ fontSize: 14, color: "#1a1a1a" }}>{formatPrice(tax)}</Typography>
        </Box>
        <Divider sx={{ my: 2 }} />
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography sx={{ fontSize: 16, fontWeight: 600, color: "#1a1a1a" }}>Total</Typography>
          <Typography sx={{ fontFamily: "Georgia, serif", fontSize: 22, color: "#1a1a1a" }}>{formatPrice(total)}</Typography>
        </Box>
      </Box>

      {/* Place Order Button */}
      <Button
        fullWidth
        onClick={handlePlaceOrder}
        disabled={isProcessing}
        sx={{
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
        {isProcessing ? "Processing..." : <><LockIcon /> Place Order</>}
      </Button>

      <Typography sx={{ fontSize: 12, color: "#999", textAlign: "center", mt: 2 }}>
        By placing your order, you agree to our Terms of Service and Privacy Policy
      </Typography>
    </Box>
  );
}