import { createContext, useContext, useState, useEffect } from "react";

const PurchaseContext = createContext();

export function PurchaseProvider({ children }) {
  const [purchasedCourses, setPurchasedCourses] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("purchasedCourses"));
    if (stored) setPurchasedCourses(stored);
  }, []);

  const buyCourse = (course) => {
    const updated = [...purchasedCourses, course];
    setPurchasedCourses(updated);
    localStorage.setItem("purchasedCourses", JSON.stringify(updated));
  };

  return (
    <PurchaseContext.Provider value={{ purchasedCourses, buyCourse }}>
      {children}
    </PurchaseContext.Provider>
  );
}

export const usePurchase = () => useContext(PurchaseContext);
