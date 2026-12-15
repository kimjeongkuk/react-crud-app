import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* BrowserRouter: 브라우저 주소창과 React 화면을 연결해 주는 장치 */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);