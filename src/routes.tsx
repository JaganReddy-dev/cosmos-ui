import { Routes, Route } from "react-router";
import Home from "./pages/Home";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/components/*" element={<div>Coming soon</div>} />
    <Route path="*" element={<div>404</div>} />
  </Routes>
);

export default AppRoutes;
