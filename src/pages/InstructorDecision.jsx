function InstructorDecision({ onAccept, onReject }) {
  return (
    <div className="flex gap-4 mt-3">
      <button
        onClick={onAccept}
        className="bg-green-500 text-white px-3 py-1 rounded"
      >
        Kabul Et
      </button>

      <button
        onClick={onReject}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        Reddet
      </button>
    </div>
  );
}
