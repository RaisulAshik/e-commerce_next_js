"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Box, Container, Grid, Typography } from "@mui/material";
import OrderSummary from "./orderSummary/page";

// Icons
const TruckIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
);

const CreditCardIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" />
    </svg>
);

const CheckIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

const LockIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
);

const ChevronLeft = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 18L9 12L15 6" />
    </svg>
);

// Step configuration
const steps = [
    { key: "shipping", label: "Shipping", icon: TruckIcon, path: "/checkout/shipping" },
    { key: "payment", label: "Payment", icon: CreditCardIcon, path: "/checkout/payment" },
    { key: "confirmation", label: "Confirmation", icon: CheckIcon, path: "/checkout/confirmation" },
];

// Checkout Stepper Component
function CheckoutStepper({ currentStep }: { currentStep: number }) {
    return (
        <Box sx={{ display: "flex", justifyContent: "center", mb: 5 }}>
            {steps.map((step, index) => (
                <Box key={step.key} sx={{ display: "flex", alignItems: "center" }}>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            position: "relative",
                        }}
                    >
                        <Box
                            sx={{
                                width: 48,
                                height: 48,
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                bgcolor: index <= currentStep ? "#1a1a1a" : "#f5f5f5",
                                color: index <= currentStep ? "#fff" : "#999",
                                transition: "all 0.3s ease",
                                border: index === currentStep ? "2px solid #1a1a1a" : "2px solid transparent",
                                boxShadow: index === currentStep ? "0 0 0 4px rgba(26,26,26,0.1)" : "none",
                            }}
                        >
                            {index < currentStep ? <CheckIcon /> : <step.icon />}
                        </Box>
                        <Typography
                            sx={{
                                mt: 1,
                                fontSize: 12,
                                fontWeight: index === currentStep ? 600 : 400,
                                color: index <= currentStep ? "#1a1a1a" : "#999",
                                letterSpacing: 0.5,
                            }}
                        >
                            {step.label}
                        </Typography>
                    </Box>

                    {index < steps.length - 1 && (
                        <Box
                            sx={{
                                width: { xs: 40, sm: 80, md: 120 },
                                height: 2,
                                bgcolor: index < currentStep ? "#1a1a1a" : "#e5e5e5",
                                mx: { xs: 1, sm: 2 },
                                mt: -2.5,
                                transition: "all 0.3s ease",
                            }}
                        />
                    )}
                </Box>
            ))}
        </Box>
    );
}

export default function CheckoutLayout({ children }: { children: ReactNode }) {
    const pathname = usePathname();

    // Determine current step based on pathname
    const getCurrentStep = () => {
        if (pathname.includes("/shipping")) return 0;
        if (pathname.includes("/payment")) return 1;
        if (pathname.includes("/confirmation")) return 2;
        return 0;
    };

    const currentStep = getCurrentStep();
    const isConfirmation = pathname.includes("/confirmation");

    // Back link configuration
    const getBackLink = () => {
        if (pathname.includes("/payment")) return { href: "/checkout/shipping", label: "Back to shipping" };
        if (pathname.includes("/shipping")) return { href: "/cart", label: "Back to cart" };
        return null;
    };

    const backLink = getBackLink();

    return (
        <Box sx={{ py: 2, minHeight: "80vh", bgcolor: "#fff" }}>
            <Container maxWidth="lg">
                {/* Header */}
                <Box sx={{ mb: 1 }}>
                    {/* Back Link */}
                    {backLink && !isConfirmation && (
                        <Box
                            component={Link}
                            href={backLink.href}
                            sx={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 0.5,
                                color: "#666",
                                textDecoration: "none",
                                fontSize: 14,
                                mb: 1,
                                "&:hover": { color: "#1a1a1a" },
                            }}
                        >
                            <ChevronLeft />
                            {backLink.label}
                        </Box>
                    )}

                    {/* Title */}
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                        <Typography sx={{ fontFamily: "Georgia, serif", fontSize: { xs: 28, md: 36 }, fontWeight: 400, color: "#1a1a1a" }}>
                            {isConfirmation ? "Order Complete" : "Checkout"}
                        </Typography>

                        {!isConfirmation && (
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "#16a34a" }}>
                                <LockIcon />
                                <Typography sx={{ fontSize: 13, fontWeight: 500 }}>Secure Checkout</Typography>
                            </Box>
                        )}
                    </Box>
                </Box>

                {/* Stepper */}
                <CheckoutStepper currentStep={currentStep} />

                {/* Main Content */}
                <Grid container spacing={4}>
                    {/* Left Column - Forms */}
                    <Grid size={{ xs: 12, md: isConfirmation ? 12 : 7, lg: isConfirmation ? 12 : 8 }}>
                        <Box
                            sx={{
                                bgcolor: "#fff",
                                borderRadius: 4,
                                border: !isConfirmation ? "1px solid #f0f0f0" : "none",
                                p: !isConfirmation ? { xs: 2, md: 4 } : 0,
                            }}
                        >
                            {children}
                        </Box>
                    </Grid>

                    {/* Right Column - Order Summary */}
                    {!isConfirmation && (
                        <Grid size={{ xs: 12, md: 5, lg: 4 }}>
                            <OrderSummary />
                        </Grid>
                    )}
                </Grid>

                {/* Trust Badges */}
                {!isConfirmation && (
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            gap: { xs: 3, md: 6 },
                            mt: 6,
                            pt: 4,
                            borderTop: "1px solid #f0f0f0",
                            flexWrap: "wrap",
                        }}
                    >
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                            <Box sx={{ fontSize: "1.5rem" }}>🔒</Box>
                            <Box>
                                <Typography sx={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a" }}>Secure Payment</Typography>
                                <Typography sx={{ fontSize: 11, color: "#999" }}>256-bit SSL encryption</Typography>
                            </Box>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                            <Box sx={{ fontSize: "1.5rem" }}>🚚</Box>
                            <Box>
                                <Typography sx={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a" }}>Free Shipping</Typography>
                                <Typography sx={{ fontSize: 11, color: "#999" }}>On orders over $100</Typography>
                            </Box>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                            <Box sx={{ fontSize: "1.5rem" }}>↩️</Box>
                            <Box>
                                <Typography sx={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a" }}>Easy Returns</Typography>
                                <Typography sx={{ fontSize: 11, color: "#999" }}>30-day return policy</Typography>
                            </Box>
                        </Box>
                    </Box>
                )}
            </Container>
        </Box>
    );
}