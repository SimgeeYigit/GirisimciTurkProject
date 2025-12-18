import { useForm } from "react-hook-form";
import { responseData } from "../mocks/handlers";
import Header from "../layout/Header";
import { useHistory } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const history = useHistory();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (form) => {
    const user = responseData.find(
      (item) => item.email === form.email && item.password === form.password
    );

    if (user) {
      login(user); // ✅ GLOBAL AUTH
      alert(`Hoş geldin ${user.name} ✅`);
      history.push("/panel");
    } else {
      alert("Email veya şifre yanlış ❌");
    }
  };

  return (
    <>
      <Header />

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-100 to-slate-200">
        <div className="border p-10 bg-white rounded-xl shadow-md">
          <h1 className="pb-6 text-2xl font-bold text-center">
            Giriş Yap ⚡
          </h1>

          <form onSubmit={handleSubmit(onSubmit)} className="w-80">
            {/* EMAIL */}
            <div className="flex flex-col gap-2 mb-4">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                className="border h-12 p-2 rounded-md focus:outline-sky-500"
                id="email"
                {...register("email", {
                  required: "Email zorunlu",
                })}
              />
              <p className="text-red-500 text-sm">
                {errors.email?.message}
              </p>
            </div>

            {/* PASSWORD */}
            <div className="flex flex-col gap-2 mb-6">
              <label htmlFor="password">Şifre</label>
              <input
                type="password"
                className="border h-12 p-2 rounded-md focus:outline-sky-500"
                id="password"
                {...register("password", {
                  required: "Şifre zorunlu",
                })}
              />
              <p className="text-red-500 text-sm">
                {errors.password?.message}
              </p>
            </div>

            <button
              className="bg-sky-500 px-4 py-3 text-white rounded-md w-full disabled:opacity-50"
              type="submit"
              disabled={!isValid}
            >
              Giriş Yap
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;
