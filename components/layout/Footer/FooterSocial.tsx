"use client";
import siteConfig from "@/config/site";
import { Facebook, Twitter, Instagram, YouTube } from "@mui/icons-material";
import { Box, IconButton } from "@mui/material";

// Footer Social
export function FooterSocial() {
  const socials = [
    { icon: <Facebook />, href: siteConfig.social.facebook },
    { icon: <Twitter />, href: siteConfig.social.twitter },
    { icon: <Instagram />, href: siteConfig.social.instagram },
    { icon: <YouTube />, href: siteConfig.social.youtube },
  ];
  return (
    <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
      {socials.map((social, i) => (
        <IconButton
          key={i} component="a" href={social.href} target="_blank"
          sx={{ bgcolor: "rgba(255,255,255,0.1)", color: "white", "&:hover": { bgcolor: "rgba(255,255,255,0.2)" } }}
        >
          {social.icon}
        </IconButton>
      ))}
    </Box>
  );
}

export default FooterSocial;