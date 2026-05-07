import { Card, CardContent } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function StatCard({ title, value, color }) {
  return (
    <Card className="border p-0">
      <CardContent className="p-3 sm:p-5 flex flex-col gap-1 md:gap-2">
        <FileText className="w-5 h-5 text-gray-400" />
        <p className="text-sm text-gray-500">{title}</p>
        <h2 className={`text-2xl font-bold ${color}`}>{value}</h2>
      </CardContent>
    </Card>
  );
}
