import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "mdui";
import "mdui/mdui.css";
import "@mdui/icons/analytics.js";
import "@mdui/icons/menu-book--outlined.js";
import "@mdui/icons/brightness-auto.js";
import "@mdui/icons/check.js";
import "@mdui/icons/dark-mode.js";
import "@mdui/icons/light-mode.js";
import "@mdui/icons/menu.js";
import "@mdui/icons/open-in-new.js";
import "@mdui/icons/palette.js";
import "@mdui/icons/arrow-forward.js";
import "./styles.css";
import { initializeAppearance } from "./appearance";
import App from "./App";

initializeAppearance();

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
