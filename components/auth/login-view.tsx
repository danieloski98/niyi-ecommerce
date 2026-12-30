"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { useStore } from "@/lib/store/use-store";
import { SafeImage } from "@/components/ui/safe-image";

export function LoginView() {
  const router = useRouter();
  const signIn = useStore((state) => state.signIn);
  const defaultEmail = useStore((state) => state.userProfile.email);

  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState("••••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    signIn(email);
    router.push("/profile");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 bg-white border border-[#E5E2DC] rounded-[3px] overflow-hidden">
        <div className="hidden md:block relative bg-[#EFECE6]">
          <SafeImage
            src="https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=80"
            alt="Atelier Noir Editorial"
            priority
            sizes="(max-width: 768px) 0vw, 50vw"
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent flex flex-col justify-end p-8 text-white">
            <p className="font-serif text-3xl leading-tight">
              Timeless tailoring, delivered effortlessly.
            </p>
            <p className="text-xs text-white/80 mt-2 tracking-wide">
              Manage your orders, saved addresses, and private wardrobe details.
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-12 flex flex-col justify-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B665E]">
            Client Access
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#111111] mt-1">Sign In</h1>
          <p className="text-sm text-[#6B665E] mt-2">
            Enter your email and password to access your account.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="login-email"
                className="block text-[11px] uppercase tracking-wider text-[#6B665E] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="login-password"
                  className="block text-[11px] uppercase tracking-wider text-[#6B665E]"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() =>
                    useStore
                      .getState()
                      .showToast("Password reset link sent to your email")
                  }
                  className="text-[11px] text-[#6B665E] hover:text-[#111111] underline underline-offset-2 cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-3.5 pr-10 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B665E] hover:text-[#111111] cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 accent-[#111111]"
              />
              <span className="text-xs text-[#6B665E]">Remember me on this device</span>
            </label>

            <button
              type="submit"
              className="w-full py-3 bg-[#111111] text-white text-xs uppercase tracking-[0.16em] rounded-[2px] hover:bg-[#2A2A2A] transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#E5E2DC] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6B665E]">
            <span>
              New to Atelier Noir?{" "}
              <Link
                href="/"
                className="text-[#111111] underline underline-offset-2"
              >
                Create account
              </Link>
            </span>
            <Link
              href="/"
              className="text-[#111111] hover:underline underline-offset-2"
            >
              Continue as guest →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
