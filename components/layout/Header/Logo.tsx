// Logo
"use client";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import {
    Box, Typography
} from "@mui/material";
export function Logo() {
    return (
        <Link href="/" style={{ textDecoration: "none" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                    sx={{
                        width: 40, height: 32, borderRadius: 1,
                        background: "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
                    }}
                />
                <Typography
                    variant="h5"
                    sx={{ fontWeight: 700, color: "primary.main", display: { xs: "none", sm: "block" } }}
                >
                    {siteConfig.name}
                </Typography>
            </Box>
        </Link>
    );
}

export default Logo;
