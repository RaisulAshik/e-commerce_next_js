"use client";
import categories from "@/data/categories";
import { Box, Typography } from "@mui/material";
import Link from "next/link";

// Category Dropdown

// Category Dropdown
function CategoryDropdown({ onClose }: { onClose: () => void }) {
    return (
        <Box
            sx={{
                width: 700, bgcolor: "background.paper", borderRadius: 2,
                boxShadow: "0 8px 32px rgba(0,0,0,0.15)", border: "1px solid", borderColor: "divider",
            }}
        >
            <Box
                sx={{
                    px: 3, py: 1.5, bgcolor: "grey.50", borderBottom: "1px solid", borderColor: "divider",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                }}
            >
                <Typography variant="subtitle2" fontWeight={600}>Browse All Categories</Typography>
                <Link href="/categories" onClick={onClose}>
                    <Typography variant="caption" color="primary" sx={{ "&:hover": { textDecoration: "underline" } }}>
                        View All →
                    </Typography>
                </Link>
            </Box>
            <Box sx={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 2, p: 3 }}>
                {categories.map((category) => (
                    <Box key={category.id}>
                        <Link href={`/categories/${category.slug}`} onClick={onClose} style={{ textDecoration: "none" }}>
                            <Box sx={{ display: "inline-block", px: 1.5, py: 0.5, bgcolor: category.color, borderRadius: 1, mb: 1, cursor: "pointer", "&:hover": { opacity: 0.9 } }}>
                                <Typography variant="caption" fontWeight={600}>
                                    {category.icon} {category.name}
                                </Typography>
                            </Box>
                        </Link>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                            {category.subcategories.slice(0, 5).map((sub) => (
                                <Link key={sub.id} href={`/categories/${category.slug}/${sub.slug}`} onClick={onClose} style={{ textDecoration: "none" }}>
                                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", "&:hover": { color: "primary.main" } }}>
                                        {sub.name}
                                    </Typography>
                                </Link>
                            ))}
                            <Link href={`/categories/${category.slug}`} onClick={onClose} style={{ textDecoration: "none" }}>
                                <Typography variant="caption" color="primary" sx={{ "&:hover": { textDecoration: "underline" } }}>
                                    View All →
                                </Typography>
                            </Link>
                        </Box>
                    </Box>
                ))}
            </Box>
        </Box>
    );
}

export default CategoryDropdown;
