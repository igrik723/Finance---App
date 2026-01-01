import { useQuery } from "@tanstack/react-query";
import { authService } from "../service/auth.service";

export function useRole() {
    const {data} = useQuery({
        queryKey: ['role'],
        queryFn: () => authService.checkRole()
    })

    return data
}
