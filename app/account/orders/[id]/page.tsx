"use client";

import { use } from "react";
import Link from "next/link";
import { Box, Typography, Card, Grid, Chip, Button, Divider } from "@mui/material";
import { formatPrice, formatDate, formatOrderNumber } from "@/lib/formatters";

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>{formatOrderNumber(id)}</Typography>
          <Typography variant="body2" color="text.secondary">{formatDate(new Date().toISOString())}</Typography>
        </Box>
        <Chip label="Delivered" color="success" />
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>Order Items</Typography>
            <Box sx={{ display: "flex", gap: 2, py: 2 }}>
              <Box sx={{ width: 80, height: 80, bgcolor: "grey.100", borderRadius: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>👟</Box>
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle1">Nike Air Max 270</Typography>
                <Typography variant="body2" color="text.secondary">Qty: 1</Typography>
              </Box>
              <Typography variant="subtitle1" fontWeight={600}>{formatPrice(129.99)}</Typography>
            </Box>
          </Card>

          <Card sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Shipping Address</Typography>
            <Typography>John Doe</Typography>
            <Typography color="text.secondary">123 Main Street</Typography>
            <Typography color="text.secondary">New York, NY 10001</Typography>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Order Summary</Typography>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
              <Typography>Subtotal</Typography><Typography>{formatPrice(129.99)}</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
              <Typography>Shipping</Typography><Typography>Free</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
              <Typography>Tax</Typography><Typography>{formatPrice(10.40)}</Typography>
            </Box>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="h6">Total</Typography>
              <Typography variant="h6" fontWeight={700}>{formatPrice(140.39)}</Typography>
            </Box>
          </Card>
        </Grid>
      </Grid>

      <Button component={Link} href="/account/orders" sx={{ mt: 3 }}>← Back to Orders</Button>
    </Box>
  );
}