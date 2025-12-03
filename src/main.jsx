import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./style.css";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { AppThemeProvider } from "./theme/ThemeProvider.js";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <AppThemeProvider>
                    <App />
                </AppThemeProvider>
            </AuthProvider>
        </BrowserRouter>
    </React.StrictMode>
);
