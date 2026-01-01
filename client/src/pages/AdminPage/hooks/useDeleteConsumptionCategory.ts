import { useMutation, useQueryClient } from "@tanstack/react-query";
import { consumptionCategoryService } from "../../../service/consumptionCategory.service";

export function useDeleteConsumptionCategory() {
    const queryClient = useQueryClient()
    const {mutate: deleteConsumptionCategory} = useMutation({
        mutationKey: ['delete consumption category'],
        mutationFn: (id: string) => consumptionCategoryService.deleteConsumptionCategory(id),
        onSuccess() {
            queryClient.invalidateQueries(
                { queryKey: ['consumption category'] }
            )
        }
    })

    return deleteConsumptionCategory
}