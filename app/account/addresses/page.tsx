"use client";

import { useState } from "react";
import { Box, Typography, Button, Dialog, DialogTitle, DialogContent } from "@mui/material";
import { Add } from "@mui/icons-material";
import { AddressList, AddressForm } from "@/components/account";
import { Address } from "@/types";

const mockAddresses: Address[] = [
  { id: "1", userId: "u1", fullName: "John Doe", phone: "+1 234 567 8900", street: "123 Main Street", city: "New York", state: "NY", zipCode: "10001", country: "US", isDefault: true },
  { id: "2", userId: "u1", fullName: "John Doe", phone: "+1 234 567 8900", street: "456 Oak Avenue", city: "Los Angeles", state: "CA", zipCode: "90001", country: "US", isDefault: false },
];

export default function AddressesPage() {
  const [open, setOpen] = useState(false);

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>My Addresses</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => setOpen(true)}>Add Address</Button>
      </Box>

      <AddressList
        addresses={mockAddresses}
        onEdit={(id) => console.log("Edit", id)}
        onDelete={(id) => console.log("Delete", id)}
      />

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Address</DialogTitle>
        <DialogContent><AddressForm onSubmit={() => setOpen(false)} /></DialogContent>
      </Dialog>
    </Box>
  );
}