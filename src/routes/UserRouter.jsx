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
import Profile from "@pages/user/Profile/Profile";
import ChangePassword from "@pages/user/ChangePassword/ChangePassword";
import ProductUser from "@pages/user/ProductUser/ProductUser";
import ProductFilter from "@pages/user/ProductFilter/ProductFilter";
import AboutShop from "@pages/user/AboutShop/AboutShop";
import ContactPage from "@pages/user/ContactPage/ContactPage";
import BuyHistory from "@pages/user/BuyHistory/BuyHistory";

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
                <Route path={paths.ABOUT} element={<AboutShop />} />
                <Route path={paths.CONTACT} element={<ContactPage />} />

                <Route path={paths.PRODUCT_USER} element={<ProductUser />} />
                <Route path={paths.PRODUCT_FILTER} element={<ProductFilter />} />

                {/* Các route cần bảo vệ (chỉ cho user đã đăng nhập truy cập) */}
                <Route element={<ProtectedRoute />}>
                    <Route path={paths.CART} element={<Cart />} />
                    <Route path={paths.WISHLIST} element={<WishList />} />
                    <Route path={paths.CHECKOUT} element={<Checkout />} />
                    <Route path={paths.PROFILE} element={<Profile />} />
                    <Route path={paths.CHANGE_PASSWORD} element={<ChangePassword />} />
                    <Route path={paths.BUY_HISTORY} element={<BuyHistory />} />
                </Route>
            </Route>
        </Routes>
    );
}

export default UserRouter;
