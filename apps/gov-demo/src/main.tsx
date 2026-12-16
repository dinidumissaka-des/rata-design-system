import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// @rata/css/index.css already carries the token layer it is built against.
import "@rata/css/index.css";
// One brand, applied by the [data-rata-theme] attribute set on <html>. A real
// department would seed its own accent; Pine is used here because it is the
// base theme's own seed, so nothing in this prototype depends on a brand
// decision nobody has made yet.
import "@rata/theme-pine/theme.css";
import "./gov-demo.css";

import { App } from "./app.js";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
