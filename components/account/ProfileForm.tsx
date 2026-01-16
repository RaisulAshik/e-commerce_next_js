"use client";

import { Box, Grid, TextField, Button } from "@mui/material";


// ProfileForm
export function ProfileForm() {
    return (
        <Box component="form">
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}><TextField fullWidth label="First Name" defaultValue="John" /></Grid>
                <Grid size={{ xs: 12, sm: 6 }}><TextField fullWidth label="Last Name" defaultValue="Doe" /></Grid>
                <Grid size={{ xs: 12 }}><TextField fullWidth label="Email" type="email" defaultValue="john@example.com" /></Grid>
                <Grid size={{ xs: 12 }}><TextField fullWidth label="Phone" defaultValue="+1 234 567 8900" /></Grid>
            </Grid>
            <Button variant="contained" sx={{ mt: 3 }}>Save Changes</Button>
        </Box>
    );
}
export default ProfileForm;