"use client";

import { Google, Facebook } from "@mui/icons-material";
import { Divider, Typography, Box, Button } from "@mui/material";


// SocialLogin
export function SocialLogin() {
    return (
        <>
            <Divider sx={{ my: 3 }}><Typography variant="body2" color="text.secondary">Or continue with</Typography></Divider>
            <Box sx={{ display: "flex", gap: 2 }}>
                <Button variant="outlined" fullWidth startIcon={<Google />} sx={{ py: 1.5 }}>Google</Button>
                <Button variant="outlined" fullWidth startIcon={<Facebook />} sx={{ py: 1.5 }}>Facebook</Button>
            </Box>
        </>
    );
}
export default SocialLogin;