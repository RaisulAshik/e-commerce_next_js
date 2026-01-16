"use client";

import AccountSidebar from "@/components/account/AccountSidebar";
import { Box, Container, Grid } from "@mui/material";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 3 }}>
            <AccountSidebar />
          </Grid>
          <Grid size={{ xs: 12, md: 9 }}>
            {children}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}