"use client"
import { Address } from "@/types";
import { Card, Box, Typography, Chip, Button } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
// AddressCard
export function AddressCard({ address, onEdit, onDelete }: { address: Address; onEdit?: (id: string) => void; onDelete?: (id: string) => void }) {
  return (
    <Card sx={{ p: 2, height: "100%" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
        <Typography variant="subtitle1" fontWeight={600}>{address.fullName}</Typography>
        {address.isDefault && <Chip label="Default" size="small" color="primary" />}
      </Box>
      <Typography variant="body2" color="text.secondary">{address.street}</Typography>
      <Typography variant="body2" color="text.secondary">{address.city}, {address.state} {address.zipCode}</Typography>
      <Typography variant="body2" color="text.secondary">{address.phone}</Typography>
      <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
        {onEdit && <Button size="small" startIcon={<Edit />} onClick={() => onEdit(address.id)}>Edit</Button>}
        {onDelete && <Button size="small" color="error" startIcon={<Delete />} onClick={() => onDelete(address.id)}>Delete</Button>}
      </Box>
    </Card>
  );
}
export default AddressCard;