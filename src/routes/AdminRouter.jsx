import { Routes, Route } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import Dashboard from "../pages/admin/Dashboard/DashBoard/";
import Products from "../pages/admin/Product/Product";
import Analyst from "../pages/admin/Analyst/Analyst";
import ProductDetail from "../pages/admin/Product/ProductDetail/ProductDetail";
import ProductFix from "../pages/admin/Product/ProductFix/ProductFix";

function AdminRouter() {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="products/fix/:id" element={<ProductFix />} />
        <Route path="analyst" element={<Analyst />} />
      </Route>
    </Routes>
  );
}

export default AdminRouter;
