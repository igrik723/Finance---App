
import { AuthPage } from "../../pages/AuthPage/AuthPage";
import { ConsumptionPage } from "../../pages/ConsumptionPage/ConsumptionPage";
import { MainPage } from "../../pages/MainPage/MainPage";
import { SettingsPage } from "../../pages/SettingsPage/SettingsPage/SettingsPage";
import { AdminPage } from "../../pages/AdminPage/AdminPage";
import {StatisticPage} from "../../pages/StatisticPage/StatisticPage";
import {EarningsPage} from "../../pages/EarningsPage/EarningsPage";

export const publicRoutes = [
    {
        path: '/main',
        Component: MainPage
    },
    {
        path: '/auth',
        Component: AuthPage
    }
]

export const authRoutes = [
    
    {
        path: '/earnings',
        Component: EarningsPage
    },

    {
        path: '/statistic',
        Component: StatisticPage
    },

    {
        path: '/consumptions',
        Component: ConsumptionPage
    },
    {
        path: '/settings',
        Component: SettingsPage
    }
]

export const adminRoutes = [
    {
        path: 'Dashboard',
        Component: AdminPage
    }
]
