"use client";
import { Box, Button, Grid, TextField } from "@mui/material";
// AddressForm
export function AddressForm({ onSubmit }: { onSubmit?: () => void }) {
  return (
    <Box component="form" onSubmit={(e) => { e.preventDefault(); onSubmit?.(); }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}><TextField fullWidth label="Full Name" required /></Grid>
        <Grid size={{ xs: 12 }}><TextField fullWidth label="Phone" required /></Grid>
        <Grid size={{ xs: 12 }}><TextField fullWidth label="Street Address" required /></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><TextField fullWidth label="City" required /></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><TextField fullWidth label="State" required /></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><TextField fullWidth label="ZIP Code" required /></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><TextField fullWidth label="Country" defaultValue="United States" /></Grid>
      </Grid>
      <Button type="submit" variant="contained" sx={{ mt: 3 }}>Save Address</Button>
    </Box>
  );
}

export default AddressForm;