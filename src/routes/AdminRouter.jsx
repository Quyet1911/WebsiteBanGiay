import { Routes, Route } from "react-router-dom";
import AdminLayout from "@layouts/AdminLayout";
import Dashboard from "@pages/admin/Dashboard/DashBoard";
import Products from "@pages/admin/Product/Product";
import Analyst from "@pages/admin/Analyst/Analyst";
import ProductDetail from "@pages/admin/Product/ProductDetail/ProductDetail";
import ProductFix from "@pages/admin/Product/ProductFix/ProductFix";
import ProductAdd from "@pages/admin/Product/ProductAdd/ProductAdd";
import Voucher from "@pages/admin/Voucher/Voucher";
import Customer from "@pages/admin/Customer/Customer";
import LoginAdmin from "@pages/admin/Login/LoginAdmin";
import ProtectedRoute from "./ProtectedRoute";

import { paths } from "./paths"

function AdminRouter() {
  return (
    <Routes>
      <Route path={paths.ADMIN_LOGIN} element={<LoginAdmin />} />
      <Route element={<ProtectedRoute adminOnly={true} />}>
        <Route path="/" element={<AdminLayout />}>
          <Route path={paths.ADMIN_DASHBOARD} element={<Dashboard />} />
          <Route path={paths.ADMIN_PRODUCTS} element={<Products />} />
          <Route path={paths.ADMIN_PRODUCT_DETAIL} element={<ProductDetail />} />
          <Route path={paths.ADMIN_PRODUCT_FIX} element={<ProductFix />} />
          <Route path={paths.ADMIN_PRODUCT_ADD} element={<ProductAdd />} />
          <Route path={paths.ADMIN_ANALYST} element={<Analyst />} />
          <Route path={paths.ADMIN_VOUCHERS} element={<Voucher />} />
          <Route path={paths.ADMIN_CUSTOMERS} element={<Customer />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AdminRouter;
