"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Box, Container, Typography, Grid, Drawer, Button, useMediaQuery, useTheme, CircularProgress, MenuItem, Menu } from "@mui/material";
import { FilterList, KeyboardArrowDown } from "@mui/icons-material";
import { categories } from "@/data/categories";
import { Product } from "@/types";
import FilterContent from "@/components/category/FilterContent";
import ProductGrid from "@/components/product/ProductGrid";
import { useParams } from "next/navigation";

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

// Generate more mock products for infinite scroll demo
const generateProducts = (count: number, startIndex: number): Product[] =>
    Array.from({ length: count }, (_, i) => {
        const index = startIndex + i;
        return {
            id: `p${index + 1}`,
            name: `Product ${index + 1}`,
            slug: `product-${index + 1}`,
            description: "Great product with premium quality materials and elegant design.",
            price: 49.99 + (index % 10) * 15,
            comparePrice: index % 3 === 0 ? 79.99 + (index % 10) * 15 : undefined,
            images: [],
            category: categories[index % 6],
            categoryId: categories[index % 6].id,
            stock: 50,
            rating: 4 + Math.random(),
            reviewCount: Math.floor(Math.random() * 200),
            isNew: index % 5 === 0,
            isFeatured: index % 4 === 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
    });

// Total available products (simulating a database)
const TOTAL_PRODUCTS = 40;
const INITIAL_LOAD = 8;
const LOAD_MORE_COUNT = 4;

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

const ALL_PRODUCTS = generateProducts(TOTAL_PRODUCTS, 0);
export default function ProductsPage({ params }: { params: { slug: string } }) {
    const { slug } = useParams<{ slug: string }>();
    const category = categories?.find((c) => c.slug === slug);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const [filterOpen, setFilterOpen] = useState(false);
    const [displayCount, setDisplayCount] = useState(INITIAL_LOAD);
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);
    const [sortBy, setSortBy] = useState<SortOption>("newest");
    const [sortAnchorEl, setSortAnchorEl] = useState<null | HTMLElement>(null);
    const loaderRef = useRef<HTMLDivElement>(null);

    // Memoized sorted and sliced products
    const products = useMemo(() => {
        const sorted = sortProducts(ALL_PRODUCTS, sortBy);
        return sorted.slice(0, displayCount);
    }, [sortBy, displayCount]);

    const hasMore = displayCount < TOTAL_PRODUCTS;

    // Get current sort label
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

    // Handle sort change
    const handleSortChange = (newSort: SortOption) => {
        setSortBy(newSort);
        setSortAnchorEl(null);
    };
    return (
        <Box sx={{ py: 2 }}>
            {/* Header */}
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1, flexWrap: "wrap", gap: 2 }}>
                <Box sx={{ mb: 1, p: 1, bgcolor: category?.color, borderRadius: 3 }}>
                    <Typography variant="h5" fontWeight={700} gutterBottom>
                        {category?.icon} {category?.name}
                    </Typography>
                    {/* <Typography variant="body1" color="text.secondary">
                    Browse {subcategory.productCount} products in {subcategory.name}
                </Typography> */}
                </Box>

                {/* Sort & Filter Controls */}
                <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                    {/* Sort Dropdown */}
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

                    {/* Sort Menu */}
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

                    {/* Mobile Filter Button */}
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
                            <FilterContent />
                        </Box>
                    </Grid>
                )}

                {/* Products Grid */}
                <Grid size={{ xs: 12, md: 9 }}>
                    {/* Initial Loading State */}
                    {initialLoading ? (
                        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 400 }}>
                            <Box sx={{ textAlign: "center" }}>
                                <CircularProgress size={40} sx={{ color: "#1a1a1a" }} />
                                <Typography sx={{ mt: 2, color: "#999", fontSize: 14 }}>Loading products...</Typography>
                            </Box>
                        </Box>
                    ) : (
                        <>
                            {/* Products */}
                            <ProductGrid products={products} />

                            {/* Load More Trigger / Loader */}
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
                    <FilterContent />
                </Box>
            </Drawer>
        </Box>
    );
}