"use client";

import { Box, Typography } from "@mui/material";
import { OrderList } from "@/components/account";
import { EmptyState } from "@/components/shared";
import { Order } from "@/types";

const mockOrders: Order[] = [
  {
    id: "ord123456",
    orderNumber: "ORD123456",
    userId: "u1",
    items: [{ id: "i1", productId: "p1", name: "Nike Air Max", image: "", price: 129.99, quantity: 1 }],
    status: "delivered",
    subtotal: 129.99,
    shipping: 0,
    tax: 10.40,
    discount: 0,
    total: 140.39,
    shippingAddress: { id: "a1", userId: "u1", fullName: "John Doe", phone: "123", street: "123 Main St", city: "NYC", state: "NY", zipCode: "10001", country: "US", isDefault: true },
    paymentMethod: "card",
    paymentStatus: "paid",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function OrdersPage() {
  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>My Orders</Typography>
      {mockOrders.length > 0 ? (
        <OrderList orders={mockOrders} />
      ) : (
        <EmptyState icon="📦" title="No orders yet" description="Start shopping to see your orders here" />
      )}
    </Box>
  );
}