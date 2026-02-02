"use client"

import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Building2 } from "lucide-react";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        router.push("/dashboard");
      } else {
        router.push("/login");
      }
    }
  }, [user, loading, router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-900 text-white">
      <div className="animate-pulse flex flex-col items-center">
        <Building2 className="h-16 w-16 mb-6 text-amber-500" />
        <h1 className="text-4xl font-bold mb-2">PALA Industries</h1>
        <p className="text-slate-400">Loading System...</p>
      </div>
    </div>
  );
}
