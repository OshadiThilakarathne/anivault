import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AnimeProvider } from "./context/AnimeContext";
import { AuthProvider } from "./context/AuthContext";
import App from "./App.jsx";
import "./index.css";

// Apply saved theme immediately so login/register pages are styled too
document.body.setAttribute(
  "data-theme",
  localStorage.getItem("anivault_theme") || "dark"
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <AnimeProvider>
          <App />
        </AnimeProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);