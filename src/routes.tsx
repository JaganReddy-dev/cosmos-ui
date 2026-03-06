import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import ComponentsLayout from "./pages/ComponentsLayout";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/components/*" element={<ComponentsLayout />} />
    <Route path="*" element={<div>404</div>} />
  </Routes>
);

export default AppRoutes;
