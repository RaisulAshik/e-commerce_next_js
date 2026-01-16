"use client";
import Link from "next/link";
import { Box, Container, Typography, Button } from "@mui/material";

export default function NotFound() {
  return (
    <Container maxWidth="sm">
      <Box sx={{ py: 12, textAlign: "center" }}>
        <Typography sx={{ fontSize: "8rem", fontWeight: 700, color: "grey.300", lineHeight: 1 }}>404</Typography>
        <Typography variant="h4" fontWeight={700} gutterBottom>Page Not Found</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>Sorry, we couldn&apos;t find the page you&apos;re looking for.</Typography>
        <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
          <Button component={Link} href="/" variant="contained">Go Home</Button>
          <Button component={Link} href="/products" variant="outlined">Browse Products</Button>
        </Box>
      </Box>
    </Container>
  );
}
