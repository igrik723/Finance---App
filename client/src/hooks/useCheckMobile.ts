import { useEffect, useState } from "react";

export function useCheckMobile() {
    const [isMobile, setIsMobile] = useState(false)
    
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 850)
        checkMobile()

        window.addEventListener("resize", checkMobile)
        return () => window.removeEventListener("resize", checkMobile)
    }, [])

    return {isMobile, setIsMobile}
}

