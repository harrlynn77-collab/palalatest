"use client"

import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
    Users,
    HardHat,
    Settings,
    Wallet,
    LayoutDashboard,
    LogOut,
    Menu,
    X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { user, loading, logout, userProfile } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (!user || !userProfile) return null;

    const routes = [
        {
            label: "Dashboard",
            icon: LayoutDashboard,
            href: "/dashboard",
            color: "text-sky-500",
            role: ["admin", "hr", "production", "accounts"]
        },
        {
            label: "HR",
            icon: Users,
            href: "/dashboard/hr",
            color: "text-violet-500",
            role: ["admin", "hr"]
        },
        {
            label: "Production",
            icon: HardHat,
            href: "/dashboard/production",
            color: "text-amber-500",
            role: ["admin", "production"]
        },
        {
            label: "Accounts",
            icon: Wallet,
            href: "/dashboard/accounts",
            color: "text-emerald-500",
            role: ["admin", "accounts"]
        },
        {
            label: "Admin",
            icon: Settings,
            href: "/dashboard/admin",
            color: "text-pink-700",
            role: ["admin"]
        },
    ];

    const SidebarContent = () => (
        <div className="space-y-4 py-4 flex flex-col h-full bg-slate-900 text-white">
            <div className="px-3 py-2 flex-1">
                <Link href="/dashboard" className="flex items-center pl-3 mb-14">
                    <Image
                        src="/images/logo.jpg"
                        alt="PALA Industries Logo"
                        width={32}
                        height={32}
                        className="mr-4 object-cover"
                    />
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-200 to-amber-500 bg-clip-text text-transparent">
                        PALA ERP
                    </h1>
                </Link>
                <div className="space-y-1">
                    {routes
                        .filter(route => route.role.includes(userProfile.role))
                        .map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                onClick={() => setOpen(false)}
                                className={`text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-white hover:bg-white/10 rounded-lg transition ${pathname === route.href ? "text-white bg-white/10" : "text-zinc-400"
                                    }`}
                            >
                                <div className="flex items-center flex-1">
                                    <route.icon className={`h-5 w-5 mr-3 ${route.color}`} />
                                    {route.label}
                                </div>
                            </Link>
                        ))}
                </div>
            </div>
            <div className="px-3 py-2">
                <Button
                    variant="ghost"
                    onClick={() => logout()}
                    className="w-full justify-start text-zinc-400 hover:text-white hover:bg-white/10"
                >
                    <LogOut className="h-5 w-5 mr-3 text-red-500" />
                    Logout
                </Button>
            </div>
        </div>
    );

    return (
        <div className="h-full relative">
            <div className="hidden h-full md:flex md:w-72 md:flex-col md:fixed md:inset-y-0 z-80 bg-slate-900">
                <SidebarContent />
            </div>

            <main className="md:pl-72 pb-10">
                <div className="md:hidden flex items-center p-4 border-b bg-white shadow-sm sticky top-0 z-50">
                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu className="h-6 w-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="p-0 bg-slate-900 border-r-slate-800 w-72 text-white">
                            <SidebarContent />
                        </SheetContent>
                    </Sheet>
                    <div className="ml-4 flex items-center">
                        <Image
                            src="/images/logo.jpg"
                            alt="PALA Industries Logo"
                            width={24}
                            height={24}
                            className="mr-2 object-cover"
                        />
                        <span className="font-bold text-lg">PALA Industries</span>
                    </div>
                </div>
                {children}
            </main>
        </div>
    );
}
