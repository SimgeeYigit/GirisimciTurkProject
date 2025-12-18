import { useNotification } from "../context/NotificationContext";

function InstructorPanel({ onAccept, onReject }) {
  const { notifications } = useNotification();

  if (notifications.length === 0) return null;

  const { instructor, message } = notifications.at(-1);

  return (
    <div className="border p-6 rounded max-w-md mx-auto mt-6 bg-yellow-50">
      <h3 className="font-semibold mb-2">
        Eğitmen Bildirimi
      </h3>

      <p>{message}</p>

      <div className="flex gap-4 mt-4">
        <button
          onClick={() => onAccept(instructor)}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Kabul Et
        </button>

        <button
          onClick={() => onReject()}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Reddet
        </button>
      </div>
    </div>
  );
}

export default InstructorPanel;
