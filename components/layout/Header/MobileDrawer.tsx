"use client";

import mainNavigation from "@/config/navigation";
import categories from "@/data/categories";
import { useUIStore } from "@/store";
import { Drawer, Box, IconButton, Divider, InputBase, List, ListItemButton, ListItemText, Typography } from "@mui/material";
import Link from "next/link";
import Logo from "./Logo";
import CloseIcon from "@mui/icons-material/Close";

// Mobile Drawer
export function MobileDrawer() {
    const { isMobileMenuOpen, closeMobileMenu } = useUIStore();

    return (
        <Drawer anchor="left" open={isMobileMenuOpen} onClose={closeMobileMenu} PaperProps={{ sx: { width: 300 } }}>
            <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Logo />
                <IconButton onClick={closeMobileMenu}><CloseIcon /></IconButton>
            </Box>
            <Divider />
            <Box sx={{ p: 2 }}>
                <InputBase placeholder="Search..." fullWidth sx={{ px: 2, py: 1, bgcolor: "grey.100", borderRadius: 1 }} />
            </Box>
            <List>
                {mainNavigation.map((item) => (
                    <ListItemButton key={item.href} component={Link} href={item.href} onClick={closeMobileMenu}>
                        <ListItemText primary={item.label} />
                    </ListItemButton>
                ))}
            </List>
            <Divider />
            <Typography variant="subtitle2" sx={{ px: 2, py: 1, fontWeight: 600 }}>Categories</Typography>
            <List>
                {categories.map((category) => (
                    <ListItemButton key={category.id} component={Link} href={`/categories/${category.slug}`} onClick={closeMobileMenu}>
                        <ListItemText primary={`${category.icon} ${category.name}`} secondary={`${category.productCount} products`} />
                    </ListItemButton>
                ))}
            </List>
        </Drawer>
    );
}

export default MobileDrawer;