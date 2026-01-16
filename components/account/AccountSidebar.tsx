"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Card, List, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
import { Dashboard, Favorite, LocationOn, Settings, ShoppingBag, } from "@mui/icons-material";
import { accountNavigation } from "@/config/navigation";
const icons: Record<string, React.ReactNode> = {
    Dashboard: <Dashboard />, ShoppingBag: <ShoppingBag />, LocationOn: <LocationOn />,
    Favorite: <Favorite />, Settings: <Settings />,
};

// AccountSidebar
export function AccountSidebar() {
    const pathname = usePathname();
    return (
        <Card sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2, px: 2 }}>My Account</Typography>
            <List>
                {accountNavigation.map((item) => (
                    <ListItemButton
                        key={item.href}
                        component={Link}
                        href={item.href}
                        selected={pathname === item.href}
                        sx={{ borderRadius: 1, mb: 0.5 }}
                    >
                        <ListItemIcon sx={{ minWidth: 40 }}>{icons[item.icon || "Dashboard"]}</ListItemIcon>
                        <ListItemText primary={item.label} />
                    </ListItemButton>
                ))}
            </List>
        </Card>
    );
}

export default AccountSidebar;