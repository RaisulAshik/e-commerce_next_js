import Link from "next/link";
import { Box, Container, Typography, Grid, Card, CardContent } from "@mui/material";
import { categories } from "@/data/categories";
import { formatProductCount } from "@/lib/formatters";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Categories" };

export default function CategoriesPage() {
  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="xl">
        <Typography variant="h4" fontWeight={700} gutterBottom>All Categories</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>Browse our wide selection of categories</Typography>
        
        <Grid container spacing={3}>
          {categories.map((category) => (
            <Grid size={{ xs: 6, sm: 4, md: 3 }} key={category.id}>
              <Link href={`/categories/${category.slug}`} style={{ textDecoration: "none" }}>
                <Card sx={{ height: "100%", cursor: "pointer", "&:hover": { transform: "translateY(-4px)", boxShadow: 4 }, transition: "all 0.3s" }}>
                  <Box sx={{ height: 160, bgcolor: category.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "4rem" }}>
                    {category.icon}
                  </Box>
                  <CardContent>
                    <Typography variant="h6" fontWeight={600}>{category.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{formatProductCount(category.productCount)}</Typography>
                    <Box sx={{ mt: 2 }}>
                      {category.subcategories.slice(0, 3).map((sub) => (
                        <Typography key={sub.id} variant="caption" color="text.secondary" sx={{ display: "block" }}>
                          {sub.name}
                        </Typography>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}