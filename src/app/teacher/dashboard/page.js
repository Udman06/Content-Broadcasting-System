// src/app/teacher/dashboard/page.js
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatCard from "@/components/dashboard/StatCard";
import ContentGrid from "@/components/dashboard/ContentGrid";
import { Upload } from "lucide-react";
import Link from "next/link";

const stats = {
  total: 24,
  pending: 5,
  approved: 15,
  rejected: 4,
};

// Mock uploads — replace with API later
const recentContent = [
  {
    id: 1,
    title: "Math Diagram Ch.1",
    type: "png",
    status: "approved",
    date: "2 hours ago",
    url: "https://picsum.photos/seed/a/400/300",
  },
  {
    id: 2,
    title: "Science Chart",
    type: "jpg",
    status: "pending",
    date: "Yesterday",
    url: "https://picsum.photos/seed/b/400/300",
  },
  {
    id: 3,
    title: "History Infographic",
    type: "gif",
    status: "rejected",
    date: "2 days ago",
    url: "https://picsum.photos/seed/c/400/300",
  },
  {
    id: 4,
    title: "English Worksheet",
    type: "png",
    status: "approved",
    date: "3 days ago",
    url: "https://picsum.photos/seed/d/400/300",
  },
  {
    id: 5,
    title: "Geography Map",
    type: "jpg",
    status: "pending",
    date: "4 days ago",
    url: "https://picsum.photos/seed/e/400/300",
  },
  {
    id: 6,
    title: "Biology Cell Diagram",
    type: "png",
    status: "approved",
    date: "5 days ago",
    url: "https://picsum.photos/seed/f/400/300",
  },
];

export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">
            Teacher Dashboard
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">Welcome back, Udayan</p>
        </div>
        <Link
          href="/teacher/upload"
          className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F6E56] text-white text-sm font-medium hover:bg-[#0A5A45] transition"
        >
          <Upload size={15} />
          <span className="hidden sm:inline">Upload Content</span>
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        <StatCard
          title="Total Content"
          value={stats.total}
          color="text-gray-900"
        />
        <StatCard
          title="Pending"
          value={stats.pending}
          color="text-yellow-600"
        />
        <StatCard
          title="Approved"
          value={stats.approved}
          color="text-green-600"
        />
        <StatCard
          title="Rejected"
          value={stats.rejected}
          color="text-red-600"
        />
      </div>

      {/* Recent Uploads */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-700">
            Recent Uploads
          </h2>
          <Link
            href="/teacher/my-content"
            className="text-xs text-[#0F6E56] hover:underline"
          >
            View all →
          </Link>
        </div>
        <ContentGrid items={recentContent} />
      </div>
    </div>
  );
}
