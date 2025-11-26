export interface ClienteCredito {
  ci: string;
  nombre: string;
  limiteCredito: number;
  saldoUsado: number;
}

const API_URL = "https://localhost:7042/api/ClienteCreditos";

export const getClienteCredito = async (
  ci: string
): Promise<ClienteCredito> => {
  try {
    const response = await fetch(`${API_URL}/${ci}`);

    if (!response.ok) {
      throw new Error(`Error: ${response.status} - ${response.statusText}`);
    }

    const data: ClienteCredito = await response.json();
    return data;
  } catch (error) {
    console.error("Error al obtener el crédito del cliente:", error);
    throw error;
  }
};
