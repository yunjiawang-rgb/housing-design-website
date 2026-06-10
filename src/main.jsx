import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App.jsx";
import AboutPage from "./AboutPage.jsx";
import SpacesPage from "./SpacesPage.jsx";
import ProductsPage from "./ProductsPage.jsx";
import FurniturePage from "./FurniturePage.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/spaces" element={<SpacesPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/furniture" element={<FurniturePage />} />
                <Route path="/furniture/:furnitureId" element={<FurniturePage />} />
            </Routes>
        </BrowserRouter>
    </React.StrictMode>
);
