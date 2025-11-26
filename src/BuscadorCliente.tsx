import React, { useState } from "react";
import {
  getClienteCredito,
  type ClienteCredito,
} from "./services/cliente.service";

export const BuscadorCliente: React.FC = () => {
  const [ci, setCi] = useState<string>("");
  const [cliente, setCliente] = useState<ClienteCredito | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleBuscar = async () => {
    if (!ci.trim()) {
      setError("Por favor ingrese un número de CI.");
      return;
    }

    setLoading(true);
    setError("");
    setCliente(null); 

    try {
      const data = await getClienteCredito(ci);
      setCliente(data);
    } catch {
      setError("No se encontró el cliente o hubo un error de conexión.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Consulta de Crédito</h2>

      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="Ingrese CI (ej: 12345)"
          value={ci}
          onChange={(e) => setCi(e.target.value)}
          style={styles.input}
          onKeyDown={(e) => e.key === "Enter" && handleBuscar()}
        />
        <button onClick={handleBuscar} disabled={loading} style={styles.button}>
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {cliente && (
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>{cliente.nombre}</h3>
          <div style={styles.cardRow}>
            <strong>CI:</strong> <span>{cliente.ci}</span>
          </div>
          <div style={styles.cardRow}>
            <strong>Límite de Crédito:</strong>
            <span style={styles.success}>${cliente.limiteCredito}</span>
          </div>
          <div style={styles.cardRow}>
            <strong>Saldo Usado:</strong>
            <span style={styles.danger}>${cliente.saldoUsado}</span>
          </div>
          <hr style={{ margin: "10px 0" }} />
          <div style={styles.cardRow}>
            <strong>Disponible:</strong>
            <span style={{ fontWeight: "bold" }}>
              ${cliente.limiteCredito - cliente.saldoUsado}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "400px",
    margin: "2rem auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontFamily: "Arial, sans-serif",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  searchBox: {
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
  error: {
    color: "red",
    fontSize: "14px",
    textAlign: "center" as const,
  },
  card: {
    backgroundColor: "#f9f9f9",
    padding: "15px",
    borderRadius: "6px",
    border: "1px solid #eee",
  },
  cardTitle: {
    marginTop: 0,
    color: "#333",
  },
  cardRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
  },
  success: {
    color: "green",
    fontWeight: "bold",
  },
  danger: {
    color: "#d9534f",
    fontWeight: "bold",
  },
};
