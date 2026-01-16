"use client";
import { ButtonProps, Button, CircularProgress } from "@mui/material";
import { ReactNode } from "react";

// LoadingButton
interface LoadingButtonProps extends ButtonProps {
    loading?: boolean;
    children: ReactNode;
}

export function LoadingButton({ loading, children, disabled, ...props }: LoadingButtonProps) {
    return (
        <Button disabled={disabled || loading} {...props}>
            {loading ? <CircularProgress size={24} color="inherit" /> : children}
        </Button>
    );
}

export default LoadingButton;
