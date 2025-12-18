import { useState } from "react";
import { matchInstructor, resetMatching } from "../services/matchInstructor";
import { useNotification } from "../context/NotificationContext";
import InstructorPanel from "./InstructorPanel";

function LiveLessonRequest() {
  const [status, setStatus] = useState("idle");
  const [assignedInstructor, setAssignedInstructor] = useState(null);

  const { notifyInstructor, clearNotifications } = useNotification();

  const requestLesson = async () => {
    setStatus("searching");

    const instructor = await matchInstructor("React");

    if (!instructor) {
      setStatus("no-instructor");
      return;
    }

    setAssignedInstructor(instructor);
    setStatus("waiting-approval");

    notifyInstructor({
      instructor,
      message: `${instructor.name} için yeni canlı ders talebi`,
    });
  };

  const handleAccept = () => {
    clearNotifications();
    setStatus("lesson-started");
  };

  const handleReject = async () => {
    setStatus("searching");

    const nextInstructor = await matchInstructor("React");

    if (!nextInstructor) {
      setAssignedInstructor(null);
      setStatus("no-instructor");
      return;
    }

    setAssignedInstructor(nextInstructor);
    setStatus("waiting-approval");

    notifyInstructor({
      instructor: nextInstructor,
      message: `${nextInstructor.name} için yeni canlı ders talebi`,
    });
  };

  const reset = () => {
    resetMatching();
    clearNotifications();
    setAssignedInstructor(null);
    setStatus("idle");
  };

  return (
    <div className="border p-6 rounded max-w-md mx-auto mt-10">
      <h2 className="text-xl font-semibold mb-4">
        Canlı Ders Talebi
      </h2>

      {status === "idle" && (
        <button
          onClick={requestLesson}
          className="bg-sky-500 text-white px-4 py-2 rounded"
        >
          Canlı Ders Talep Et
        </button>
      )}

      {status === "searching" && (
        <p>Uygun eğitmen aranıyor... ⏳</p>
      )}

      {status === "waiting-approval" && assignedInstructor && (
        <p>{assignedInstructor.name} yanıtlıyor...</p>
      )}

      {status === "lesson-started" && (
        <p className="text-green-600 font-semibold">
          🎉 Ders başladı!
        </p>
      )}

      {status === "no-instructor" && (
        <p className="text-red-500">
          Uygun eğitmen bulunamadı ❌
        </p>
      )}

      {/* 🔔 EĞİTMEN PANELİ */}
      {status === "waiting-approval" && (
        <InstructorPanel
          onAccept={handleAccept}
          onReject={handleReject}
        />
      )}

      {status !== "idle" && (
        <button
          onClick={reset}
          className="mt-4 text-sm underline"
        >
          Süreci Sıfırla
        </button>
      )}
    </div>
  );
}

export default LiveLessonRequest;
