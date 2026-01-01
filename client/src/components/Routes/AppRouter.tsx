import { Route, Routes, useNavigate } from "react-router-dom";
import {adminRoutes, authRoutes, publicRoutes } from "./consts";
import DashboardLayout from "../dashboard-layout/DashboardLayout/DashboardLayout";
import { NotFoundPage } from "../../pages/NotFoundPage/NotFoundPage";
import { useSelector } from "react-redux";
import { RootState } from "../../slices/store";
import { useRole } from "../../hooks/useRole";


export function AppRouter() {
    const isAuth = useSelector((state: RootState) => state.auth.isAuth)
    const data = useRole()
    

    return (
        <Routes>
            {!isAuth && publicRoutes.map(({path, Component}, index) => (
                <Route key={index} path={path} element={<Component/>}/>
            ))}
            {isAuth && authRoutes.map(({ path, Component }, index) => (
                <Route
                    key={index}
                    path={path}
                    element={
                        <DashboardLayout>
                            <Component />
                        </DashboardLayout>
                    }
                />
            ))}
            {data?.data === 'admin' && adminRoutes.map(({ path, Component }, index) => (
                <Route
                    key={index}
                    path={path}
                    element={
                        <DashboardLayout>
                            <Component />
                        </DashboardLayout>
                    }
                />
            ))}
            <Route path="*" element={<NotFoundPage/>}/>
        </Routes>
    )
}