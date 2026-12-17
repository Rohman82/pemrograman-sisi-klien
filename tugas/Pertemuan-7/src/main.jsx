import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    {/* Setup toast: satu container untuk seluruh aplikasi */}
    <ToastContainer
      position="top-center"
      autoClose={2500}
      closeOnClick
      pauseOnHover
      theme="light"
    />
  </StrictMode>
);
