"use client";

import { useLogin } from "@/hooks";
import { LoginInput, loginSchema } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { VisibilityOff, Visibility } from "@mui/icons-material";
import { Box, Typography, TextField, InputAdornment, IconButton } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { LoadingButton } from "../ui";
import SocialLogin from "./SocialLogin";


// LoginForm
export function LoginForm() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const { mutate: login, isPending } = useLogin();

    const { register, handleSubmit, formState: { errors } } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = (data: LoginInput) => {
        login(data, { onSuccess: () => router.push("/account") });
    };

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: "100%" }}>
            <Typography variant="h4" fontWeight={700} gutterBottom>Welcome Back</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
                Enter your credentials to access your account
            </Typography>

            <TextField
                fullWidth label="Email" type="email" {...register("email")}
                error={!!errors.email} helperText={errors.email?.message} sx={{ mb: 2 }}
            />
            <TextField
                fullWidth label="Password" type={showPassword ? "text" : "password"} {...register("password")}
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
                sx={{ mb: 1 }}
            />

            <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
                <Link href="/forgot-password">
                    <Typography variant="body2" color="primary">Forgot password?</Typography>
                </Link>
            </Box>

            <LoadingButton type="submit" variant="contained" fullWidth size="large" loading={isPending} sx={{ mb: 3 }}>
                Sign In
            </LoadingButton>

            <SocialLogin />

            <Typography variant="body2" textAlign="center" sx={{ mt: 3 }}>
                Don&apos;t have an account?{" "}
                <Link href="/register"><Typography component="span" color="primary" fontWeight={600}>Sign Up</Typography></Link>
            </Typography>
        </Box>
    );
}

export default LoginForm;