"use client";

import { IconButton } from "@mui/material";

const ShareIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="18" cy="5" r="3"/>
    <circle cx="6" cy="12" r="3"/>
    <circle cx="18" cy="19" r="3"/>
    <path d="M8.59 13.51L15.42 17.49M15.41 6.51L8.59 10.49"/>
  </svg>
);

export default function ShareButton() {
  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        // Could show a toast notification here
      }
    } catch (error) {
      console.log("Share failed:", error);
    }
  };

  return (
    <IconButton
      onClick={handleShare}
      sx={{
        border: "1px solid #e5e5e5",
        borderRadius: 2,
        width: 56,
        height: 56,
        color: "#1a1a1a",
        transition: "all 0.2s",
        "&:hover": {
          borderColor: "#1a1a1a",
        },
      }}
    >
      <ShareIcon />
    </IconButton>
  );
}