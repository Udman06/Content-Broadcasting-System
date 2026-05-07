"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, Filter, Upload, Eye, Trash2, AlertCircle } from "lucide-react";
import Link from "next/link";

const statusConfig = {
  approved: {
    label: "Approved",
    classes: "bg-green-50 text-green-600 border border-green-100",
  },
  pending: {
    label: "Pending",
    classes: "bg-yellow-50 text-yellow-600 border border-yellow-100",
  },
  rejected: {
    label: "Rejected",
    classes: "bg-red-50 text-red-500 border border-red-100",
  },
};

const filters = ["All", "Approved", "Pending", "Rejected"];

export default function MyContentClient({ data }) {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [preview, setPreview] = useState(null);

  const filtered = data.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.subject.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      activeFilter === "All" || item.status === activeFilter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const counts = {
    All: data.length,
    Approved: data.filter((d) => d.status === "approved").length,
    Pending: data.filter((d) => d.status === "pending").length,
    Rejected: data.filter((d) => d.status === "rejected").length,
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">
            My Content
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {data.length} total uploads
          </p>
        </div>
        <Link
          href="/teacher/upload"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F6E56] text-white text-sm font-medium hover:bg-[#0A5A45] transition"
        >
          <Upload size={15} />
          <span className="hidden sm:inline">Upload New</span>
        </Link>
      </div>

      {/* Filter + Search bar */}
      <div className="bg-white rounded-xl border border-gray-100 p-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        {/* Filter tabs */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                activeFilter === f
                  ? "bg-[#0F6E56] text-white"
                  : "bg-[#F4FAF8] text-gray-500 hover:bg-[#E1F5EE] hover:text-[#0F6E56]"
              }`}
            >
              {f}
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                  activeFilter === f
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {counts[f]}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-56">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search content..."
            className="w-full h-9 pl-8 pr-3 rounded-lg border border-gray-100 bg-[#F4FAF8] text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-[#0F6E56]/30 focus:ring-2 focus:ring-[#0F6E56]/10 transition"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <Filter size={32} className="mb-3 opacity-30" />
            <p className="text-sm font-medium">No content found</p>
            <p className="text-xs mt-1">Try adjusting your search or filter</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F4FAF8] border-b border-gray-100">
                  <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-5 py-3">
                    Content
                  </th>
                  <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-5 py-3 hidden sm:table-cell">
                    Subject
                  </th>
                  <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-5 py-3 hidden md:table-cell">
                    Uploaded
                  </th>
                  <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-5 py-3">
                    Status
                  </th>
                  <th className="text-right text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-5 py-3">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((item) => {
                  const { label, classes } = statusConfig[item.status];
                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-[#F4FAF8]/50 transition group"
                    >
                      {/* Content */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0 border border-gray-100">
                            <Image
                              src={item.preview}
                              alt={item.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-gray-800 truncate">
                              {item.title}
                            </p>
                            <span className="text-[10px] uppercase font-semibold text-gray-400">
                              {item.type}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Subject */}
                      <td className="px-5 py-3.5 hidden sm:table-cell">
                        <span className="text-xs text-gray-500 bg-gray-50 border border-gray-100 px-2 py-1 rounded-md">
                          {item.subject}
                        </span>
                      </td>

                      {/* Uploaded */}
                      <td className="px-5 py-3.5 hidden md:table-cell">
                        <span className="text-xs text-gray-400">
                          {item.uploadedAt}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-5 py-3.5">
                        <div className="flex flex-col gap-1">
                          <span
                            className={`inline-flex text-[10px] font-semibold px-2 py-0.5 rounded-full w-fit ${classes}`}
                          >
                            {label}
                          </span>
                          {item.status === "rejected" && item.reason && (
                            <div className="flex items-center gap-1 text-[10px] text-red-400">
                              <AlertCircle size={10} />
                              <span className="truncate max-w-[120px]">
                                {item.reason}
                              </span>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setPreview(item)}
                            className="h-8 w-8 rounded-lg bg-[#F4FAF8] border border-[#E1F5EE] flex items-center justify-center text-[#0F6E56] hover:bg-[#E1F5EE] transition"
                          >
                            <Eye size={14} />
                          </button>
                          <button className="h-8 w-8 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center text-red-400 hover:bg-red-100 transition">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {preview && (
        <>
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={() => setPreview(null)}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden pointer-events-auto">
              {/* Modal image */}
              <div className="relative aspect-video bg-gray-100">
                <Image
                  src={preview.preview}
                  alt={preview.title}
                  fill
                  className="object-cover"
                />
                <button
                  onClick={() => setPreview(null)}
                  className="absolute top-3 right-3 h-8 w-8 rounded-lg bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition"
                >
                  ✕
                </button>
              </div>
              {/* Modal info */}
              <div className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-gray-800">
                      {preview.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {preview.subject} · {preview.uploadedAt}
                    </p>
                  </div>
                  <span
                    className={`text-[10px] font-semibold px-2 py-1 rounded-full shrink-0 ${statusConfig[preview.status].classes}`}
                  >
                    {statusConfig[preview.status].label}
                  </span>
                </div>
                {preview.status === "rejected" && preview.reason && (
                  <div className="flex items-start gap-2 bg-red-50 border border-red-100 rounded-lg px-3 py-2.5">
                    <AlertCircle
                      size={14}
                      className="text-red-400 shrink-0 mt-0.5"
                    />
                    <div>
                      <p className="text-xs font-semibold text-red-500">
                        Rejection Reason
                      </p>
                      <p className="text-xs text-red-400 mt-0.5">
                        {preview.reason}
                      </p>
                    </div>
                  </div>
                )}
                <button
                  onClick={() => setPreview(null)}
                  className="w-full h-10 rounded-lg bg-[#0F6E56] text-white text-sm font-medium hover:bg-[#0A5A45] transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
