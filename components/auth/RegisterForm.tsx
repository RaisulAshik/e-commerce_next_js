"use client";

import { useRegister } from "@/hooks";
import { RegisterInput, registerSchema } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { VisibilityOff, Visibility } from "@mui/icons-material";
import { Box, Typography, TextField, InputAdornment, IconButton } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { SocialLogin } from "./SocialLogin";
import { LoadingButton } from "../ui";

// RegisterForm
export function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const { mutate: registerUser, isPending } = useRegister();

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: RegisterInput) => {
    registerUser(data, { onSuccess: () => router.push("/account") });
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: "100%" }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>Create Account</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Sign up to start shopping with us
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <TextField fullWidth label="First Name" {...register("firstName")} error={!!errors.firstName} helperText={errors.firstName?.message} />
        <TextField fullWidth label="Last Name" {...register("lastName")} error={!!errors.lastName} helperText={errors.lastName?.message} />
      </Box>
      <TextField fullWidth label="Email" type="email" {...register("email")} error={!!errors.email} helperText={errors.email?.message} sx={{ mb: 2 }} />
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
        sx={{ mb: 2 }}
      />
      <TextField
        fullWidth label="Confirm Password" type={showPassword ? "text" : "password"} {...register("confirmPassword")}
        error={!!errors.confirmPassword} helperText={errors.confirmPassword?.message} sx={{ mb: 3 }}
      />

      <LoadingButton type="submit" variant="contained" fullWidth size="large" loading={isPending} sx={{ mb: 3 }}>
        Create Account
      </LoadingButton>

      <SocialLogin />

      <Typography variant="body2" textAlign="center" sx={{ mt: 3 }}>
        Already have an account?{" "}
        <Link href="/login"><Typography component="span" color="primary" fontWeight={600}>Sign In</Typography></Link>
      </Typography>
    </Box>
  );
}

export default RegisterForm;