"use client";

import Image from "next/image";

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

export default function ContentGrid({ items, showTeacher = false }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
      {items.map((item) => {
        const { label, classes } = statusConfig[item.status];
        return (
          <div
            key={item.id}
            className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md hover:border-[#E1F5EE] transition-all duration-200 cursor-pointer"
          >
            {/* Thumbnail */}
            <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
              <Image
                src={item.url}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {/* Type badge */}
              <span className="absolute top-2 left-2 text-[10px] font-semibold uppercase bg-black/40 text-white px-1.5 py-0.5 rounded backdrop-blur-sm">
                {item.type}
              </span>
            </div>

            {/* Info */}
            <div className="p-2.5 space-y-1.5">
              <p className="text-xs font-medium text-gray-800 truncate">
                {item.title}
              </p>

              {showTeacher && (
                <p className="text-[10px] text-gray-400 truncate">
                  by {item.teacher}
                </p>
              )}

              <div className="flex items-center justify-between gap-1">
                <span
                  className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${classes}`}
                >
                  {label}
                </span>
                <span className="text-[10px] text-gray-400 truncate">
                  {item.date}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
