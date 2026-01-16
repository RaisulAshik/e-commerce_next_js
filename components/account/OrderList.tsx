
"use client"

import { Order } from "@/types";
import { Box } from "@mui/material";
import OrderCard from "./OrderCard";

// OrderList
export function OrderList({ orders }: { orders: Order[] }) {
  return (
    <Box>
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </Box>
  );
}

export default OrderList;