"use client";

import { Box, Typography } from "@mui/material";

// Icons
const TruckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" rx="1"/>
    <path d="M16 8h4l3 3v5h-7V8z"/>
    <circle cx="5.5" cy="18.5" r="2.5"/>
    <circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="M9 12L11 14L15 10"/>
  </svg>
);

const RefreshIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 4V10H17M1 20V14H7"/>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
  </svg>
);

const features = [
  { icon: <TruckIcon />, title: "Free Shipping", desc: "Orders over $200" },
  { icon: <ShieldIcon />, title: "Secure Payment", desc: "SSL Encrypted" },
  { icon: <RefreshIcon />, title: "Easy Returns", desc: "30-day policy" },
];

export default function ProductFeatures() {
  return (
    <Box sx={{ borderTop: "1px solid #f0f0f0", pt: 1, mt: 1 }}>
      <Box sx={{ display: "flex", gap: { xs: 2, md: 4 }, flexWrap: "wrap" }}>
        {features.map((item, i) => (
          <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box
              sx={{
                width: 42,
                height: 42,
                bgcolor: "#f8f8f8",
                borderRadius: 2.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#1a1a1a",
              }}
            >
              {item.icon}
            </Box>
            <Box>
              <Typography sx={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a" }}>
                {item.title}
              </Typography>
              <Typography sx={{ fontSize: 11, color: "#999" }}>
                {item.desc}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}