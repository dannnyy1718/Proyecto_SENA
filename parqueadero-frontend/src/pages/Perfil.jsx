import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Perfil() {
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const obtenerPerfil = async () => {
      try {
        const response = await api.get("/usuarios/perfil");
        setUsuario(response.data.usuario);
      } catch (error) {
        navigate("/");
      }
    };

    obtenerPerfil();
  }, []);

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (!usuario) return <p style={{ padding: "40px" }}>Cargando perfil...</p>;

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      marginTop: "80px"
    }}>
      <div style={{
        background: "white",
        padding: "40px",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        width: "400px"
      }}>
        <h2>Perfil del Usuario</h2>

        <p><strong>ID:</strong> {usuario.id}</p>
        <p><strong>Email:</strong> {usuario.email}</p>

        <button
          onClick={cerrarSesion}
          style={{
            marginTop: "20px",
            background: "red",
            color: "white",
            border: "none",
            padding: "10px",
            width: "100%"
          }}
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}

export default Perfil;
