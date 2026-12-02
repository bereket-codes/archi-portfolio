import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ArchiProvider } from "./lib/store";
import { ToastProvider } from "./components/ui/toast";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ArchiProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </ArchiProvider>
    </BrowserRouter>
  </StrictMode>,
);
