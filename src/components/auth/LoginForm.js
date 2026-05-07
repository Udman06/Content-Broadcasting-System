"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        toast.error(json.error || "Login failed");
        return;
      }

      localStorage.setItem("role", json.role);
      localStorage.setItem("token", json.token);

      toast.success(`Logged in as ${json.name}`);

      router.push(
        json.role === "teacher" ? "/teacher/dashboard" : "/principal/dashboard",
      );
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Email */}
      <div>
        <label className="text-sm font-medium text-white md:text-gray-700">
          Email
        </label>
        <Input
          placeholder="Enter your email"
          className="mt-1 h-11 rounded-lg border-gray-300 focus:ring-2 focus:ring-green-500"
          {...register("email")}
        />
        {errors.email && (
          <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Password */}
      <div>
        <label className="text-sm font-medium text-white md:text-gray-700">
          Password
        </label>

        <div className="relative mt-1">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="h-11 rounded-lg border-gray-300 pr-10 focus:ring-2 focus:ring-green-500"
            {...register("password")}
          />

          {/* Eye Icon */}
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {errors.password && (
          <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
        )}
      </div>

      {/* Remember Me + Forgot */}
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-white md:text-gray-600">
          <input type="checkbox" className="accent-green-600" />
          Remember me
        </label>

        <button
          type="button"
          className="text-white md:text-gray-600 hover:underline"
        >
          Forgot password?
        </button>
      </div>

      {/* Button */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-11 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium"
      >
        {isSubmitting ? "Logging in..." : "Sign In"}
      </Button>
      {isSubmitting && (
        <div className="fixed inset-0 z-50 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
          {/* Spinner */}
          <div className="relative h-14 w-14">
            <div className="absolute inset-0 rounded-full border-4 border-[#E1F5EE]" />
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#0F6E56] animate-spin" />
            {/* Logo dot in center */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-5 h-5 rounded-full bg-[#0F6E56] flex items-center justify-center">
                <svg width="8" height="8" viewBox="0 0 10 10" fill="white">
                  <polygon points="3,2 8,5 3,8" />
                </svg>
              </div>
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-gray-800">
              Signing you in...
            </p>
            <p className="text-xs text-gray-400 mt-1">Please wait a moment</p>
          </div>
        </div>
      )}
    </form>
  );
}
