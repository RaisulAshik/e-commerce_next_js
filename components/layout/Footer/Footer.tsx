"use client";

import Link from "next/link";
import { Box, Typography, Grid, Divider } from "@mui/material";
import { siteConfig } from "@/config/site";
import { footerNavigation } from "@/config/navigation";
import { FooterNewsletter } from "./FooterNewsletter";
import { FooterSocial } from "./FooterSocial";
import { FooterColumn } from "./FooterColumn";
import { FooterPayments } from "./FooterPayments";


// Main Footer
export function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: "#263238", color: "white", pt: 8, mx: "calc(-1 * var(--padding-x))", width: "calc(100% + 2 * var(--padding-x))" }}>
      <Box className="content-wrapper" sx={{ px: "var(--padding-x)" }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <Box sx={{ width: 40, height: 32, borderRadius: 1, bgcolor: "primary.main" }} />
              <Typography variant="h5" fontWeight={700}>{siteConfig.name}</Typography>
            </Box>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)", mb: 2 }}>{siteConfig.description}</Typography>
            <FooterSocial />
          </Grid>
          <Grid size={{ xs: 6, sm: 3, md: 2 }}><FooterColumn title="Quick Links" links={footerNavigation.quickLinks} /></Grid>
          <Grid size={{ xs: 6, sm: 3, md: 2 }}><FooterColumn title="Customer Service" links={footerNavigation.customerService} /></Grid>
          <Grid size={{ xs: 6, sm: 3, md: 2 }}><FooterColumn title="Categories" links={footerNavigation.categories} /></Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="subtitle1" fontWeight={600} color="white" gutterBottom>Contact Info</Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 3 }}>
              <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>📍 {siteConfig.contact.address}</Typography>
              <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>📞 {siteConfig.contact.phone}</Typography>
              <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>✉️ {siteConfig.contact.email}</Typography>
            </Box>
            <FooterPayments />
          </Grid>
        </Grid>
        {/* <FooterNewsletter /> */}
        
        <Divider sx={{ borderColor: "rgba(255,255,255,0.1)", my: 4 }} />
        <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, justifyContent: "space-between", alignItems: "center", pb: 4, gap: 2 }}>
          <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.5)" }}>© 2025 {siteConfig.name}. All rights reserved.</Typography>
          <Box sx={{ display: "flex", gap: 3 }}>
            {["Privacy Policy", "Terms", "Cookies"].map((item) => (
              <Link key={item} href={`/${item.toLowerCase().replace(" ", "-")}`} style={{ textDecoration: "none" }}>
                <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.5)", "&:hover": { color: "white" } }}>{item}</Typography>
              </Link>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Footer;