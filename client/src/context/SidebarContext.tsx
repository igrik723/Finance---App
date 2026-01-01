import { createContext, PropsWithChildren, SetStateAction, useContext, useState } from "react";

type SidebarContextType = {
    isOpen: boolean;
    setIsOpen: React.Dispatch<SetStateAction<boolean>>
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined)

export function SidebarProvider({ children }: PropsWithChildren) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <SidebarContext.Provider value={{isOpen, setIsOpen}}>
            {children}
        </SidebarContext.Provider>
    )
}

export function useSidebar() {
    const context = useContext(SidebarContext)

    if (!context) {
        throw new Error("useSidebar must be used within SidebarProvider")
    }

    return context
}