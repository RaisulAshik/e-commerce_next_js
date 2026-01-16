"use client";

import Link from "next/link";
import { Box, Typography, Button, Grid } from "@mui/material";
import { promoBanners } from "@/data/banners";

export function PromoBanners() {
  return (
    <Box sx={{ py: 3 }}>
      <Grid container spacing={3}>
        {promoBanners.map((banner) => (
          <Grid size={{ xs: 12, md: 6 }} key={banner.id}>
            <Box sx={{ p: 4, borderRadius: 4, height: 200, display: "flex", flexDirection: "column", justifyContent: "center", color: "white",
              background: banner.variant === "gradient" ? "linear-gradient(135deg, #9c27b0 0%, #e91e63 100%)" : "#263238" }}>
              <Typography variant="overline" sx={{ opacity: 0.8 }}>{banner.subtitle}</Typography>
              <Typography variant="h4" fontWeight={700} gutterBottom>{banner.title}</Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mb: 2 }}>{banner.description}</Typography>
              <Box>
                <Button component={Link} href={banner.buttonLink} variant="contained"
                  sx={{ bgcolor: banner.variant === "gradient" ? "white" : "primary.main", color: banner.variant === "gradient" ? "secondary.main" : "white", borderRadius: 5,
                    "&:hover": { bgcolor: banner.variant === "gradient" ? "grey.100" : "primary.dark" } }}>
                  {banner.buttonText}
                </Button>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default PromoBanners;