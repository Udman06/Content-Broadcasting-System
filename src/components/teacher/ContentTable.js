import StatusBadge from "@/components/common/StatusBadge";

export default function ContentTable({ data }) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-sm border">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="p-3 text-left">Preview</th>
            <th className="p-3 text-left">Title</th>
            <th className="p-3 text-left">Subject</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Time</th>
            <th className="p-3 text-left">Reason</th>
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

              {/* Time */}
              <td className="p-3 text-xs text-gray-500">
                {item.start} <br /> {item.end}
              </td>

              {/* Rejection Reason */}
              <td className="p-3 text-red-500 text-xs">
                {item.status === "rejected" ? item.reason : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
