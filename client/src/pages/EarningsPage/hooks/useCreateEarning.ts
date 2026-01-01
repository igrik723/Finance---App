import { useMutation, useQueryClient } from "@tanstack/react-query";
import { TypeEarningFormState } from "../../../types/earning.types";
import { earningService } from "../../../service/earning.service";

export function useCreateEarning() {
    const queryClient = useQueryClient()
    const {mutate: createEarning} = useMutation({
        mutationKey: ['create earning'],
        mutationFn: (data: TypeEarningFormState) => earningService.createEarning(data),
        onSuccess() {
            queryClient.invalidateQueries({queryKey: ['earnings']})
        }
    })

    return createEarning
}