"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
    Box, Container, Typography, IconButton, Badge, InputBase, Button,
    Popper, Paper, Grow, ClickAwayListener, useMediaQuery, useTheme,
    Drawer, List, ListItemButton, ListItemText, Divider,
} from "@mui/material";
import {
    Search as SearchIcon, FavoriteBorder, ShoppingCartOutlined,
    PersonOutline, Menu as MenuIcon, Close as CloseIcon,
    KeyboardArrowDown, GridView,
} from "@mui/icons-material";
import { useCartStore, useWishlistStore, useUIStore } from "@/store";
import { useHydration } from "@/hooks";
import { categories } from "@/data/categories";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useTranslation } from "@/context";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";

// Logo
export function Logo() {
    return (
        <Link href="/" style={{ textDecoration: "none" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                    sx={{
                        width: 40, height: 32, borderRadius: 1,
                        background: "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
                    }}
                />
                <Typography
                    variant="h5"
                    sx={{ fontWeight: 700, color: "primary.main", display: { xs: "none", sm: "block" } }}
                >
                    {siteConfig.name}
                </Typography>
            </Box>
        </Link>
    );
}

// Category Dropdown
function CategoryDropdown({ onClose }: { onClose: () => void }) {
    const { t } = useTranslation();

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
                <Typography variant="subtitle2" fontWeight={600}>{t("categories.allCategories")}</Typography>
                <Link href="/categories" onClick={onClose}>
                    <Typography variant="caption" color="primary" sx={{ "&:hover": { textDecoration: "underline" } }}>
                        {t("common.viewAll")} →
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
                                    {t("common.viewAll")} →
                                </Typography>
                            </Link>
                        </Box>
                    </Box>
                ))}
            </Box>
        </Box>
    );
}

// Search Bar
export function SearchBar() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const anchorRef = useRef<HTMLDivElement>(null);
    const { t } = useTranslation();

    return (
        <Box
            ref={anchorRef}
            sx={{
                display: { xs: "none", md: "flex" }, alignItems: "center", bgcolor: "white",
                border: "1px solid", borderColor: "divider", borderRadius: 1, overflow: "hidden",
                width: 700, maxWidth: "100%",
            }}
        >
            <Button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                sx={{
                    px: 2, py: 1.5, borderRadius: 0, borderRight: "1px solid", borderColor: "divider",
                    color: "text.primary", textTransform: "none", minWidth: 160, justifyContent: "space-between",
                    "&:hover": { bgcolor: "grey.50" },
                }}
                endIcon={<KeyboardArrowDown />}
                startIcon={<GridView sx={{ fontSize: 18, color: "error.main" }} />}
            >
                {t("categories.allCategories")}
            </Button>
            <InputBase placeholder={t("common.search")} sx={{ flex: 1, px: 2, py: 1, fontSize: "0.875rem" }} />
            <Button sx={{ bgcolor: "error.main", color: "white", borderRadius: 0, px: 3, py: 1.5, minWidth: 50, "&:hover": { bgcolor: "error.dark" } }}>
                <SearchIcon />
            </Button>
            <Popper open={isDropdownOpen} anchorEl={anchorRef.current} placement="bottom-start" transition sx={{ zIndex: 1300 }}>
                {({ TransitionProps }) => (
                    <Grow {...TransitionProps}>
                        <Paper>
                            <ClickAwayListener onClickAway={() => setIsDropdownOpen(false)}>
                                <Box><CategoryDropdown onClose={() => setIsDropdownOpen(false)} /></Box>
                            </ClickAwayListener>
                        </Paper>
                    </Grow>
                )}
            </Popper>
        </Box>
    );
}

// Nav Links
export function NavLinks() {
    const { t } = useTranslation();

    return (
        <Box sx={{ display: { xs: "none", lg: "flex" }, gap: 3, ml: 2 }}>
            {mainNavigation.map((item) => (
                <Link key={item.href} href={item.href} style={{ textDecoration: "none" }}>
                    <Typography
                        variant="body2"
                        sx={{
                            color: item.href === "/" ? "text.primary" : "text.secondary",
                            fontWeight: item.href === "/" ? 600 : 400,
                            "&:hover": { color: "primary.main" },
                        }}
                    >
                        {item.key ? t(`nav.${item.key}`) : item.label}
                    </Typography>
                </Link>
            ))}
        </Box>
    );
}

// Header Icons
export function HeaderIcons() {
    const { items: wishlistItems } = useWishlistStore();
    const { getItemCount, openCart } = useCartStore();
    const mounted = useHydration();

    // Show 0 during SSR to avoid hydration mismatch
    const cartCount = mounted ? getItemCount() : 0;
    const wishlistCount = mounted ? wishlistItems.length : 0;

    return (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
                <LanguageSwitcher variant="icon" />
            </Box>
            <IconButton component={Link} href="/account/wishlist">
                <Badge badgeContent={wishlistCount} color="error"><FavoriteBorder /></Badge>
            </IconButton>
            <IconButton onClick={openCart}>
                <Badge badgeContent={cartCount} color="error"><ShoppingCartOutlined /></Badge>
            </IconButton>
            <IconButton component={Link} href="/account" sx={{ bgcolor: "grey.200", "&:hover": { bgcolor: "grey.300" } }}>
                <PersonOutline />
            </IconButton>
        </Box>
    );
}

// Mobile Drawer
export function MobileDrawer() {
    const { isMobileMenuOpen, closeMobileMenu } = useUIStore();
    const { t } = useTranslation();

    return (
        <Drawer anchor="left" open={isMobileMenuOpen} onClose={closeMobileMenu} PaperProps={{ sx: { width: 300 } }}>
            <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Logo />
                <IconButton onClick={closeMobileMenu}><CloseIcon /></IconButton>
            </Box>
            <Divider />
            <Box sx={{ p: 2, display: "flex", justifyContent: "center" }}>
                <LanguageSwitcher variant="text" />
            </Box>
            <Divider />
            <Box sx={{ p: 2 }}>
                <InputBase placeholder={`${t("common.search")}...`} fullWidth sx={{ px: 2, py: 1, bgcolor: "grey.100", borderRadius: 1 }} />
            </Box>
            <List>
                {mainNavigation.map((item) => (
                    <ListItemButton key={item.href} component={Link} href={item.href} onClick={closeMobileMenu}>
                        <ListItemText primary={item.key ? t(`nav.${item.key}`) : item.label} />
                    </ListItemButton>
                ))}
            </List>
            <Divider />
            <Typography variant="subtitle2" sx={{ px: 2, py: 1, fontWeight: 600 }}>{t("categories.title")}</Typography>
            <List>
                {categories.map((category) => (
                    <ListItemButton key={category.id} component={Link} href={`/categories/${category.slug}`} onClick={closeMobileMenu}>
                        <ListItemText primary={`${category.icon} ${category.name}`} secondary={`${category.productCount} ${t("products.title").toLowerCase()}`} />
                    </ListItemButton>
                ))}
            </List>
        </Drawer>
    );
}

// Main Header
export function Header() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const { openMobileMenu } = useUIStore();

    return (
        <>
            <Box component="header" sx={{ bgcolor: "background.paper", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", position: "sticky", top: 0, zIndex: 1100, width: "100%" }}>
                <Box className="inner-container">
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 80, gap: 2 }}>
                        {isMobile && <IconButton onClick={openMobileMenu} sx={{ mr: 1 }}><MenuIcon /></IconButton>}
                        <Logo />
                        <SearchBar />
                        <NavLinks />
                        <HeaderIcons />
                    </Box>
                </Box>
            </Box>
            <MobileDrawer />
        </>
    );
}

export default Header;