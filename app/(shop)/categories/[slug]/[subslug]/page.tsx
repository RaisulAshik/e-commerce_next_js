"use client";

import { useState, useEffect, useRef, useCallback, useMemo, use } from "react";
import Link from "next/link";
import { Box, Typography, Grid, Drawer, Button, useMediaQuery, useTheme, CircularProgress, MenuItem, Menu, Breadcrumbs } from "@mui/material";
import { FilterList, KeyboardArrowDown } from "@mui/icons-material";
import { categories } from "@/data/categories";
import { Product } from "@/types";
import ProductGrid from "@/components/product/ProductGrid";

// Sorting options
type SortOption = "newest" | "price-low" | "price-high" | "rating" | "popular" | "name-az" | "name-za";

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest First" },
  { value: "popular", label: "Most Popular" },
  { value: "rating", label: "Highest Rated" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "name-az", label: "Name: A to Z" },
  { value: "name-za", label: "Name: Z to A" },
];

// Sort function
const sortProducts = (products: Product[], sortBy: SortOption): Product[] => {
  const sorted = [...products];
  switch (sortBy) {
    case "newest":
      return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    case "price-low":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-high":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "popular":
      return sorted.sort((a, b) => b.reviewCount - a.reviewCount);
    case "name-az":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "name-za":
      return sorted.sort((a, b) => b.name.localeCompare(a.name));
    default:
      return sorted;
  }
};

// Constants
const TOTAL_PRODUCTS = 40;
const INITIAL_LOAD = 8;
const LOAD_MORE_COUNT = 4;

