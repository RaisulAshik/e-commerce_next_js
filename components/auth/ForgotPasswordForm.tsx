"use client";

import { ForgotPasswordInput, forgotPasswordSchema } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Typography, Button, TextField } from "@mui/material";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";


// ForgotPasswordForm
export function ForgotPasswordForm() {
    const [submitted, setSubmitted] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<ForgotPasswordInput>({
        resolver: zodResolver(forgotPasswordSchema),
    });

    const onSubmit = () => setSubmitted(true);

    if (submitted) {
        return (
            <Box sx={{ textAlign: "center" }}>
                <Typography variant="h4" fontWeight={700} gutterBottom>Check Your Email</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
                    We&apos;ve sent a password reset link to your email address.
                </Typography>
                <Link href="/login"><Button variant="contained">Back to Login</Button></Link>
            </Box>
        );
    }

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: "100%" }}>
            <Typography variant="h4" fontWeight={700} gutterBottom>Forgot Password?</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
                Enter your email and we&apos;ll send you a reset link
            </Typography>
            <TextField fullWidth label="Email" type="email" {...register("email")} error={!!errors.email} helperText={errors.email?.message} sx={{ mb: 3 }} />
            <Button type="submit" variant="contained" fullWidth size="large" sx={{ mb: 2 }}>Send Reset Link</Button>
            <Link href="/login"><Typography variant="body2" color="primary" textAlign="center" sx={{ display: "block" }}>Back to Login</Typography></Link>
        </Box>
    );
}
export default ForgotPasswordForm;