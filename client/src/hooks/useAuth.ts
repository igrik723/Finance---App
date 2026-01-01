import { useQuery } from "@tanstack/react-query";
import { authService } from "../service/auth.service";

export function useAuth() {
    const {data} = useQuery({
        queryKey: ['auth'],
        queryFn: () => authService.checkAuth()
    })

    return {data}
}