import DashboardLayout from "@/components/layout/DashboardLayout";
import ApprovalTable from "@/components/principal/ApprovalTable";

export default function PendingPage() {
  // 🔹 Mock data
  const data = [
    {
      id: 1,
      title: "Math Lesson",
      subject: "Math",
      status: "pending",
      preview: "https://via.placeholder.com/150",
    },
    {
      id: 2,
      title: "Science Intro",
      subject: "Science",
      status: "pending",
      preview: "https://via.placeholder.com/150",
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">
        Pending Approvals
      </h1>

      <ApprovalTable data={data} />
    </div>
  );
}
