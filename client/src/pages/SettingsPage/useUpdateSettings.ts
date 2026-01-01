import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userService } from "../../service/user.service";
import { TypeUserForm } from "../../types/auth.types";

export function useUpdateSettings() {
    const queryClient = useQueryClient()

    const {mutate, isPending} = useMutation({
        mutationKey: ['update profile'],
        mutationFn: (data: TypeUserForm) => userService.updateProfile(data),
        onSuccess() {
            queryClient.invalidateQueries({queryKey: ['profile']})
        }
    })

    return {mutate, isPending}
}