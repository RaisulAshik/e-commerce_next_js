"use client";

import { useEffect } from "react";
import { Box, Container, Typography, Button } from "@mui/material";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);

  return (
    <Container maxWidth="sm">
      <Box sx={{ py: 12, textAlign: "center" }}>
        <Typography sx={{ fontSize: "4rem", mb: 2 }}>😕</Typography>
        <Typography variant="h4" fontWeight={700} gutterBottom>Something went wrong</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>We encountered an unexpected error. Please try again.</Typography>
        <Button variant="contained" onClick={reset}>Try Again</Button>
      </Box>
    </Container>
  );
}