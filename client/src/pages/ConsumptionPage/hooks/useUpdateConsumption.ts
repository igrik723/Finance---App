import { useMutation, useQueryClient } from "@tanstack/react-query";
import { consumptionService } from "../../../service/consumption.service";
import { TypeConsumptionFormState } from "../../../types/consumption.types";

export function useUpdateConsumption() {
    const queryClient = useQueryClient()

    const {mutate: updateConsumptions} = useMutation({
        mutationKey: ['update mutation'],
        mutationFn: ({ id, data }: { id: string, data: TypeConsumptionFormState }) => consumptionService.updateConsumption(id, data),
        onSuccess() {
            queryClient.invalidateQueries({
                queryKey:['consumptions']
            })
        }
    })

    return {updateConsumptions}
}