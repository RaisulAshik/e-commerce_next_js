"use client";

import { useState } from "react";
import { use } from "react";
import { Box, Container, Grid, Typography, Divider, Breadcrumbs, Link } from "@mui/material";
import { ProductInfo, ProductTabs, BuyNowButton, RelatedProducts, SizeSelector } from "@/components/product";
import { categories } from "@/data/categories";
import { Product } from "@/types";
import ProductGallery from "@/components/product/ProductGallery";
import QuantitySelector from "@/components/product/QuantitySelector";
import AddToCartButton from "@/components/product/AddToCartButton";
import WishlistButton from "@/components/product/WishlistButton";
import ShareButton from "@/components/product/ShareButton";
import { Home, NavigateNext } from "@mui/icons-material";
import ColorSelector from "@/components/product/ColorSelector";
import ProductFeatures from "@/components/product/ProductFeatures";

// Breadcrumb Icons
const HomeIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
);

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState(0);
    const [selectedSize, setSelectedSize] = useState(1);

    // Mock product
    const product: Product = {
        id: "1",
        name: slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
        slug,
        description: "A timeless silhouette crafted from the finest full-grain Italian leather. Each piece is meticulously handcrafted by skilled artisans, designed to age beautifully.",
        price: 389,
        comparePrice: 519,
        images: [],
        category: categories[0],
        categoryId: "1",
        stock: 8,
        rating: 4.8,
        reviewCount: 128,
        isNew: true,
        isFeatured: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    return (
        <Box sx={{ py: 2 }}>
            {/* Breadcrumb Navigation */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
                    <Box sx={{ color: "#999", display: "flex" }}><HomeIcon /></Box>
                    <Typography sx={{ fontSize: 12, color: "#999", "&:hover": { color: "#1a1a1a" } }}>Home</Typography>
                </Link>
                <Typography sx={{ fontSize: 12, color: "#ddd" }}>/</Typography>
                <Link href="/products" style={{ textDecoration: "none" }}>
                    <Typography sx={{ fontSize: 12, color: "#999", "&:hover": { color: "#1a1a1a" } }}>Products</Typography>
                </Link>
                <Typography sx={{ fontSize: 12, color: "#ddd" }}>/</Typography>
                <Link href={`/categories/${product.category.slug}`} style={{ textDecoration: "none" }}>
                    <Typography sx={{ fontSize: 12, color: "#999", "&:hover": { color: "#1a1a1a" } }}>{product.category.name}</Typography>
                </Link>
                <Typography sx={{ fontSize: 12, color: "#ddd" }}>/</Typography>
                <Typography sx={{ fontSize: 12, color: "#1a1a1a" }}>{product.name}</Typography>
            </Box>

            <Grid container spacing={6}>
                {/* Left: Image Gallery */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <ProductGallery images={product.images} />
                </Grid>

                {/* Right: Product Info */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <ProductInfo product={product} />

                    <Divider sx={{ my: 1, borderColor: "#f0f0f0" }} />

                    {/* Color Selection */}
                    <ColorSelector selected={selectedColor} onChange={setSelectedColor} />

                    {/* Size Selection */}
                    <SizeSelector selected={selectedSize} onChange={setSelectedSize} />

                    {/* Quantity */}
                    <Box sx={{ mb: 1 }}>
                        <Typography sx={{ fontSize: 12, color: "#999", letterSpacing: 1, mb: 0.5 }}>QUANTITY</Typography>
                        <QuantitySelector value={quantity} onChange={setQuantity} max={product.stock} />
                    </Box>

                    {/* Action Buttons */}
                    <Box sx={{ display: "flex", gap: 1.5, mb: 0.5}}>
                        <Box sx={{ flex: 1 }}>
                            <AddToCartButton product={product} quantity={quantity} />
                        </Box>
                        <WishlistButton product={product} />
                        <ShareButton />
                    </Box>
                    <BuyNowButton product={product} />

                    {/* Trust Features */}
                    <ProductFeatures />
                </Grid>
            </Grid>

            {/* Tabs */}
            <ProductTabs product={product} />

            {/* Related Products */}
            <RelatedProducts products={[]} />
        </Box>
    );
}