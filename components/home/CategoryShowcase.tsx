"use client";

import Link from "next/link";
import { Box, Typography, Grid, Card, CardContent } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";
import { motion } from "framer-motion";
import { categories } from "@/data/categories";
import { formatProductCount } from "@/lib/formatters";

export function CategoryCards() {
  return (
    <Box sx={{ py: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>Shop by Category</Typography>
          <Typography variant="body1" color="text.secondary">Browse our wide selection of categories</Typography>
        </Box>
        <Link href="/categories">
          <Typography color="primary" sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>View All <ArrowForward fontSize="small" /></Typography>
        </Link>
      </Box>
      <Grid container spacing={3}>
        {categories.map((category, index) => (
          <Grid size={{ xs: 6, sm: 4, md: 2 }} key={category.id}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.1 }}>
              <Link href={`/categories/${category.slug}`} style={{ textDecoration: "none" }}>
                <Card sx={{ height: "100%", cursor: "pointer", "&:hover": { transform: "translateY(-4px)", boxShadow: "0 12px 24px rgba(0,0,0,0.12)" }, transition: "all 0.3s ease" }}>
                  <Box sx={{ height: 160, bgcolor: category.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3.5rem" }}>{category.icon}</Box>
                  <CardContent sx={{ textAlign: "center" }}>
                    <Typography variant="subtitle1" fontWeight={600}>{category.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{formatProductCount(category.productCount)}</Typography>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default CategoryCards;