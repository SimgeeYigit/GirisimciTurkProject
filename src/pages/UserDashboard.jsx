import Header from "../layout/Header";
import LiveLessonRequest from "./LiveLessonRequest";


function UserDashboard() {
  return (
    <>
      <Header />

      <div className="max-w-4xl mx-auto mt-10">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Kullanıcı Paneli
        </h1>

        {/* 🎯 CANLI DERS TALEBİ BURADA */}
        <LiveLessonRequest />
      </div>
    </>
  );
}

export default UserDashboard;
