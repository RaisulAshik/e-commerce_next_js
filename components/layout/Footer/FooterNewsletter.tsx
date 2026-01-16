"use client";
import { Box, Typography, TextField, Button } from "@mui/material";

// Footer Newsletter
export function FooterNewsletter() {
  return (
    <Box sx={{ bgcolor: "background.paper", borderRadius: 3, p: 4, mb: 6, textAlign: "center" }}>
      <Typography variant="h5" fontWeight={700} gutterBottom>Subscribe to Our Newsletter</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Get the latest updates on new products and upcoming sales
      </Typography>
      <Box sx={{ display: "flex", gap: 1, maxWidth: 500, mx: "auto" }}>
        <TextField
          placeholder="Enter your email address" size="small" fullWidth
          sx={{ "& .MuiOutlinedInput-root": { bgcolor: "grey.100", borderRadius: 5 } }}
        />
        <Button variant="contained" color="error" sx={{ borderRadius: 5, px: 3 }}>Subscribe</Button>
      </Box>
    </Box>
  );
}
export default FooterNewsletter;