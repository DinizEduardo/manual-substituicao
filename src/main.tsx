import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const rootElement = window.document.body.firstElementChild;

if (!(rootElement instanceof HTMLElement)) {
  throw new Error("Elemento raiz da aplicação não encontrado.");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
