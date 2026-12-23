import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Antes de renderizar, para valer em toda página (a 404 não tem navbar) e não piscar.
document.documentElement.classList.toggle("light", localStorage.getItem("theme") === "light");

createRoot(document.getElementById("root")!).render(<App />);
