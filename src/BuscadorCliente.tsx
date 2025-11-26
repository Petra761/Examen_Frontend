import React, { useState } from "react";
// Ajusta la ruta de importación según donde guardaste el servicio anterior
import {
  getClienteCredito,
  type ClienteCredito,
} from "./services/cliente.service";

const BuscadorCliente: React.FC = () => {
  // Estados del componente
  const [ci, setCi] = useState<string>("");
  const [resultado, setResultado] = useState<ClienteCredito | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Función para manejar la búsqueda
  const handleBuscar = async (e: React.FormEvent) => {
    e.preventDefault(); // Evita que se recargue la página si está dentro de un form

    if (!ci.trim()) return; // No buscar si está vacío

    setLoading(true);
    setError(null);
    setResultado(null);

    try {
      const data = await getClienteCredito(ci);
      setResultado(data);
    } catch {
      // Si el servicio lanza un error (ej. 404), lo capturamos aquí
      setError(
        "No se encontró información para el CI ingresado o hubo un error de conexión."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Consultar Estado Crediticio</h2>

      {/* Formulario de búsqueda */}
      <form onSubmit={handleBuscar} style={styles.form}>
        <input
          type="text"
          placeholder="Ingrese número de CI"
          value={ci}
          onChange={(e) => setCi(e.target.value)}
          style={styles.input}
        />
        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </form>

      {/* Mensaje de Error */}
      {error && <div style={styles.error}>{error}</div>}

      {/* Resultados */}
      {resultado && (
        <div style={styles.card}>
          <h3>Resultados para: {resultado.nombre}</h3>
          <div style={styles.row}>
            <strong>CI:</strong> <span>{resultado.ci}</span>
          </div>
          <div style={styles.row}>
            <strong>Límite de Crédito:</strong>
            <span style={styles.success}>${resultado.limiteCredito}</span>
          </div>
          <div style={styles.row}>
            <strong>Saldo Usado:</strong>
            <span style={styles.danger}>${resultado.saldoUsado}</span>
          </div>
          <div style={styles.row}>
            <strong>Saldo Disponible:</strong>
            <span>${resultado.limiteCredito - resultado.saldoUsado}</span>
          </div>
        </div>
      )}
    </div>
  );
};

// Estilos básicos en línea para que se vea bien (puedes moverlos a un CSS)
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: "400px",
    margin: "2rem auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontFamily: "Arial, sans-serif",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "8px 16px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  card: {
    backgroundColor: "#f9f9f9",
    padding: "15px",
    borderRadius: "6px",
    border: "1px solid #eee",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
    borderBottom: "1px solid #e0e0e0",
    paddingBottom: "4px",
  },
  error: {
    color: "red",
    marginBottom: "10px",
    fontSize: "0.9rem",
  },
  success: { color: "green", fontWeight: "bold" },
  danger: { color: "#d9534f", fontWeight: "bold" },
};

export default BuscadorCliente;
