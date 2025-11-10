import { Routes, Route } from "react-router-dom";
import UserLayout from "@layouts/UserLayout";
import HomePage from "@pages/user/HomePage/HomePage";
import Cart from "@pages/user/Cart/Cart";
import Login from "@pages/user/Login/Login";
import Register from "@pages/user/Register/Register";
import ForgotPassword from "@pages/user/ForgotPassword/ForgotPassword";
import ResetPassword from "@pages/user/ResetPassword/ResetPassword";
import OtpCode from "@pages/user/OTP/OtpCode";
import WishList from "@pages/user/WishList/WishList";
import Checkout from "@pages/user/Checkout/Checkout";

import ProtectedRoute from "./ProtectedRoute";

import { paths } from "./paths"

function UserRouter() {
    return (
        <Routes>
            <Route element={<UserLayout />}>
                <Route path={paths.HOMEPAGE} element={<HomePage />} />
                <Route path={paths.LOGIN} element={<Login />} />
                <Route path={paths.REGISTER} element={<Register />} />
                <Route path={paths.FORGOT_PASSWORD} element={<ForgotPassword />} />
                <Route path={paths.RESET_PASSWORD} element={<ResetPassword />} />
                <Route path={paths.OTP_CODE} element={<OtpCode />} />
                {/* Các route cần bảo vệ (chỉ cho user đã đăng nhập truy cập) */}
                <Route path={paths.CART} element={<Cart />} />
                <Route element={<ProtectedRoute />}>
                </Route>
                <Route path={paths.WISHLIST} element={<WishList />} />
                <Route path={paths.CHECKOUT} element={<Checkout />} />
            </Route>
        </Routes>
    );
}

export default UserRouter;
