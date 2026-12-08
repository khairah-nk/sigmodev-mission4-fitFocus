import React from "react";
import ReactDOM from "react-dom/client";

// Bootstrap CSS first, then my own styles so mine can override it
import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";

import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
