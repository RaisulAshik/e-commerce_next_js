"use client";

import { useState } from "react";
import { Box, Button, Menu, MenuItem, Typography } from "@mui/material";
import { KeyboardArrowDown } from "@mui/icons-material";
import { useLanguage, languageNames, Locale } from "@/context";

// Language icon
const LanguageIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

interface LanguageSwitcherProps {
  variant?: "button" | "icon" | "text";
  showLabel?: boolean;
}

export function LanguageSwitcher({ variant = "button", showLabel = true }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useLanguage();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelect = (newLocale: Locale) => {
    setLocale(newLocale);
    handleClose();
  };

  const locales: Locale[] = ["en", "bn"];

  if (variant === "icon") {
    return (
      <>
        <Button
          onClick={handleClick}
          sx={{
            minWidth: "auto",
            p: 1,
            color: "#1a1a1a",
            "&:hover": { bgcolor: "#f5f5f5" },
          }}
        >
          <LanguageIcon />
        </Button>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          PaperProps={{
            sx: {
              mt: 1,
              borderRadius: 2,
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              minWidth: 150,
            },
          }}
        >
          {locales.map((loc) => (
            <MenuItem
              key={loc}
              onClick={() => handleSelect(loc)}
              selected={locale === loc}
              sx={{
                py: 1.5,
                px: 2,
                fontSize: 14,
                color: locale === loc ? "#1a1a1a" : "#666",
                fontWeight: locale === loc ? 500 : 400,
                bgcolor: locale === loc ? "#f8f8f8" : "transparent",
                "&:hover": { bgcolor: "#f5f5f5" },
              }}
            >
              {languageNames[loc]}
              {locale === loc && (
                <Box component="span" sx={{ ml: "auto", pl: 2 }}>✓</Box>
              )}
            </MenuItem>
          ))}
        </Menu>
      </>
    );
  }

  if (variant === "text") {
    return (
      <Box sx={{ display: "flex", gap: 1 }}>
        {locales.map((loc, index) => (
          <Box key={loc} sx={{ display: "flex", alignItems: "center" }}>
            <Typography
              component="button"
              onClick={() => setLocale(loc)}
              sx={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: 14,
                color: locale === loc ? "#1a1a1a" : "#999",
                fontWeight: locale === loc ? 500 : 400,
                textDecoration: locale === loc ? "underline" : "none",
                "&:hover": { color: "#1a1a1a" },
              }}
            >
              {languageNames[loc]}
            </Typography>
            {index < locales.length - 1 && (
              <Typography sx={{ mx: 1, color: "#ccc" }}>|</Typography>
            )}
          </Box>
        ))}
      </Box>
    );
  }

  // Default button variant
  return (
    <>
      <Button
        onClick={handleClick}
        endIcon={<KeyboardArrowDown />}
        sx={{
          border: "1px solid #e5e5e5",
          borderRadius: 2,
          px: 2,
          py: 1,
          color: "#1a1a1a",
          textTransform: "none",
          fontSize: 14,
          bgcolor: "#fff",
          "&:hover": { borderColor: "#1a1a1a", bgcolor: "#fff" },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <LanguageIcon />
          {showLabel && <span>{languageNames[locale]}</span>}
        </Box>
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          sx: {
            mt: 1,
            borderRadius: 2,
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            minWidth: 150,
          },
        }}
      >
        {locales.map((loc) => (
          <MenuItem
            key={loc}
            onClick={() => handleSelect(loc)}
            selected={locale === loc}
            sx={{
              py: 1.5,
              px: 2,
              fontSize: 14,
              color: locale === loc ? "#1a1a1a" : "#666",
              fontWeight: locale === loc ? 500 : 400,
              bgcolor: locale === loc ? "#f8f8f8" : "transparent",
              "&:hover": { bgcolor: "#f5f5f5" },
            }}
          >
            {languageNames[loc]}
            {locale === loc && (
              <Box component="span" sx={{ ml: "auto", pl: 2 }}>✓</Box>
            )}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

export default LanguageSwitcher;