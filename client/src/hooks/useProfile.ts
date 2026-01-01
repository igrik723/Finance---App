import { useQuery } from "@tanstack/react-query";
import { userService } from "../service/user.service";

export function useProfile() {
    const {data, isSuccess, isLoading} = useQuery({
        queryKey: ['profile'],
        queryFn: () => userService.getProfile()
    })

    return {data, isSuccess, isLoading}
}