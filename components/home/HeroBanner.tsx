"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Box, Typography, Button, Grid, IconButton } from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import { heroSlides } from "@/data/banners";

export function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  const slide = heroSlides[currentSlide];

  return (
    <Box
      sx={{ position: "relative", overflow: "hidden", mx: "calc(-1 * var(--padding-x))" }}
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <Box
            sx={{
              background: slide.background,
              color: "white",
              py: { xs: 3, md: 6 },
              px: "var(--padding-x)",
              minHeight: { xs: 500, md: 550 },
              display: "flex",
              alignItems: "center",
            }}
          >
            <Box sx={{ maxWidth: 1280, mx: "auto", width: "100%" }}>
              <Grid container spacing={4} alignItems="center">
                <Grid size={{ xs: 12, md: 6 }}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <Typography variant="overline" sx={{ opacity: 0.9, letterSpacing: 3, fontWeight: 600 }}>
                      {slide.tagline}
                    </Typography>
                    <Typography
                      variant="h2"
                      sx={{ fontWeight: 700, my: 2, fontSize: { xs: "2rem", sm: "2.5rem", md: "3.5rem" }, lineHeight: 1.2 }}
                    >
                      {slide.title}
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{ opacity: 0.9, mb: 4, fontWeight: 400, fontSize: { xs: "1rem", md: "1.25rem" }, maxWidth: 500 }}
                    >
                      {slide.description}
                    </Typography>
                    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                      <Button
                        component={Link}
                        href={slide.primaryButton.link}
                        variant="contained"
                        size="large"
                        sx={{ bgcolor: "white", color: "grey.900", px: 4, py: 1.5, borderRadius: 5, fontWeight: 600, "&:hover": { bgcolor: "grey.100" } }}
                      >
                        {slide.primaryButton.text}
                      </Button>
                      {slide.secondaryButton && (
                        <Button
                          component={Link}
                          href={slide.secondaryButton.link}
                          variant="outlined"
                          size="large"
                          sx={{ color: "white", borderColor: "white", px: 4, py: 1.5, borderRadius: 5, "&:hover": { borderColor: "white", bgcolor: "rgba(255,255,255,0.1)" } }}
                        >
                          {slide.secondaryButton.text}
                        </Button>
                      )}
                    </Box>
                  </motion.div>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: { xs: 250, md: 400 },
                        bgcolor: "rgba(255,255,255,0.1)",
                        borderRadius: 4,
                        fontSize: { xs: "4rem", md: "6rem" },
                      }}
                    >
                      {slide.emoji}
                    </Box>
                  </motion.div>
                </Grid>
              </Grid>
            </Box>
          </Box>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <IconButton
        onClick={prevSlide}
        sx={{
          position: "absolute",
          left: { xs: 8, md: 24 },
          top: "50%",
          transform: "translateY(-50%)",
          bgcolor: "rgba(255,255,255,0.2)",
          color: "white",
          "&:hover": { bgcolor: "rgba(255,255,255,0.3)" },
          width: { xs: 40, md: 50 },
          height: { xs: 40, md: 50 },
        }}
      >
        <ChevronLeft fontSize="large" />
      </IconButton>
      <IconButton
        onClick={nextSlide}
        sx={{
          position: "absolute",
          right: { xs: 8, md: 24 },
          top: "50%",
          transform: "translateY(-50%)",
          bgcolor: "rgba(255,255,255,0.2)",
          color: "white",
          "&:hover": { bgcolor: "rgba(255,255,255,0.3)" },
          width: { xs: 40, md: 50 },
          height: { xs: 40, md: 50 },
        }}
      >
        <ChevronRight fontSize="large" />
      </IconButton>

      {/* Dots Indicator */}
      <Box
        sx={{
          position: "absolute",
          bottom: 24,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 1.5,
        }}
      >
        {heroSlides.map((_: typeof heroSlides[0], index: number) => (
          <Box
            key={index}
            onClick={() => goToSlide(index)}
            sx={{
              width: currentSlide === index ? 32 : 12,
              height: 12,
              borderRadius: 6,
              bgcolor: currentSlide === index ? "white" : "rgba(255,255,255,0.4)",
              cursor: "pointer",
              transition: "all 0.3s ease",
              "&:hover": { bgcolor: currentSlide === index ? "white" : "rgba(255,255,255,0.6)" },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}

export default HeroBanner;