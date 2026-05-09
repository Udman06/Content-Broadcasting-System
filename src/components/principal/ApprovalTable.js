"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  CheckCircle2,
  XCircle,
  Clock,
  BookOpen,
  FlaskConical,
  FileText,
  ChevronRight,
} from "lucide-react";

// ─── helpers ────────────────────────────────────────────────────────────────

const SUBJECT_META = {
  Math: { icon: BookOpen, color: "text-violet-500", bg: "bg-violet-50" },
  Science: {
    icon: FlaskConical,
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
};

function SubjectChip({ subject }) {
  const meta = SUBJECT_META[subject] ?? {
    icon: FileText,
    color: "text-slate-500",
    bg: "bg-slate-50",
  };
  const Icon = meta.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${meta.bg} ${meta.color}`}
    >
      <Icon size={12} />
      {subject}
    </span>
  );
}

function StatusPill({ status }) {
  const map = {
    pending: {
      label: "Pending",
      icon: Clock,
      cls: "bg-amber-50 text-amber-600 border border-amber-200",
    },
    approved: {
      label: "Approved",
      icon: CheckCircle2,
      cls: "bg-emerald-50 text-emerald-600 border border-emerald-200",
    },
    rejected: {
      label: "Rejected",
      icon: XCircle,
      cls: "bg-rose-50 text-rose-600 border border-rose-200",
    },
  };
  const { label, icon: Icon, cls } = map[status] ?? map.pending;
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${cls}`}
    >
      <Icon size={12} />
      {label}
    </span>
  );
}

// ─── row variants ────────────────────────────────────────────────────────────

function TableRow({ item, onApprove, onReject }) {
  return (
    <tr className="group border-b border-slate-100 transition-colors hover:bg-slate-50/70">
      <td className="px-5 py-3.5">
        <div className="relative w-[72px] h-[52px] rounded-xl overflow-hidden ring-1 ring-slate-200 shadow-sm">
          <img
            src={item.preview}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </td>

      <td className="px-5 py-3.5">
        <p className="font-semibold text-slate-800 text-sm leading-tight">
          {item.title}
        </p>
      </td>

      <td className="px-5 py-3.5">
        <SubjectChip subject={item.subject} />
      </td>

      <td className="px-5 py-3.5">
        <StatusPill status={item.status} />
      </td>

      <td className="px-5 py-3.5">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onApprove(item.id)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 active:scale-95 transition-all shadow-sm shadow-emerald-200"
          >
            <CheckCircle2 size={13} />
            Approve
          </button>
          <button
            onClick={() => onReject(item.id)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white text-rose-600 border border-rose-200 hover:bg-rose-50 active:scale-95 transition-all"
          >
            <XCircle size={13} />
            Reject
          </button>
        </div>
      </td>
    </tr>
  );
}

function CardRow({ item, onApprove, onReject }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex gap-4 items-start transition-shadow hover:shadow-md">
      <div className="w-[68px] h-[52px] flex-shrink-0 rounded-xl overflow-hidden ring-1 ring-slate-200 shadow-sm">
        <img
          src={item.preview}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-2">
          <p className="font-semibold text-slate-800 text-sm leading-tight truncate">
            {item.title}
          </p>
          <StatusPill status={item.status} />
        </div>

        <SubjectChip subject={item.subject} />

        <div className="flex items-center gap-2 mt-3">
          <button
            onClick={() => onApprove(item.id)}
            className="flex-1 inline-flex justify-center items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 active:scale-95 transition-all shadow-sm shadow-emerald-200"
          >
            <CheckCircle2 size={13} />
            Approve
          </button>
          <button
            onClick={() => onReject(item.id)}
            className="flex-1 inline-flex justify-center items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-white text-rose-600 border border-rose-200 hover:bg-rose-50 active:scale-95 transition-all"
          >
            <XCircle size={13} />
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── main component ──────────────────────────────────────────────────────────

export default function ApprovalTable({ data }) {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [reason, setReason] = useState("");

  const handleApprove = (id) => toast.success("Content approved ✓");

  const handleReject = (id) => {
    setSelectedId(id);
    setOpen(true);
  };

  const handleRejectSubmit = () => {
    if (!reason.trim()) {
      toast.error("Please provide a rejection reason.");
      return;
    }
    toast.success("Content rejected.");
    setOpen(false);
    setReason("");
    setSelectedId(null);
  };

  return (
    <>
      {/* ── Desktop table (md+) ── */}
      <div className="hidden md:block rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {["Preview", "Title", "Subject", "Status", "Actions"].map((h) => (
                <th
                  key={h}
                  className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <TableRow
                key={item.id}
                item={item}
                onApprove={handleApprove}
                onReject={handleReject}
              />
            ))}
          </tbody>
        </table>

        {data.length === 0 && (
          <div className="py-16 text-center text-slate-400 text-sm">
            No pending items to review.
          </div>
        )}
      </div>

      {/* ── Mobile cards (< md) ── */}
      <div className="flex flex-col gap-3 md:hidden">
        {data.map((item) => (
          <CardRow
            key={item.id}
            item={item}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        ))}
        {data.length === 0 && (
          <p className="text-center text-slate-400 text-sm py-12">
            No pending items to review.
          </p>
        )}
      </div>

      {/* ── Reject Modal ── */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold text-slate-800 flex items-center gap-2">
              <XCircle size={18} className="text-rose-500" />
              Reject Content
            </DialogTitle>
          </DialogHeader>

          <p className="text-sm text-slate-500 -mt-1">
            Provide a clear reason so the teacher can revise and resubmit.
          </p>

          <div className="space-y-3 pt-1">
            <Input
              placeholder="e.g. Incomplete curriculum alignment…"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleRejectSubmit()}
              className="rounded-xl border-slate-200 text-sm focus-visible:ring-rose-300"
            />

            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1 rounded-xl text-sm border-slate-200"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 rounded-xl text-sm bg-rose-600 hover:bg-rose-700 text-white shadow-sm shadow-rose-200"
                onClick={handleRejectSubmit}
              >
                Confirm Reject
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
