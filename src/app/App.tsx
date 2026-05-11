import { BrowserRouter as Router, Routes, Route } from "react-router";
import { LandingPage } from "./pages/landing";
import { DashboardPage } from "./pages/dashboard";
import { ProductDetailPage } from "./pages/product-detail";
import { AuthPage } from "./pages/auth";
import { AdminPage } from "./pages/admin";

export default function App() {
  return (
    <Router>
      <div className="size-full dark">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
    </Router>
  );
}