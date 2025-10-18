import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // même si index.css est vide pour l'instant

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
