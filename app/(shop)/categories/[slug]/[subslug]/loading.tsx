"use client";

import { Box, Skeleton, Grid } from "@mui/material";

export default function Loading() {
  return (
    <Box sx={{ py: 4 }}>
      <Skeleton width={300} height={24} sx={{ mb: 3 }} />
      <Skeleton variant="rectangular" height={150} sx={{ borderRadius: 3, mb: 4 }} />
      <Skeleton width={150} height={32} sx={{ mb: 3 }} />
      <Grid container spacing={3}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <Grid size={{ xs: 6, sm: 4, md: 3 }} key={i}>
            <Skeleton variant="rectangular" height={280} sx={{ borderRadius: 2 }} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}