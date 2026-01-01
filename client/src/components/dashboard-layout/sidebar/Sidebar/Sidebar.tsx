import { Link, useNavigate } from "react-router-dom";
import { MENU } from "../menu.data";
import { MenuItem } from "../MenuItem/MenuItem";
import styles from "./Sidebar.module.scss";
import { BadgeDollarSign } from "lucide-react";
import { LogoutButton } from "../LogoutButton/LogoutButton";

export function Sidebar() {
  return (
    <aside className={styles.asideWrapper}>
      <div className={styles.wrapper}>
        <Link to="" className={styles.link}>
          <BadgeDollarSign className={styles.icon} size={45} stroke="#1976D2"/>
          <span className={styles.logo}>Y-finance</span>
        </Link>

        <div className={styles.menuWrapper}>
          <LogoutButton />
          {MENU.map((item) => (
            <MenuItem item={item} key={item.link} />
          ))}
        </div>
      </div>
      <footer className={styles.footer}>
        2024 &copy; With love from{" "}
        <a target="_blank" rel="noreferrer">
          Y_igrik
        </a>
      </footer>
    </aside>
  );
}
