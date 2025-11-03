import { Routes, Route } from "react-router-dom";
import UserLayout from "../layouts/UserLayout";
import HomePage from "../pages/user/HomePage/HomePage";
import Cart from "../pages/user/Cart/Cart";

function UserRouter() {
    return (
        <Routes>
            <Route element={<UserLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/cart" element={<Cart />} />
            </Route>
        </Routes>
    );
}

export default UserRouter;
