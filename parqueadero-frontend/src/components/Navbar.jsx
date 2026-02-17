import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function Navbar() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const obtenerUsuario = async () => {
      const token = localStorage.getItem("token");

      if (!token) return;

      try {
        const response = await api.get("/usuarios/perfil");
        setUsuario(response.data.usuario);
      } catch (error) {
        console.log("No autenticado");
      }
    };

    obtenerUsuario();
  }, []);

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    setUsuario(null);
    navigate("/");
  };

  return (
    <nav style={{
      padding: "15px",
      background: "#1e293b",
      color: "white",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ color: "white" }}>Inicio</Link>
        {usuario && (
          <Link to="/perfil" style={{ color: "white" }}>Perfil</Link>
        )}
      </div>

      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        {usuario ? (
          <>
            <span>👤 {usuario.email}</span>
            <button
              onClick={cerrarSesion}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer"
              }}
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link to="/" style={{ color: "white" }}>Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
