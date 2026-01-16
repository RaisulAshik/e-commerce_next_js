"use client"
import { Order } from "@/types";
import { Box, Card, Typography, Chip, Button } from "@mui/material";
import Link from "next/link";
import { formatOrderNumber, formatDate, formatPrice } from "@/lib/formatters";
import { ORDER_STATUS_COLORS } from "@/lib/constants";
// OrderCard
export function OrderCard({ order }: { order: Order }) {
    return (
        <Card sx={{ p: 3, mb: 2 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Box>
                    <Typography variant="subtitle1" fontWeight={600}>{formatOrderNumber(order.id)}</Typography>
                    <Typography variant="body2" color="text.secondary">{formatDate(order.createdAt)}</Typography>
                </Box>
                <Chip label={order.status} color={ORDER_STATUS_COLORS[order.status]} size="small" />
            </Box>
            <Typography variant="body2" color="text.secondary">{order.items.length} items</Typography>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 2 }}>
                <Typography variant="h6" fontWeight={600}>{formatPrice(order.total)}</Typography>
                <Button component={Link} href={`/account/orders/${order.id}`} size="small">View Details</Button>
            </Box>
        </Card>
    );
}
export default OrderCard;