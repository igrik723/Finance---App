import { Link} from "react-router-dom";
import { IMenuItem } from "../menu.interface";
import styles from './MenuItem.module.css'
import { useSidebar } from "../../../../context/SidebarContext";

export function MenuItem({ item }: { item: IMenuItem }) {
    const {setIsOpen} = useSidebar()
    return (
        <div
            className={styles.wrapper}
        >
            <Link
                className={styles.link}
                to={item.link}
                onClick={() => setIsOpen(false)}
            >
                <item.icon />
                <span className={styles.name}>{item.name}</span>
            </Link>
        </div>
    )
}