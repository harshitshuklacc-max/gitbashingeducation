"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();
  async function logout() {
    await fetch("/api/auth/login", { method: "DELETE" });
    router.push("/admin/login");
  }
  return <Button onClick={logout} variant="outline" className="w-full border-blue-400 text-white hover:bg-blue-600">Logout</Button>;
}
