"use client";

import { Box, Typography, Card, TextField, Button, Grid } from "@mui/material";
import { ProfileForm } from "@/components/account";

export default function SettingsPage() {
    return (
        <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>Account Settings</Typography>

            <Card sx={{ p: 3, mb: 3 }}>
                <Typography variant="h6" gutterBottom>Profile Information</Typography>
                <ProfileForm />
            </Card>

            <Card sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom>Change Password</Typography>
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12 }}><TextField fullWidth label="Current Password" type="password" /></Grid>
                    <Grid size={{ xs: 12 }}><TextField fullWidth label="New Password" type="password" /></Grid>
                    <Grid size={{ xs: 12 }}><TextField fullWidth label="Confirm New Password" type="password" /></Grid>
                </Grid>
                <Button variant="contained" sx={{ mt: 3 }}>Update Password</Button>
            </Card>
        </Box>
    );
}