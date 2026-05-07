"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Navbar from "@/components/common/Navbar";
import {
  LayoutDashboard,
  Upload,
  FileText,
  CheckCircle,
  ChevronRight,
  Settings,
  User,
  LogOut,
  X,
} from "lucide-react";

const navItems = {
  teacher: [
    { label: "Dashboard", href: "/teacher/dashboard", icon: LayoutDashboard },
    { label: "Upload Content", href: "/teacher/upload", icon: Upload },
    { label: "My Content", href: "/teacher/my-content", icon: FileText },
  ],
  principal: [
    { label: "Dashboard", href: "/principal/dashboard", icon: LayoutDashboard },
    { label: "All Content", href: "/principal/all-content", icon: FileText },
    {
      label: "Pending Approval",
      href: "/principal/pending",
      icon: CheckCircle,
    },
  ],
};

// Extracted sidebar content so it renders in both desktop & mobile drawer
function SidebarContent({ role, pathname, router, onNavigate }) {
  const links = navItems[role] ?? navItems.teacher;

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,.8) 1px,transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      {/* Decorative circles */}
      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full border border-white/10 pointer-events-none" />
      <div className="absolute top-20 -right-8 w-24 h-24 rounded-full border border-white/10 pointer-events-none" />

      {/* Logo */}
      <div className="relative z-10 h-16 flex items-center px-6 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-[#9FE1CB] flex items-center justify-center shrink-0">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="#0A4A39">
              <polygon points="3,2 8,5 3,8" />
            </svg>
          </div>
          <span className="text-white font-semibold text-[14px] tracking-wide leading-tight">
            Content <br />
            <span className="text-[#9FE1CB] font-light">Broadcasting</span>
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        <p className="text-[10px] uppercase tracking-widest text-white/50 px-3 mb-3 mt-2">
          Navigation
        </p>
        {links.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg text-[15px] font-medium transition-all duration-150 ${
                active
                  ? "bg-[#9FE1CB]/20 text-[#9FE1CB]"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon
                size={16}
                className={
                  active
                    ? "text-[#9FE1CB]"
                    : "text-white/40 group-hover:text-white/70"
                }
              />
              <span className="flex-1">{label}</span>
              {active && (
                <ChevronRight size={13} className="text-[#9FE1CB]/60" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="relative z-10 mt-auto">
        <div className="mx-5">
          <div className="h-px bg-gradient-to-r from-transparent via-[#9FE1CB]/30 to-transparent" />
        </div>

        <div className="px-4 py-3 flex items-center gap-3">
          {/* <div className="h-8 w-8 rounded-lg bg-[#9FE1CB]/20 border border-[#9FE1CB]/20 flex items-center justify-center text-[#9FE1CB] text-xs font-bold shrink-0">
            U
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white truncate">Udayan</p>
            <p className="text-[10px] text-white/40 truncate capitalize">
              {role}
            </p>
          </div> */}
        </div>

        <div className="px-4 pb-5 flex items-center gap-2">
          <button
            onClick={() => {
              router.push("/profile");
              onNavigate?.();
            }}
            className="flex-1 flex items-center justify-center gap-2 h-9 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:text-white transition text-xs font-medium"
          >
            <User size={14} />
            <span>Profile</span>
          </button>
          <button
            onClick={() => {
              router.push("/settings");
              onNavigate?.();
            }}
            className="flex-1 flex items-center justify-center gap-2 h-9 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:text-white transition text-xs font-medium"
          >
            <Settings size={14} />
            <span>Settings</span>
          </button>
          <button
            onClick={handleLogout}
            className="h-9 w-9 rounded-lg bg-red-500/10 border border-red-400/10 flex items-center justify-center text-red-400 hover:bg-red-500/20 hover:text-red-300 transition shrink-0"
          >
            <LogOut size={14} />
          </button>
        </div>

        <p className="text-[10px] text-white/20 text-center tracking-wide pb-4">
          CBS © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children, role = "teacher" }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen flex bg-[#F4FAF8] font-sans">
      {/* ── DESKTOP SIDEBAR ── */}
      <aside className="w-72 h-screen sticky top-0 shrink-0 bg-[#0A4A39] relative overflow-hidden hidden md:flex flex-col">
        <SidebarContent role={role} pathname={pathname} router={router} />
      </aside>

      {/* ── MOBILE DRAWER BACKDROP ── */}
      <div
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* ── MOBILE DRAWER ── */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 z-50 bg-[#0A4A39] flex flex-col overflow-hidden md:hidden
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Close button */}
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 z-50 h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition"
        >
          <X size={16} />
        </button>

        <SidebarContent
          role={role}
          pathname={pathname}
          router={router}
          onNavigate={() => setMobileOpen(false)}
        />
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
