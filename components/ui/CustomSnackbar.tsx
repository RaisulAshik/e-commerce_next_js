import { Snackbar, Alert } from "@mui/material";

// CustomSnackbar
interface CustomSnackbarProps {
    open: boolean;
    message: string;
    severity?: "success" | "error" | "warning" | "info";
    onClose: () => void;
    autoHideDuration?: number;
}

export function CustomSnackbar({
    open, message, severity = "info", onClose, autoHideDuration = 3000,
}: CustomSnackbarProps) {
    return (
        <Snackbar
            open={open}
            autoHideDuration={autoHideDuration}
            onClose={onClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
            <Alert onClose={onClose} severity={severity} variant="filled" sx={{ width: "100%" }}>
                {message}
            </Alert>
        </Snackbar>
    );
}

export default CustomSnackbar;