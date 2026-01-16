"use client"
import { Address } from "@/types";
import { Grid } from "@mui/material";
import AddressCard from "./AccountNav";
// AddressList
export function AddressList({ addresses, onEdit, onDelete }: { addresses: Address[]; onEdit?: (id: string) => void; onDelete?: (id: string) => void }) {
  return (
    <Grid container spacing={2}>
      {addresses.map((address) => (
        <Grid size={{ xs: 12, sm: 6 }} key={address.id}>
          <AddressCard address={address} onEdit={onEdit} onDelete={onDelete} />
        </Grid>
      ))}
    </Grid>
  );
}
export default AddressList;