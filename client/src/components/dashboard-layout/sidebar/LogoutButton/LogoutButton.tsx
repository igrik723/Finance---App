import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { authService } from "../../../../service/auth.service";
import styles from "./LogoutButton.module.css"


export function LogoutButton() {
    const queryClient = useQueryClient()
    const navigate = useNavigate()

    const {mutate} = useMutation({
        mutationFn: () => authService.logout(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['auth'] })
            navigate('/main')
        }
    })

    return (
        <div className={styles.wrapper}>
            <button className={styles.button}
                onClick={() => mutate()}
            >
                <LogOut size={20}/>
            </button>
        </div>
    )
}