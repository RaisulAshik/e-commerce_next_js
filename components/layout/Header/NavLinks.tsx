"use client";
import mainNavigation from "@/config/navigation";
import { Box, Typography } from "@mui/material";
import Link from "next/link";
// Nav Links
export function NavLinks() {
  return (
    <Box sx={{ display: { xs: "none", lg: "flex" }, gap: 3, ml: 2 }}>
      {mainNavigation.map((item) => (
        <Link key={item.href} href={item.href} style={{ textDecoration: "none" }}>
          <Typography
            variant="body2"
            sx={{
              color: item.href === "/" ? "text.primary" : "text.secondary",
              fontWeight: item.href === "/" ? 600 : 400,
              "&:hover": { color: "primary.main" },
            }}
          >
            {item.label}
          </Typography>
        </Link>
      ))}
    </Box>
  );
}
export default NavLinks;