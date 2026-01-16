import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from "@mui/material";
import LoadingButton from "./LoadingButton";

// ConfirmDialog
interface ConfirmDialogProps {
    open: boolean;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
    onCancel: () => void;
    loading?: boolean;
}

export function ConfirmDialog({
    open, title, message, confirmText = "Confirm", cancelText = "Cancel",
    onConfirm, onCancel, loading,
}: ConfirmDialogProps) {
    return (
        <Dialog open={open} onClose={onCancel} maxWidth="xs" fullWidth>
            <DialogTitle>{title}</DialogTitle>
            <DialogContent><DialogContentText>{message}</DialogContentText></DialogContent>
            <DialogActions>
                <Button onClick={onCancel} disabled={loading}>{cancelText}</Button>
                <LoadingButton onClick={onConfirm} loading={loading} variant="contained" color="error">
                    {confirmText}
                </LoadingButton>
            </DialogActions>
        </Dialog>
    );
}
export default ConfirmDialog;