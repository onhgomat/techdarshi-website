import React from "react";
import ReactDOM from "react-dom/client"; // React 18+ root API
import App from "./App"; // Your main App component
import "./index.css"; // Global CSS

// Create root using React 18 API
const root = ReactDOM.createRoot(document.getElementById("root"));

// Render App inside StrictMode
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
