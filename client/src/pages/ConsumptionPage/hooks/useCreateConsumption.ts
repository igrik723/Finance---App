import { useMutation, useQueryClient } from "@tanstack/react-query"
import { TypeConsumptionFormState } from "../../../types/consumption.types"
import { consumptionService } from "../../../service/consumption.service"

export function useCreateConsumption() {
    const queryClient = useQueryClient()
    const {mutate: createConsumption} = useMutation({
        mutationKey: ['create consumption'],
        mutationFn: (data: TypeConsumptionFormState) => consumptionService.createConsumpion(data),
        onSuccess() {
            queryClient.invalidateQueries({queryKey: ['consumptions']})
        }
    })

    return createConsumption
}