import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

<<<<<<< Updated upstream
createRoot(document.getElementById('root')).render(
=======
// Apply saved theme immediately so login/register pages are styled too
document.body.setAttribute(
  "data-theme",
  localStorage.getItem("anivault_theme") || "dark"
);

createRoot(document.getElementById("root")).render(
>>>>>>> Stashed changes
  <StrictMode>
    <App />
  </StrictMode>,
)
