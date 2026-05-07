"use client";

import { useState } from "react";
import StatusBadge from "@/components/common/StatusBadge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function ApprovalTable({ data }) {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [reason, setReason] = useState("");

  const handleApprove = (id) => {
    // 🔹 Simulate API
    toast.success("Content approved");
  };

  const handleRejectClick = (id) => {
    setSelectedId(id);
    setOpen(true);
  };

  const handleRejectSubmit = () => {
    if (!reason) {
      toast.error("Rejection reason required");
      return;
    }

    // 🔹 Simulate API
    toast.success("Content rejected");

    setOpen(false);
    setReason("");
  };

  return (
    <>
      <div className="overflow-x-auto bg-white rounded-lg shadow-sm border">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-3 text-left">Preview</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Subject</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id} className="border-t hover:bg-gray-50">
                {/* Preview */}
                <td className="p-3">
                  <img
                    src={item.preview}
                    alt="preview"
                    className="h-12 w-20 object-cover rounded"
                  />
                </td>

                {/* Title */}
                <td className="p-3">{item.title}</td>

                {/* Subject */}
                <td className="p-3">{item.subject}</td>

                {/* Status */}
                <td className="p-3">
                  <StatusBadge status={item.status} />
                </td>

                {/* Actions */}
                <td className="p-3 space-x-2">
                  <Button
                    size="sm"
                    className="bg-green-600 hover:bg-green-700"
                    onClick={() => handleApprove(item.id)}
                  >
                    Approve
                  </Button>

                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleRejectClick(item.id)}
                  >
                    Reject
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Reject Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Content</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <Input
              placeholder="Enter rejection reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />

            <Button
              className="w-full bg-red-600 hover:bg-red-700"
              onClick={handleRejectSubmit}
            >
              Submit
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
