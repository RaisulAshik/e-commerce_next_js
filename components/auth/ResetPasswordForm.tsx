"use client";

import { ResetPasswordInput, resetPasswordSchema } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { VisibilityOff, Visibility } from "@mui/icons-material";
import { Box, Typography, TextField, InputAdornment, IconButton, Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";


// ResetPasswordForm
export function ResetPasswordForm() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<ResetPasswordInput>({
        resolver: zodResolver(resetPasswordSchema),
    });

    const onSubmit = () => router.push("/login");

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: "100%" }}>
            <Typography variant="h4" fontWeight={700} gutterBottom>Reset Password</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
                Enter your new password below
            </Typography>
            <TextField
                fullWidth label="New Password" type={showPassword ? "text" : "password"} {...register("password")}
                error={!!errors.password} helperText={errors.password?.message}
                InputProps={{
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                        </InputAdornment>
                    ),
                }}
                sx={{ mb: 2 }}
            />
            <TextField
                fullWidth label="Confirm Password" type={showPassword ? "text" : "password"} {...register("confirmPassword")}
                error={!!errors.confirmPassword} helperText={errors.confirmPassword?.message} sx={{ mb: 3 }}
            />
            <Button type="submit" variant="contained" fullWidth size="large">Reset Password</Button>
        </Box>
    );
}
export default ResetPasswordForm;