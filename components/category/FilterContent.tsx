"use client";
import categories from "@/data/categories";
import { Box, Button, Typography } from "@mui/material";

const FilterContent = () => (
    <Box sx={{ p: 2 }}>
      <Typography sx={{ fontSize: 16, fontWeight: 600, color: "#1a1a1a", mb: 2 }}>Filters</Typography>
      
      {/* Categories */}
      <Typography sx={{ fontSize: 12, color: "#999", letterSpacing: 1, mb: 1 }}>CATEGORIES</Typography>
      {categories.map((cat) => (
        <Typography 
          key={cat.id} 
          sx={{ 
            py: 0.5, 
            fontSize: 14,
            color: "#666",
            cursor: "pointer", 
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            "&:hover": { color: "#1a1a1a" } 
          }}
        >
          <span style={{ fontSize: 18 }}>{cat.icon}</span> {cat.name}
        </Typography>
      ))}
      
      {/* Price Range */}
      <Typography sx={{ fontSize: 12, color: "#999", letterSpacing: 1, mt: 2, mb: 1 }}>PRICE RANGE</Typography>
      <Box sx={{ display: "flex", gap: 1.5 }}>
        <Box
          component="input"
          type="number"
          placeholder="Min"
          sx={{
            width: "50%",
            p: 1.5,
            border: "1px solid #e5e5e5",
            borderRadius: 2,
            fontSize: 14,
            outline: "none",
            "&:focus": { borderColor: "#1a1a1a" },
          }}
        />
        <Box
          component="input"
          type="number"
          placeholder="Max"
          sx={{
            width: "50%",
            p: 1.5,
            border: "1px solid #e5e5e5",
            borderRadius: 2,
            fontSize: 14,
            outline: "none",
            "&:focus": { borderColor: "#1a1a1a" },
          }}
        />
      </Box>
      
      {/* Apply Button */}
      <Button
        fullWidth
        sx={{
          mt: 3,
          py: 1.5,
          bgcolor: "#1a1a1a",
          color: "#fff",
          borderRadius: 2,
          textTransform: "none",
          fontSize: 14,
          "&:hover": { bgcolor: "#2d2d2d" },
        }}
      >
        Apply Filters
      </Button>
    </Box>
  );
export default FilterContent;