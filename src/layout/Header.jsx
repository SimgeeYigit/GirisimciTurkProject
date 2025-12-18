import { useHistory } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Header() {
  const history = useHistory();
  const { user, logout } = useAuth();

  return (
    <div className="px-4 py-2 flex items-center justify-between">
      <h2>Girişimci Türk</h2>
      <p className="cursor-pointer" onClick={() => history.push("/egitimler")}>
        Eğitimler
      </p>
      {user ? (
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold">👤 {user.name}</span>

          <p
            className="cursor-pointer underline text-sm"
            onClick={() => history.push("/egitimlerim")}
          >
            Satın Aldıklarım
          </p>

          <p
            className="cursor-pointer underline text-sm"
            onClick={() => history.push("/panel")}
          >
            Panel
          </p>


          <button
            onClick={logout}
            className="px-[16px] py-[8px] rounded-xl border border-sky-500"
          >
            Çıkış
          </button>
        </div>
      ) : (
        <button
          onClick={() => history.push("/giris")}
          className="px-[16px] py-[8px] rounded-xl border border-sky-500"
        >
          Giriş Yap
        </button>
      )}
    </div>
  );
}

export default Header;
