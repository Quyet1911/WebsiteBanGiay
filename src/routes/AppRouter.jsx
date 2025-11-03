import { Routes, Route } from "react-router-dom";
import UserRouter from "./UserRouter";
import AdminRouter from "./AdminRouter";

function AppRouter() {
    return (
        <Routes>
            <Route path="/*" element={<UserRouter />} />
            <Route path="/admin/*" element={<AdminRouter />} />
        </Routes>
    );
}

export default AppRouter;
