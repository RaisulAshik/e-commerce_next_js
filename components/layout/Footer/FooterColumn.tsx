"use client";
import { Box, Typography } from "@mui/material";
import Link from "next/link";

// Footer Column
export function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <Box>
      <Typography variant="subtitle1" fontWeight={600} color="white" gutterBottom>{title}</Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {links.map((link) => (
          <Link key={link.href} href={link.href} style={{ textDecoration: "none" }}>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)", "&:hover": { color: "white" } }}>
              {link.label}
            </Typography>
          </Link>
        ))}
      </Box>
    </Box>
  );
}

export default FooterColumn;