import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Before rendering, so it applies to every page (the 404 has no navbar) without flashing.
document.documentElement.classList.toggle("light", localStorage.getItem("theme") === "light");

createRoot(document.getElementById("root")!).render(<App />);
