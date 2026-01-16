"use client";

import { Box, Typography, Grid } from "@mui/material";
import { siteConfig } from "@/config/site";

export function FeaturesBar() {
  return (
    <Box sx={{ mt: -5, position: "relative", zIndex: 10 }}>
      <Box sx={{ bgcolor: "background.paper", borderRadius: 3, p: 3, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
        <Grid container spacing={3}>
          {siteConfig.features.map((feature, index) => (
            <Grid size={{ xs: 6, md: 3 }} key={index}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Typography sx={{ fontSize: "2rem" }}>{feature.icon}</Typography>
                <Box>
                  <Typography variant="subtitle2" fontWeight={600}>{feature.title}</Typography>
                  <Typography variant="caption" color="text.secondary">{feature.description}</Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

export default FeaturesBar;