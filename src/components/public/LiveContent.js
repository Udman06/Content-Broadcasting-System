"use client";

import { useEffect, useState } from "react";

export default function LiveContent({ teacherId }) {
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState(null);

  useEffect(() => {
    // 🔹 Simulate API fetch
    setTimeout(() => {
      const mockData = {
        id: 1,
        title: "Math Live Class",
        subject: "Mathematics",
        preview: "https://via.placeholder.com/600x300",
        start: new Date(Date.now() - 1000 * 60 * 10), // started 10 min ago
        end: new Date(Date.now() + 1000 * 60 * 50), // ends in 50 min
      };

      const now = new Date();

      if (now >= mockData.start && now <= mockData.end) {
        setContent(mockData);
      } else {
        setContent(null);
      }

      setLoading(false);
    }, 1000);
  }, [teacherId]);

  if (loading) {
    return (
      <div className="text-center text-gray-500">Loading live content...</div>
    );
  }

  if (!content) {
    return (
      <div className="text-center text-gray-500">No content available</div>
    );
  }

  return (
    <div className="w-full max-w-3xl bg-white shadow rounded-lg overflow-hidden">
      {/* Image */}
      <img
        src={content.preview}
        alt="preview"
        className="w-full h-64 object-cover"
      />

      {/* Info */}
      <div className="p-4 space-y-2">
        <h2 className="text-xl font-semibold">{content.title}</h2>
        <p className="text-gray-600">{content.subject}</p>
      </div>
    </div>
  );
}
