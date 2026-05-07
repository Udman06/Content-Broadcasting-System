// src/app/principal/dashboard/page.js
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatCard from "@/components/dashboard/StatCard";
import ContentGrid from "@/components/dashboard/ContentGrid";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

const stats = {
  total: 50,
  pending: 12,
  approved: 30,
  rejected: 8,
};

const recentContent = [
  {
    id: 1,
    title: "Math Diagram Ch.1",
    type: "png",
    status: "pending",
    date: "2 hours ago",
    url: "https://picsum.photos/seed/a/400/300",
    teacher: "Udayan",
  },
  {
    id: 2,
    title: "Science Chart",
    type: "jpg",
    status: "pending",
    date: "Yesterday",
    url: "https://picsum.photos/seed/b/400/300",
    teacher: "Rahul",
  },
  {
    id: 3,
    title: "History Infographic",
    type: "gif",
    status: "approved",
    date: "2 days ago",
    url: "https://picsum.photos/seed/c/400/300",
    teacher: "Priya",
  },
  {
    id: 4,
    title: "English Worksheet",
    type: "png",
    status: "rejected",
    date: "3 days ago",
    url: "https://picsum.photos/seed/d/400/300",
    teacher: "Udayan",
  },
  {
    id: 5,
    title: "Geography Map",
    type: "jpg",
    status: "pending",
    date: "4 days ago",
    url: "https://picsum.photos/seed/e/400/300",
    teacher: "Sneha",
  },
  {
    id: 6,
    title: "Biology Diagram",
    type: "png",
    status: "approved",
    date: "5 days ago",
    url: "https://picsum.photos/seed/f/400/300",
    teacher: "Rahul",
  },
];

export default function PrincipalDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">
            Principal Dashboard
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Content awaiting your review
          </p>
        </div>
        <Link
          href="/principal/pending"
          className="md:flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F6E56] text-white text-sm font-medium hover:bg-[#0A5A45] transition  hidden"
        >
          <CheckCircle size={15} />
          <span className="hidden sm:inline">Review Pending</span>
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

      {/* Recent Content */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-700">
            Recent Submissions
          </h2>
          <Link
            href="/principal/all-content"
            className="text-xs text-[#0F6E56] hover:underline"
          >
            View all →
          </Link>
        </div>
        <ContentGrid items={recentContent} showTeacher />
      </div>
    </div>
  );
}
