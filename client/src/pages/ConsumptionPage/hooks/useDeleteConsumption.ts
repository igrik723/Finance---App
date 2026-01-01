import { useMutation, useQueryClient } from "@tanstack/react-query";
import { consumptionService } from "../../../service/consumption.service";

export function useDeleteConsumption() {
    const queryClient = useQueryClient()

    const {mutate: deleteConsumption} = useMutation({
        mutationKey: ['delete consumption'],
        mutationFn: (id: string) => consumptionService.deleteConsumption(id),
        onSuccess() {
            queryClient.invalidateQueries({
                queryKey:['consumptions']
            })
        }
    })

    return {deleteConsumption}
}