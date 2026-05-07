"use client";

import { useState } from "react";
import {
  Bell,
  X,
  CheckCheck,
  FileText,
  CheckCircle,
  XCircle,
} from "lucide-react";

const notifications = [
  {
    id: 1,
    type: "approved",
    title: "Content Approved",
    message: "Your 'Math Diagram Ch.1' was approved by the principal.",
    time: "2 min ago",
    read: false,
    icon: CheckCircle,
    iconColor: "text-green-500",
    iconBg: "bg-green-50",
  },
  {
    id: 2,
    type: "rejected",
    title: "Content Rejected",
    message: "Your 'History Infographic' was rejected. Please revise.",
    time: "1 hour ago",
    read: false,
    icon: XCircle,
    iconColor: "text-red-500",
    iconBg: "bg-red-50",
  },
  {
    id: 3,
    type: "pending",
    title: "New Submission",
    message: "Udayan submitted 'Science Chart' for your review.",
    time: "3 hours ago",
    read: false,
    icon: FileText,
    iconColor: "text-yellow-500",
    iconBg: "bg-yellow-50",
  },
  {
    id: 4,
    type: "approved",
    title: "Content Approved",
    message: "Your 'Geography Map' was approved by the principal.",
    time: "Yesterday",
    read: true,
    icon: CheckCircle,
    iconColor: "text-green-500",
    iconBg: "bg-green-50",
  },
  {
    id: 5,
    type: "pending",
    title: "New Submission",
    message: "Rahul submitted 'Biology Cell Diagram' for your review.",
    time: "2 days ago",
    read: true,
    icon: FileText,
    iconColor: "text-yellow-500",
    iconBg: "bg-yellow-50",
  },
];

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(notifications);

  const unreadCount = items.filter((n) => !n.read).length;

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id) => {
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  return (
    <div className="relative">
      {/* Bell Button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative h-10 w-10 rounded-lg bg-[#F4FAF8] border border-[#E1F5EE] flex items-center justify-center text-[#0F6E56] hover:bg-[#E1F5EE] transition"
      >
        <Bell size={16} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[16px] h-4 rounded-full bg-red-500 border-2 border-white flex items-center justify-center text-white text-[9px] font-bold px-0.5">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Backdrop */}
      {open && (
        <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
      )}

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-[calc(100%+8px)] w-80 bg-white rounded-xl border border-black/15 overflow-hidden z-50">
          {/* Header */}
          <div className="px-4 py-3 bg-[#F4FAF8] border-b border-[#E1F5EE] flex items-center justify-between">
            <div>
              <p className="text-[14px] font-semibold text-gray-800">
                Notifications
              </p>
              <p className="text-[10px] text-gray-400 mt-0.5">
                {unreadCount > 0 ? `${unreadCount} unread` : "All caught up"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  className="flex items-center gap-1 text-[12px] text-[#0F6E56] hover:underline font-medium"
                >
                  <CheckCheck size={11} />
                  Mark all read
                </button>
              )}
              <button
                onClick={() => setOpen(false)}
                className="h-6 w-6 rounded-md bg-white border border-[#E1F5EE] flex items-center justify-center text-gray-400 hover:text-gray-600 transition"
              >
                <X size={12} />
              </button>
            </div>
          </div>

          {/* List */}
          <div className="max-h-[340px] overflow-y-auto divide-y divide-[#F4FAF8]">
            {items.map(
              ({
                id,
                title,
                message,
                time,
                read,
                icon: Icon,
                iconColor,
                iconBg,
              }) => (
                <div
                  key={id}
                  onClick={() => markRead(id)}
                  className={`flex gap-3 px-4 py-3 cursor-pointer transition hover:bg-[#F4FAF8] ${
                    !read ? "bg-[#F4FAF8]/60" : "bg-white"
                  }`}
                >
                  {/* Icon */}
                  <div
                    className={`h-8 w-8 rounded-lg ${iconBg} flex items-center justify-center shrink-0 mt-0.5`}
                  >
                    <Icon size={15} className={iconColor} />
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={`text-xs font-semibold truncate ${!read ? "text-gray-900" : "text-gray-600"}`}
                      >
                        {title}
                      </p>
                      <span className="text-[10px] text-gray-400 shrink-0">
                        {time}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500 mt-0.5 leading-relaxed line-clamp-2">
                      {message}
                    </p>
                  </div>

                  {/* Unread dot */}
                  {!read && (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0F6E56] shrink-0 mt-2" />
                  )}
                </div>
              ),
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-2.5 border-t border-[#E1F5EE] bg-[#F4FAF8]">
            <button className="w-full text-center text-[12px] text-[#0F6E56] font-medium hover:underline">
              View all notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
