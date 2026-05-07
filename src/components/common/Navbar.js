"use client";

import { useState, useRef, useEffect } from "react";
import {
  Search,
  Bell,
  X,
  Settings,
  User,
  LogOut,
  ChevronDown,
  Menu,
} from "lucide-react";
import { useRouter } from "next/navigation";
import NotificationBell from "./NotificationBell";

export default function Navbar({ onMenuClick }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [role, setRole] = useState("");
  const profileRef = useRef(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const storedRole = localStorage.getItem("role");

    if (storedRole) {
      setRole(storedRole);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/login");
  };

  const menuItems = [
    {
      label: "Profile",
      icon: User,
      onClick: () => router.push("/profile"),
      description: "View your profile",
    },
    {
      label: "Settings",
      icon: Settings,
      onClick: () => router.push("/settings"),
      description: "App preferences",
    },
  ];

  return (
    <header className="w-full h-16 bg-white border-b border-black/10 px-4 sm:px-6 flex items-center justify-between gap-4 relative z-20">
      {/* LEFT — search */}
      <div className="flex items-center gap-3 flex-1">
        {/* Hamburger — mobile only */}
        <button
          onClick={onMenuClick}
          className="md:hidden h-9 w-9 rounded-lg bg-[#F4FAF8] border border-[#E1F5EE] flex items-center justify-center text-[#0F6E56] hover:bg-[#E1F5EE] transition shrink-0"
        >
          <Menu size={18} />
        </button>

        <div className="relative hidden sm:block w-full max-w-xs">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#0F6E56]/50"
          />
          <input
            type="text"
            placeholder="Search..."
            className="w-full h-9 pl-9 pr-4 rounded-lg border border-black/10 bg-[#F4FAF8] text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-[#0F6E56]/40 focus:ring-2 focus:ring-[#0F6E56]/10 transition"
          />
        </div>
        <button
          onClick={() => setSearchOpen(true)}
          className="sm:hidden h-9 w-9 rounded-lg bg-[#F4FAF8] border border-black/10 flex items-center justify-center text-[#0F6E56] hover:bg-[#E1F5EE] transition"
        >
          <Search size={16} />
        </button>
      </div>

      {/* Mobile search overlay */}
      {searchOpen && (
        <div className="sm:hidden absolute inset-0 bg-white z-30 flex items-center px-4 gap-3 border-b border-[#E1F5EE]">
          <Search size={15} className="text-[#0F6E56]/50 shrink-0" />
          <input
            autoFocus
            type="text"
            placeholder="Search..."
            className="flex-1 h-full text-sm text-gray-700 placeholder:text-gray-400 outline-none bg-transparent"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="h-8 w-8 rounded-lg bg-[#F4FAF8] border border-[#E1F5EE] flex items-center justify-center text-gray-500 hover:bg-[#E1F5EE] transition shrink-0"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* RIGHT */}
      <div className="flex items-center gap-2 shrink-0">
        <NotificationBell />
        <div className="hidden sm:block w-px h-6 bg-[#E1F5EE] mx-1" />

        {/* Profile — with dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen((p) => !p)}
            className="flex items-center gap-2.5 h-9 pl-1 pr-2.5 rounded-lg border border-[#E1F5EE] bg-[#F4FAF8] hover:bg-[#E1F5EE] transition"
          >
            <div className="h-7 w-7 rounded-md bg-[#0F6E56] text-white flex items-center justify-center text-xs font-bold shrink-0">
              U
            </div>
            <div className="hidden sm:flex flex-col items-start leading-tight">
              <span className="text-xs font-semibold text-gray-800">
                Udayan
              </span>
              <span className="text-[10px] text-[#0F6E56]/70 font-medium capitalize">
                {role}
              </span>
            </div>
            <ChevronDown
              size={13}
              className={`hidden sm:block text-gray-400 transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`}
            />
          </button>

          {/* Dropdown */}
          {profileOpen && (
            <div className="absolute right-0 top-[calc(100%+8px)] w-56 bg-white rounded-xl border border-black/15 overflow-hidden z-50">
              {/* User info header */}
              <div className="px-4 py-3 bg-[#F4FAF8] border-b border-[#E1F5EE]">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-[#0F6E56] text-white flex items-center justify-center text-sm font-bold shrink-0">
                    U
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      Udayan
                    </p>
                    <p className="text-[11px] text-[#0F6E56]/70">
                      udayan@example.com
                    </p>
                  </div>
                </div>
              </div>

              {/* Menu items */}
              <div className="p-1.5">
                {menuItems.map(
                  ({ label, icon: Icon, onClick, description }) => (
                    <button
                      key={label}
                      onClick={() => {
                        onClick();
                        setProfileOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#F4FAF8] transition group text-left"
                    >
                      <div className="h-7 w-7 rounded-md bg-[#E1F5EE] flex items-center justify-center shrink-0 group-hover:bg-[#0F6E56] transition">
                        <Icon
                          size={14}
                          className="text-[#0F6E56] group-hover:text-white transition"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {label}
                        </p>
                        <p className="text-[10px] text-gray-400">
                          {description}
                        </p>
                      </div>
                    </button>
                  ),
                )}
              </div>

              {/* Logout — separated */}
              <div className="p-1.5 border-t border-[#E1F5EE]">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-red-50 transition group text-left"
                >
                  <div className="h-7 w-7 rounded-md bg-red-50 flex items-center justify-center shrink-0 group-hover:bg-red-100 transition">
                    <LogOut size={14} className="text-red-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-red-500">Logout</p>
                    <p className="text-[10px] text-gray-400">
                      Sign out of your account
                    </p>
                  </div>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
