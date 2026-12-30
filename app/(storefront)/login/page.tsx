import type { Metadata } from "next";
import { LoginView } from "@/components/auth/login-view";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Access your Atelier Noir client account, orders, and saved addresses.",
};

export default function LoginPage() {
  return <LoginView />;
}
