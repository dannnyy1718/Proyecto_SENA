import { useEffect, useState } from "react";
import api from "../services/api";

function Vehiculos() {
  const [vehiculos, setVehiculos] = useState([]);
  const [form, setForm] = useState({
    placa: "",
    marca: "",
    modelo: "",
    color: ""
  });

  const obtenerVehiculos = async () => {
    try {
      const response = await api.get("/vehiculos");
      setVehiculos(response.data);
    } catch (error) {
      alert("Error cargando vehículos");
    }
  };

  useEffect(() => {
    obtenerVehiculos();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/vehiculos", form);
      setForm({
        placa: "",
        marca: "",
        modelo: "",
        color: ""
      });
      obtenerVehiculos();
    } catch (error) {
      alert("Error al registrar vehículo");
    }
  };

  const eliminarVehiculo = async (id) => {
    try {
      await api.delete(`/vehiculos/${id}`);
      obtenerVehiculos();
    } catch (error) {
      alert("Error al eliminar");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Vehículos</h2>

      <form onSubmit={handleSubmit}>
        <input name="placa" placeholder="Placa" value={form.placa} onChange={handleChange} />
        <input name="marca" placeholder="Marca" value={form.marca} onChange={handleChange} />
        <input name="modelo" placeholder="Modelo" value={form.modelo} onChange={handleChange} />
        <input name="color" placeholder="Color" value={form.color} onChange={handleChange} />
        <button type="submit">Registrar</button>
      </form>

      <hr />

      {vehiculos.map((v) => (
        <div key={v.id} style={{ marginBottom: "10px" }}>
          <strong>{v.placa}</strong> - {v.marca} {v.modelo} ({v.color})
          <button
            onClick={() => eliminarVehiculo(v.id)}
            style={{ marginLeft: "10px" }}
          >
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
}

export default Vehiculos;
