export function fakePayment() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ status: "success" });
    }, 1500);
  });
}
