import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/styles.css";
import { BrowserRouter } from "react-router-dom";

const container = document.getElementById("root");
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// dist/index.html holds the pre-rendered landing page (see
// scripts/prerender.mjs). Hydrate it on "/", but nginx serves the same file for
// every route, so on any other route throw it away and render from scratch.
if (window.location.pathname === "/" && container.firstElementChild) {
  ReactDOM.hydrateRoot(container, app);
} else {
  container.innerHTML = "";
  ReactDOM.createRoot(container).render(app);
}