// Filter content component
const FilterContent = ({ category, subcategory }: { category: typeof categories[0]; subcategory: typeof categories[0]["subcategories"][0] }) => (
  <Box sx={{ p: 3 }}>
    <Typography sx={{ fontSize: 16, fontWeight: 600, color: "#1a1a1a", mb: 3 }}>Filters</Typography>
    
    <Typography sx={{ fontSize: 12, color: "#999", letterSpacing: 1, mb: 2 }}>SUBCATEGORIES</Typography>
    {category.subcategories.map((sub) => (
      <Link 
        key={sub.id} 
        href={`/categories/${category.slug}/${sub.slug}`}
        style={{ textDecoration: "none" }}
      >
        <Typography 
          sx={{ 
            py: 1, 
            fontSize: 14,
            color: sub.id === subcategory.id ? "#1a1a1a" : "#666",
            fontWeight: sub.id === subcategory.id ? 500 : 400,
            cursor: "pointer", 
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            "&:hover": { color: "#1a1a1a" } 
          }}
        >
          {sub.name}
          {sub.id === subcategory.id && <Box component="span" sx={{ ml: "auto" }}>✓</Box>}
        </Typography>
      </Link>
    ))}
    
    <Typography sx={{ fontSize: 12, color: "#999", letterSpacing: 1, mt: 4, mb: 2 }}>PRICE RANGE</Typography>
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

export default function SubcategoryPage({ params }: { params: Promise<{ slug: string; subslug: string }> }) {
  // Unwrap params using React.use() for Next.js 16
  const { slug, subslug } = use(params);
  const category = categories.find((c) => c.slug === slug) || categories[0];
  const subcategory = category.subcategories.find((s) => s.slug === subslug) || category.subcategories[0];

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [filterOpen, setFilterOpen] = useState(false);
  const [displayCount, setDisplayCount] = useState(INITIAL_LOAD);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [sortAnchorEl, setSortAnchorEl] = useState<null | HTMLElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);

  // Generate products for this subcategory (memoized to avoid regeneration)
  const allSubcategoryProducts = useMemo(() => 
    Array.from({ length: TOTAL_PRODUCTS }, (_, i) => ({
      id: `subcat-${subslug}-${i + 1}`,
      name: `${subcategory.name} ${String.fromCharCode(65 + (i % 26))}${i + 1}`,
      slug: `${subslug}-product-${i + 1}`,
      description: "Great product with premium quality materials and elegant design.",
      price: 49.99 + (i % 10) * 15 + Math.random() * 50,
      comparePrice: i % 3 === 0 ? 79.99 + (i % 10) * 15 + Math.random() * 50 : undefined,
      images: [],
      category,
      categoryId: category.id,
      stock: 30 + Math.floor(Math.random() * 20),
      rating: 3.5 + Math.random() * 1.5,
      reviewCount: Math.floor(Math.random() * 500),
      isNew: i % 5 === 0,
      isFeatured: i % 4 === 0,
      createdAt: new Date(Date.now() - i * 86400000).toISOString(),
      updatedAt: new Date().toISOString(),
    })), [subslug, subcategory, category]);

  // Memoized sorted and sliced products
  const products = useMemo(() => {
    const sorted = sortProducts(allSubcategoryProducts, sortBy);
    return sorted.slice(0, displayCount);
  }, [allSubcategoryProducts, sortBy, displayCount]);

  const hasMore = displayCount < TOTAL_PRODUCTS;
  const currentSortLabel = sortOptions.find(opt => opt.value === sortBy)?.label || "Sort";

  // Initial load simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Load more products function
  const loadMoreProducts = useCallback(async () => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setDisplayCount(prev => Math.min(prev + LOAD_MORE_COUNT, TOTAL_PRODUCTS));
    setLoading(false);
  }, [loading, hasMore]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && hasMore && !loading && !initialLoading) {
          loadMoreProducts();
        }
      },
      { threshold: 0.1, rootMargin: "100px" }
    );

    const currentLoader = loaderRef.current;
    if (currentLoader) {
      observer.observe(currentLoader);
    }

    return () => {
      if (currentLoader) {
        observer.unobserve(currentLoader);
      }
    };
  }, [hasMore, loading, initialLoading, loadMoreProducts]);

  const handleSortChange = (newSort: SortOption) => {
    setSortBy(newSort);
    setSortAnchorEl(null);
  };

  // Not found state
  if (!category || !subcategory) {
    return (
      <Box sx={{ py: 8, textAlign: "center" }}>
        <Typography sx={{ fontSize: "4rem", mb: 3 }}>🔍</Typography>
        <Typography sx={{ fontFamily: "Georgia, serif", fontSize: 28, color: "#1a1a1a", mb: 2 }}>
          Subcategory not found
        </Typography>
        <Link href="/categories" style={{ textDecoration: "none" }}>
          <Typography sx={{ color: "#666", "&:hover": { color: "#1a1a1a" } }}>
            ← Back to Categories
          </Typography>
        </Link>
      </Box>
    );
  }

  return (
    <Box sx={{ py: 2 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 1 }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <Typography sx={{ fontSize: 14, color: "#999", "&:hover": { color: "#1a1a1a" } }}>Home</Typography>
        </Link>
        <Link href="/categories" style={{ textDecoration: "none" }}>
          <Typography sx={{ fontSize: 14, color: "#999", "&:hover": { color: "#1a1a1a" } }}>Categories</Typography>
        </Link>
        <Link href={`/categories/${category.slug}`} style={{ textDecoration: "none" }}>
          <Typography sx={{ fontSize: 14, color: "#999", "&:hover": { color: "#1a1a1a" } }}>{category.name}</Typography>
        </Link>
        <Typography sx={{ fontSize: 14, color: "#1a1a1a" }}>{subcategory.name}</Typography>
      </Breadcrumbs>

      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1, flexWrap: "wrap", gap: 2 }}>
        <Box>
          <Box sx={{ display: "inline-flex", alignItems: "center", gap: 2, p: 2, px: 3, bgcolor: category.color, borderRadius: 3, mb: 2 }}>
            <Typography sx={{ fontSize: 32 }}>{category.icon}</Typography>
            <Box>
              <Typography sx={{ fontFamily: "Georgia, serif", fontSize: { xs: 24, md: 32 }, fontWeight: 400, color: "#1a1a1a" }}>
                {subcategory.name}
              </Typography>
              <Typography sx={{ fontSize: 14, color: "#666" }}>
                {initialLoading ? "Loading..." : `Showing ${products.length} of ${TOTAL_PRODUCTS} products`}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Sort & Filter Controls */}
        <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
          <Button
            onClick={(e) => setSortAnchorEl(e.currentTarget)}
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
              minWidth: { xs: "auto", sm: 180 },
              justifyContent: "space-between",
              "&:hover": { borderColor: "#1a1a1a", bgcolor: "#fff" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box sx={{ display: { xs: "none", sm: "block" } }}>Sort:</Box>
              <Box sx={{ fontWeight: 500 }}>{currentSortLabel}</Box>
            </Box>
          </Button>

          <Menu
            anchorEl={sortAnchorEl}
            open={Boolean(sortAnchorEl)}
            onClose={() => setSortAnchorEl(null)}
            PaperProps={{
              sx: {
                mt: 1,
                borderRadius: 2,
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                minWidth: 200,
              }
            }}
          >
            {sortOptions.map((option) => (
              <MenuItem
                key={option.value}
                onClick={() => handleSortChange(option.value)}
                selected={sortBy === option.value}
                sx={{
                  py: 1.5,
                  px: 2,
                  fontSize: 14,
                  color: sortBy === option.value ? "#1a1a1a" : "#666",
                  fontWeight: sortBy === option.value ? 500 : 400,
                  bgcolor: sortBy === option.value ? "#f8f8f8" : "transparent",
                  "&:hover": { bgcolor: "#f5f5f5" },
                }}
              >
                {option.label}
                {sortBy === option.value && (
                  <Box component="span" sx={{ ml: "auto", color: "#1a1a1a" }}>✓</Box>
                )}
              </MenuItem>
            ))}
          </Menu>

          {isMobile && (
            <Button
              startIcon={<FilterList />}
              onClick={() => setFilterOpen(true)}
              sx={{
                border: "1px solid #e5e5e5",
                borderRadius: 2,
                px: 2,
                py: 1,
                color: "#1a1a1a",
                textTransform: "none",
                fontSize: 14,
                "&:hover": { borderColor: "#1a1a1a" },
              }}
            >
              Filters
            </Button>
          )}
        </Box>
      </Box>

      <Grid container spacing={4}>
        {/* Sidebar Filters - Desktop */}
        {!isMobile && (
          <Grid size={{ md: 3 }}>
            <Box
              sx={{
                position: "sticky",
                top: 100,
                bgcolor: "#fff",
                borderRadius: 3,
                border: "1px solid #f0f0f0",
                overflow: "hidden",
              }}
            >
              <FilterContent category={category} subcategory={subcategory} />
            </Box>
          </Grid>
        )}

        {/* Products Grid */}
        <Grid size={{ xs: 12, md: 9 }}>
          {initialLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 400 }}>
              <Box sx={{ textAlign: "center" }}>
                <CircularProgress size={40} sx={{ color: "#1a1a1a" }} />
                <Typography sx={{ mt: 2, color: "#999", fontSize: 14 }}>Loading products...</Typography>
              </Box>
            </Box>
          ) : (
            <>
              <ProductGrid products={products} />

              <Box
                ref={loaderRef}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  py: 6,
                  minHeight: 100,
                }}
              >
                {loading && (
                  <Box sx={{ textAlign: "center" }}>
                    <CircularProgress size={32} sx={{ color: "#1a1a1a" }} />
                    <Typography sx={{ mt: 1.5, color: "#999", fontSize: 13 }}>
                      Loading more products...
                    </Typography>
                  </Box>
                )}

                {!hasMore && products.length > 0 && (
                  <Box sx={{ textAlign: "center" }}>
                    <Typography sx={{ color: "#999", fontSize: 14 }}>
                      You&apos;ve reached the end
                    </Typography>
                    <Typography sx={{ color: "#ccc", fontSize: 12, mt: 0.5 }}>
                      {products.length} products displayed
                    </Typography>
                  </Box>
                )}
              </Box>
            </>
          )}
        </Grid>
      </Grid>

      {/* Mobile Filter Drawer */}
      <Drawer
        anchor="left"
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        PaperProps={{
          sx: { borderRadius: "0 16px 16px 0" }
        }}
      >
        <Box sx={{ width: 300 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 2, borderBottom: "1px solid #f0f0f0" }}>
            <Typography sx={{ fontSize: 16, fontWeight: 600 }}>Filters</Typography>
            <Button onClick={() => setFilterOpen(false)} sx={{ minWidth: "auto", color: "#999" }}>✕</Button>
          </Box>
          <FilterContent category={category} subcategory={subcategory} />
        </Box>
      </Drawer>
    </Box>
  );
}