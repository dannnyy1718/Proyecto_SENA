import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Perfil from "./pages/Perfil";
import PrivateRoute from "./components/PrivateRoute";
import Navbar from "./components/Navbar";
import Vehiculos from "./pages/Vehiculos";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <div key={location.pathname} className="fade-in">
      <Routes location={location}>
        <Route path="/" element={<Login />} />
        <Route path="/vehiculos" element={<Vehiculos />} />
        <Route
          path="/perfil"
          element={
            <PrivateRoute>
              <Perfil />
            </PrivateRoute>
          }
        />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

export default App;
