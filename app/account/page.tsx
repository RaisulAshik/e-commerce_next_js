"use client";

import Link from "next/link";
import { Box, Typography, Grid, Card, Button } from "@mui/material";
import { ShoppingBag, Favorite, LocationOn } from "@mui/icons-material";

export  function AccountPage() {
    const stats = [
        { icon: <ShoppingBag />, label: "Orders", value: 12, href: "/account/orders" },
        { icon: <Favorite />, label: "Wishlist", value: 8, href: "/account/wishlist" },
        { icon: <LocationOn />, label: "Addresses", value: 2, href: "/account/addresses" },
    ];

    return (
        <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>My Account</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>Welcome back, John!</Typography>

            <Grid container spacing={3}>
                {stats.map((stat) => (
                    <Grid size={{ xs: 12, sm: 4 }} key={stat.label}>
                        <Card sx={{ p: 3, textAlign: "center" }}>
                            <Box sx={{ color: "primary.main", mb: 1 }}>{stat.icon}</Box>
                            <Typography variant="h4" fontWeight={700}>{stat.value}</Typography>
                            <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                            <Button component={Link} href={stat.href} size="small" sx={{ mt: 2 }}>View All</Button>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Box sx={{ mt: 4 }}>
                <Typography variant="h6" gutterBottom>Recent Orders</Typography>
                <Card sx={{ p: 3 }}>
                    <Typography variant="body2" color="text.secondary">No recent orders</Typography>
                    <Button component={Link} href="/products" variant="contained" sx={{ mt: 2 }}>Start Shopping</Button>
                </Card>
            </Box>
        </Box>
    );
}
export default AccountPage;