"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { toast } from "sonner";
import {
  Upload,
  X,
  ImageIcon,
  Clock,
  FileText,
  BookOpen,
  AlignLeft,
} from "lucide-react";

const schema = z.object({
  title: z.string().min(1, "Title is required"),
  subject: z.string().min(1, "Subject is required"),
  description: z.string().optional(),
  startTime: z.string().min(1, "Start time required"),
  endTime: z.string().min(1, "End time required"),
});

const subjects = [
  "Math",
  "Science",
  "History",
  "Geography",
  "Biology",
  "English",
  "Physics",
  "Chemistry",
];

export default function UploadForm() {
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  const processFile = (selectedFile) => {
    if (!selectedFile) return;
    if (!["image/jpeg", "image/png", "image/gif"].includes(selectedFile.type)) {
      toast.error("Only JPG, PNG, GIF allowed");
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      toast.error("File must be less than 10MB");
      return;
    }
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleFileChange = (e) => processFile(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    processFile(e.dataTransfer.files[0]);
  };

  const removeFile = () => {
    setFile(null);
    setPreview(null);
  };

  const onSubmit = async (data) => {
    if (!file) {
      toast.error("Please upload an image");
      return;
    }
    if (data.endTime <= data.startTime) {
      toast.error("End time must be after start time");
      return;
    }
    console.log("FORM DATA:", data, file);
    toast.success("Content uploaded successfully!");
  };

  return (
    <div className="w-full max-w-2xl space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">
          Upload Content
        </h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Fill in the details and upload your image
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* File Upload Zone */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-3">
          <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <ImageIcon size={13} />
            Image File
          </label>

          {!preview ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => document.getElementById("fileInput").click()}
              className={`relative border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-3 py-12 cursor-pointer transition-all duration-200 ${
                dragging
                  ? "border-[#0F6E56] bg-[#F4FAF8]"
                  : "border-gray-200 hover:border-[#0F6E56]/50 hover:bg-[#F4FAF8]/50"
              }`}
            >
              <div className="h-12 w-12 rounded-xl bg-[#E1F5EE] flex items-center justify-center">
                <Upload size={22} className="text-[#0F6E56]" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-gray-700">
                  Drop your image here or{" "}
                  <span className="text-[#0F6E56]">browse</span>
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  JPG, PNG, GIF · Max 10MB
                </p>
              </div>
              <input
                id="fileInput"
                type="file"
                accept="image/jpeg,image/png,image/gif"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          ) : (
            <div className="relative rounded-xl overflow-hidden border border-gray-100 aspect-video bg-gray-50">
              <img
                src={preview}
                alt="preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition flex items-center justify-center">
                <button
                  type="button"
                  onClick={removeFile}
                  className="h-9 w-9 rounded-lg bg-red-500 flex items-center justify-center text-white hover:bg-red-600 transition"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1.5 flex items-center gap-2">
                <ImageIcon size={12} className="text-white" />
                <span className="text-white text-xs font-medium truncate max-w-[180px]">
                  {file?.name}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Content Details */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-4">
          <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <FileText size={13} />
            Content Details
          </label>

          {/* Title */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-600">Title</label>
            <div className="relative">
              <FileText
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                {...register("title")}
                placeholder="e.g. Math Chapter 1 Diagram"
                className={`w-full h-10 pl-9 pr-4 rounded-lg border text-sm text-gray-700 placeholder:text-gray-400 outline-none transition
                  focus:ring-2 focus:ring-[#0F6E56]/10 focus:border-[#0F6E56]/40 bg-[#F4FAF8]
                  ${errors.title ? "border-red-200 bg-red-50" : "border-gray-100"}`}
              />
            </div>
            {errors.title && (
              <p className="text-xs text-red-500">{errors.title.message}</p>
            )}
          </div>

          {/* Subject */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-600">Subject</label>
            <div className="relative">
              <BookOpen
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-10"
              />
              <select
                {...register("subject")}
                className={`w-full h-10 pl-9 pr-4 rounded-lg border text-sm text-gray-700 outline-none transition appearance-none
                  focus:ring-2 focus:ring-[#0F6E56]/10 focus:border-[#0F6E56]/40 bg-[#F4FAF8]
                  ${errors.subject ? "border-red-200 bg-red-50" : "border-gray-100"}`}
              >
                <option value="">Select a subject</option>
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            {errors.subject && (
              <p className="text-xs text-red-500">{errors.subject.message}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-600">
              Description{" "}
              <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <div className="relative">
              <AlignLeft
                size={14}
                className="absolute left-3 top-3 text-gray-400"
              />
              <textarea
                {...register("description")}
                placeholder="Brief description of this content..."
                rows={3}
                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-100 bg-[#F4FAF8] text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#0F6E56]/10 focus:border-[#0F6E56]/40 transition resize-none"
              />
            </div>
          </div>
        </div>

        {/* Broadcast Window */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-4">
          <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <Clock size={13} />
            Broadcast Window
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-600">
                Start Time
              </label>
              <div className="relative">
                <Clock
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
                <input
                  type="datetime-local"
                  {...register("startTime")}
                  className={`w-full h-10 pl-9 pr-4 rounded-lg border text-sm text-gray-700 outline-none transition
                    focus:ring-2 focus:ring-[#0F6E56]/10 focus:border-[#0F6E56]/40 bg-[#F4FAF8]
                    ${errors.startTime ? "border-red-200 bg-red-50" : "border-gray-100"}`}
                />
              </div>
              {errors.startTime && (
                <p className="text-xs text-red-500">
                  {errors.startTime.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-600">
                End Time
              </label>
              <div className="relative">
                <Clock
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
                <input
                  type="datetime-local"
                  {...register("endTime")}
                  className={`w-full h-10 pl-9 pr-4 rounded-lg border text-sm text-gray-700 outline-none transition
                    focus:ring-2 focus:ring-[#0F6E56]/10 focus:border-[#0F6E56]/40 bg-[#F4FAF8]
                    ${errors.endTime ? "border-red-200 bg-red-50" : "border-gray-100"}`}
                />
              </div>
              {errors.endTime && (
                <p className="text-xs text-red-500">{errors.endTime.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-11 rounded-xl bg-[#0F6E56] hover:bg-[#0A5A45] disabled:opacity-60 text-white text-sm font-semibold transition flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload size={16} />
              Upload Content
            </>
          )}
        </button>
      </form>
    </div>
  );
}
