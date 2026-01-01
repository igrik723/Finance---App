import { Handshake, UserCog, MonitorCog, Banknote, ChartNoAxesCombined} from "lucide-react";
import { IMenuItem } from "./menu.interface";

export const MENU: IMenuItem[] = [
    {
        icon: Banknote,
        link: '/earnings',
        name: 'Доходы'
    },

    {
        icon: Handshake,
        link: '/consumptions',
        name: 'Расходы'
    },

    {
        icon: ChartNoAxesCombined,
        link: '/statistic',
        name: 'Статистика'
    },

    {
        icon: UserCog,
        link: '/settings',
        name: 'Настройки'
    },

    {
        icon: MonitorCog,
        link: '/Dashboard',
        name: 'Страница Админа'

    }
]