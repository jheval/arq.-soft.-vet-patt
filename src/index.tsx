import * as React from "react"; // <--- CAMBIO AQUÍ (import * as)
import * as ReactDOM from "react-dom/client"; // <--- CAMBIO AQUÍ (opcional, pero recomendado)
import App from "./App";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Failed to find the root element"); // Validación extra

const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);