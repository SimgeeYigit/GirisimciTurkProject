import Header from "../layout/Header";
import data from "../mocks/courses.json";
import { useHistory } from "react-router-dom";
import { usePurchase } from "../context/PurchaseContext";
import { fakePayment } from "../services/fakePayment";

function Courses() {
  const { buyCourse, purchasedCourses } = usePurchase();
  const history = useHistory();

  const handleBuy = async (course) => {
    const result = await fakePayment();

    if (result.status === "success") {
      buyCourse(course);
      alert("Ödeme başarılı 🎉");
    }
  };

  const isPurchased = (id) => purchasedCourses.some((c) => c.id === id);

  return (
    <>
      <Header />
      <div className="flex flex-col items-center">
        <h2 className="pb-4 text-xl">Eğitimler</h2>

        {data.map((course) => (
          <div key={course.id} className="border p-4 mb-4 rounded-md w-[50%]">
            <h3 className="text-sky-500">{course.title}</h3>
            <p>{course.description}</p>
            <span>{course.instructor}</span>

            <div className="mt-3 flex justify-between">
              <strong>{course.price} ₺</strong>

              {isPurchased(course.id) ? (
                <span className="text-green-600 font-semibold">
                  Satın Alındı
                </span>
              ) : (
                <button
                  onClick={() => history.push(`/checkout/${course.id}`)}
                  className="px-4 py-2 bg-sky-500 text-white !rounded-lg"
                >
                  Satın Al
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Courses;
