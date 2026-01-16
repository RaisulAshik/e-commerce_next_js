"use client";

import { useState, useRef } from "react";
import { Box, IconButton, Modal, Backdrop } from "@mui/material";

// Icons
const ChevronLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 18L9 12L15 6"/>
  </svg>
);

const ChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18L15 12L9 6"/>
  </svg>
);

const ZoomIn = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><path d="M21 21L16.65 16.65M11 8V14M8 11H14"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

interface ProductGalleryProps {
  images: string[];
  discount?: number;
}

export default function ProductGallery({ images, discount = 25 }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const imageContainerRef = useRef<HTMLDivElement>(null);
  
  const placeholders = images.length > 0 ? images : [0, 1, 2, 3, 4];
  const zoomLevel = 2.5; // Magnification level

  const handlePrev = () => {
    setSelectedImage((prev) => (prev === 0 ? placeholders.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedImage((prev) => (prev === placeholders.length - 1 ? 0 : prev + 1));
  };

  const handleZoomOpen = () => {
    setZoomOpen(true);
  };

  const handleZoomClose = () => {
    setZoomOpen(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return;
    
    const rect = imageContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setMousePosition({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  return (
    <Box>
      {/* Main Image with Hover Zoom */}
      <Box
        ref={imageContainerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        sx={{
          position: "relative",
          bgcolor: "#f8f8f8",
          borderRadius: 4,
          height: { xs: 400, md: 620 },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 2,
          overflow: "hidden",
          cursor: isHovering ? "crosshair" : "default",
        }}
      >
        {/* Product Image / Placeholder - Normal View */}
        <Box 
          sx={{ 
            fontSize: "8rem", 
            opacity: 0.3,
            display: isHovering ? "none" : "block",
          }}
        >
          👜
        </Box>

        {/* Zoomed Image on Hover */}
        {isHovering && (
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundImage: `url('/images/product-placeholder.jpg')`, // Replace with actual image
              backgroundColor: "#f8f8f8",
              backgroundRepeat: "no-repeat",
              backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`,
              backgroundSize: `${zoomLevel * 100}%`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Placeholder emoji for demo - scales with zoom */}
            <Box
              sx={{
                fontSize: `${8 * zoomLevel}rem`,
                opacity: 0.3,
                position: "absolute",
                transform: `translate(${(50 - mousePosition.x) * (zoomLevel - 1)}%, ${(50 - mousePosition.y) * (zoomLevel - 1)}%)`,
                transition: "none",
              }}
            >
              👜
            </Box>
          </Box>
        )}

        {/* Zoom Indicator Lens */}
        {isHovering && (
          <Box
            sx={{
              position: "fixed",
              pointerEvents: "none",
              width: 120,
              height: 120,
              border: "2px solid rgba(0,0,0,0.1)",
              borderRadius: "50%",
              transform: "translate(-50%, -50%)",
              left: `calc(${mousePosition.x}%)`,
              top: `calc(${mousePosition.y}%)`,
              zIndex: 10,
              display: "none", // Hidden by default, enable if you want lens indicator
            }}
          />
        )}

        {/* Sale Badge */}
        {discount > 0 && (
          <Box
            sx={{
              position: "absolute",
              top: 24,
              left: 24,
              bgcolor: "#1a1a1a",
              color: "#fff",
              px: 2,
              py: 0.75,
              borderRadius: 4,
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: 0.5,
              zIndex: 5,
            }}
          >
            −{discount}% OFF
          </Box>
        )}

        {/* Zoom Hint */}
        {!isHovering && (
          <Box
            sx={{
              position: "absolute",
              bottom: 24,
              left: "50%",
              transform: "translateX(-50%)",
              bgcolor: "rgba(0,0,0,0.6)",
              color: "#fff",
              px: 2,
              py: 0.75,
              borderRadius: 4,
              fontSize: 11,
              fontWeight: 400,
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 0.75,
              opacity: 0.8,
            }}
          >
            <ZoomIn /> Hover to zoom
          </Box>
        )}

        {/* Full Screen Zoom Button */}
        <IconButton
          onClick={(e) => {
            e.stopPropagation();
            handleZoomOpen();
          }}
          sx={{
            position: "absolute",
            top: 24,
            right: 24,
            bgcolor: "#fff",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            "&:hover": { bgcolor: "#fff", transform: "scale(1.05)" },
            transition: "transform 0.2s",
            zIndex: 5,
          }}
        >
          <ZoomIn />
        </IconButton>

        {/* Navigation Arrows */}
        <IconButton
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          sx={{
            position: "absolute",
            left: 24,
            top: "50%",
            transform: "translateY(-50%)",
            bgcolor: "#fff",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            "&:hover": { bgcolor: "#fff" },
            zIndex: 5,
          }}
        >
          <ChevronLeft />
        </IconButton>
        <IconButton
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          sx={{
            position: "absolute",
            right: 24,
            top: "50%",
            transform: "translateY(-50%)",
            bgcolor: "#fff",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            "&:hover": { bgcolor: "#fff" },
            zIndex: 5,
          }}
        >
          <ChevronRight />
        </IconButton>
      </Box>

      {/* Thumbnails */}
      <Box sx={{ display: "flex", gap: 1.5 }}>
        {placeholders.map((_, i) => (
          <Box
            key={i}
            onClick={() => setSelectedImage(i)}
            sx={{
              flex: 1,
              aspectRatio: "1",
              bgcolor: "#f8f8f8",
              borderRadius: 3,
              cursor: "pointer",
              border: selectedImage === i ? "2px solid #1a1a1a" : "2px solid transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.5rem",
              opacity: selectedImage === i ? 1 : 0.6,
              transition: "all 0.2s",
              "&:hover": { opacity: 1 },
            }}
          >
            👜
          </Box>
        ))}
      </Box>

      {/* Full Screen Zoom Modal / Lightbox */}
      <Modal
        open={zoomOpen}
        onClose={handleZoomClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            sx: { backgroundColor: "rgba(0, 0, 0, 0.9)" },
          },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "90vw",
            maxWidth: 1000,
            height: "90vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            outline: "none",
          }}
        >
          {/* Close Button */}
          <IconButton
            onClick={handleZoomClose}
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              color: "#fff",
              bgcolor: "rgba(255,255,255,0.1)",
              "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
            }}
          >
            <CloseIcon />
          </IconButton>

          {/* Image Counter */}
          <Box
            sx={{
              position: "absolute",
              top: 24,
              left: "50%",
              transform: "translateX(-50%)",
              color: "#fff",
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            {selectedImage + 1} / {placeholders.length}
          </Box>

          {/* Zoomed Image */}
          <Box
            sx={{
              width: "100%",
              height: "80%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "#f8f8f8",
              borderRadius: 4,
            }}
          >
            <Box sx={{ fontSize: "12rem", opacity: 0.5 }}>👜</Box>
          </Box>

          {/* Navigation Arrows */}
          <IconButton
            onClick={handlePrev}
            sx={{
              position: "absolute",
              left: { xs: 8, md: 24 },
              top: "50%",
              transform: "translateY(-50%)",
              bgcolor: "#fff",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              "&:hover": { bgcolor: "#fff", transform: "translateY(-50%) scale(1.1)" },
              transition: "transform 0.2s",
            }}
          >
            <ChevronLeft />
          </IconButton>
          <IconButton
            onClick={handleNext}
            sx={{
              position: "absolute",
              right: { xs: 8, md: 24 },
              top: "50%",
              transform: "translateY(-50%)",
              bgcolor: "#fff",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              "&:hover": { bgcolor: "#fff", transform: "translateY(-50%) scale(1.1)" },
              transition: "transform 0.2s",
            }}
          >
            <ChevronRight />
          </IconButton>

          {/* Thumbnail Strip */}
          <Box sx={{ display: "flex", gap: 1, mt: 3 }}>
            {placeholders.map((_, i) => (
              <Box
                key={i}
                onClick={() => setSelectedImage(i)}
                sx={{
                  width: 60,
                  height: 60,
                  bgcolor: "#f8f8f8",
                  borderRadius: 2,
                  cursor: "pointer",
                  border: selectedImage === i ? "2px solid #fff" : "2px solid transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.2rem",
                  opacity: selectedImage === i ? 1 : 0.5,
                  transition: "all 0.2s",
                  "&:hover": { opacity: 1 },
                }}
              >
                👜
              </Box>
            ))}
          </Box>
        </Box>
      </Modal>
    </Box>
  );
}