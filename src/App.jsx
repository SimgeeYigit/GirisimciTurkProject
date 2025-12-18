import { BrowserRouter, Route, Switch } from "react-router-dom";
import Login from "./pages/Login";
import Courses from "./pages/Courses";
import UserDashboard from "./pages/UserDashboard";
import { PurchaseProvider } from "./context/PurchaseContext";
import { NotificationProvider } from "./context/NotificationContext";
import { AuthProvider } from "./context/AuthContext";
import "./App.css";
import Checkout from "./pages/Checkout";
import MyCourses from "./pages/MyCourses";

function App() {
  return (
    <AuthProvider>
      <PurchaseProvider>
        <NotificationProvider>
          <BrowserRouter>
            <Switch>
              <Route path="/" exact>
                <Login />
              </Route>

              <Route path="/giris">
                <Login />
              </Route>

              <Route path="/egitimler">
                <Courses />
              </Route>

              <Route path="/checkout/:courseId">
                <Checkout />
              </Route>

              <Route path="/panel">
                <UserDashboard />
              </Route>
              <Route path="/egitimlerim">
                <MyCourses />
              </Route>
            </Switch>
          </BrowserRouter>
        </NotificationProvider>
      </PurchaseProvider>
    </AuthProvider>
  );
}

export default App;
