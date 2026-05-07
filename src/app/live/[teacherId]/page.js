import LiveContent from "@/components/public/LiveContent";

export default function LivePage({ params }) {
  const { teacherId } = params;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <LiveContent teacherId={teacherId} />
    </div>
  );
}
