"use client";

import { Box, Skeleton, Grid } from "@mui/material";

export default function Loading() {
  return (
    <>
      <Skeleton variant="rectangular" height={500} sx={{ bgcolor: "grey.200", mx: "calc(-1 * var(--padding-x))" }} />
      <Box sx={{ mt: -5, position: "relative", zIndex: 10 }}>
        <Box sx={{ bgcolor: "background.paper", borderRadius: 3, p: 3 }}>
          <Grid container spacing={3}>
            {[1, 2, 3, 4].map((i) => (
              <Grid size={{ xs: 6, md: 3 }} key={i}>
                <Box sx={{ display: "flex", gap: 2 }}>
                  <Skeleton variant="circular" width={48} height={48} />
                  <Box sx={{ flex: 1 }}><Skeleton width="60%" height={24} /><Skeleton width="80%" height={16} /></Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
      <Box sx={{ py: 8 }}>
        <Skeleton width={200} height={40} sx={{ mb: 4 }} />
        <Grid container spacing={3}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Grid size={{ xs: 6, sm: 4, md: 2 }} key={i}>
              <Skeleton variant="rectangular" height={240} sx={{ borderRadius: 3 }} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
}