import DashboardLayout from "@/components/layout/DashboardLayout";
import MyContentClient from "@/components/teacher/MyContentClient";

const data = [
  {
    id: 1,
    title: "Math Chapter 1",
    subject: "Math",
    type: "png",
    status: "pending",
    preview: "https://picsum.photos/seed/math/400/300",
    uploadedAt: "2 hours ago",
    reason: "",
  },
  {
    id: 2,
    title: "Science Basics",
    subject: "Science",
    type: "jpg",
    status: "approved",
    preview: "https://picsum.photos/seed/sci/400/300",
    uploadedAt: "Yesterday",
    reason: "",
  },
  {
    id: 3,
    title: "History Notes",
    subject: "History",
    type: "gif",
    status: "rejected",
    preview: "https://picsum.photos/seed/hist/400/300",
    uploadedAt: "2 days ago",
    reason: "Incorrect content formatting",
  },
  {
    id: 4,
    title: "Geography Map",
    subject: "Geography",
    type: "png",
    status: "approved",
    preview: "https://picsum.photos/seed/geo/400/300",
    uploadedAt: "3 days ago",
    reason: "",
  },
  {
    id: 5,
    title: "Biology Diagrams",
    subject: "Biology",
    type: "png",
    status: "pending",
    preview: "https://picsum.photos/seed/bio/400/300",
    uploadedAt: "4 days ago",
    reason: "",
  },
];

export default function MyContentPage() {
  return <MyContentClient data={data} />;
}
