import { usePurchase } from "../context/PurchaseContext";
import Header from "../layout/Header";

function MyCourses() {
  const { purchasedCourses } = usePurchase();

  return (
    <>
      <Header />
      <div className="flex flex-col items-center">
        <h2 className="pb-4 text-xl">Satın Aldığım Eğitimler</h2>

        {purchasedCourses.length === 0 && (
          <p>Henüz satın alınmış eğitim yok.</p>
        )}

        {purchasedCourses.map((course) => (
          <div
            key={course.id}
            className="border p-4 mb-3 rounded-md w-[50%]"
          >
            <h3 className="text-sky-500">{course.title}</h3>
            <p>{course.description}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default MyCourses;
