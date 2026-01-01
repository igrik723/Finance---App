import { PropsWithChildren, useEffect, useState } from "react";
import { Sidebar } from "../sidebar/Sidebar/Sidebar";
import { Header } from "../header/Header";
import styles from "./DashboardLayout.module.scss";
import { Menu } from "lucide-react";
import { SidebarProvider, useSidebar } from "../../../context/SidebarContext";
import { useCheckMobile } from "../../../hooks/useCheckMobile";

export default function DashboardLayout({
  children,
}: PropsWithChildren<unknown>) {
  let { isMobile } = useCheckMobile();

  return (
    <SidebarProvider>
      <DashboardInner isMobile={isMobile}>{children}</DashboardInner>
    </SidebarProvider>
  );
}

export function DashboardInner({
  children,
  isMobile,
}: {
  children: React.ReactNode;
  isMobile: boolean;
}) {
  const { isOpen, setIsOpen } = useSidebar();

  return (
    <div className={styles.dashboardLayout}>
      {!isMobile && <Sidebar />}

      {isMobile && !isOpen && (
        <div className={styles.burger} onClick={() => setIsOpen(true)}>
          <Menu size={50} color="white" />
        </div>
      )}

      {isMobile && isOpen && (
        <div className={styles.mobileSidebar}>
          <Sidebar />
        </div>
      )}

      <main className={styles.main} onClick={() => setIsOpen(false)}>
        <Header />
        {children}
      </main>
    </div>
  );
}
