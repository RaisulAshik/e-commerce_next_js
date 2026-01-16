"use client";

import { Box, Container, Grid, Typography } from "@mui/material";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ minHeight: "calc(100vh - 160px)", display: "flex", alignItems: "center", py: 4 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }} sx={{ display: { xs: "none", md: "block" } }}>
            <Box sx={{ p: 4, bgcolor: "primary.main", borderRadius: 4, color: "white", textAlign: "center" }}>
              <Typography variant="h3" fontWeight={700} gutterBottom>ShopHub</Typography>
              <Typography variant="h6" sx={{ opacity: 0.9 }}>Discover your perfect style</Typography>
              <Box sx={{ fontSize: "8rem", mt: 4 }}>🛍️</Box>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ maxWidth: 440, mx: "auto", p: { xs: 2, sm: 4 } }}>{children}</Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}