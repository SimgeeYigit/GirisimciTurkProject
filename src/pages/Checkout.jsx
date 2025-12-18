import { useEffect } from "react";
import { useHistory, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import data from "../mocks/courses.json";
import { fakePayment } from "../services/fakePayment";
import { usePurchase } from "../context/PurchaseContext";

function Checkout() {
  const { user } = useAuth();
  const history = useHistory();
  const { courseId } = useParams();
  const { buyCourse } = usePurchase();

  useEffect(() => {
    if (!user) {
      history.replace("/giris");
    }
  }, [user, history]);

  const course = data.find(
    (c) => String(c.id) === String(courseId)
  );

  if (!user) return null;

  if (!course) {
    return (
      <div className="text-center mt-10">
        Eğitim bulunamadı ❌
      </div>
    );
  }

  const handlePayment = async () => {
    const result = await fakePayment();

    if (result.status === "success") {
      buyCourse(course);
      history.push("/panel");
    }
  };

  return (
    <div className="text-center max-w-md mx-auto mt-10 border p-6 rounded">
      <h2 className="text-xl font-semibold mb-4">Ödeme</h2>

      <p>
        <strong>{course.title}</strong>
      </p>
      <p>Eğitmen: {course.instructor}</p>
      <p>Fiyat: {course.price} ₺</p>

      <button
        onClick={handlePayment}
        className="mt-4 w-full bg-green-600 text-white py-2 rounded"
      >
        Ödemeyi Tamamla
      </button>
    </div>
  );
}

export default Checkout;
