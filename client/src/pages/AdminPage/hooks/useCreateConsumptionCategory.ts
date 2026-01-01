import { useMutation, useQueryClient } from "@tanstack/react-query";
import { consumptionService } from "../../../service/consumption.service";
import { consumptionCategoryService } from "../../../service/consumptionCategory.service";
import { TypeConsumptionCategoryFormState } from "../../../types/consumptionCategories.types";

export function useCreateConsumptionCategory() {
    const queryClient = useQueryClient()

    const {mutate: createConsumptionCategory} = useMutation({
        mutationKey: ['create consumption category'],
        mutationFn: (data: TypeConsumptionCategoryFormState) => consumptionCategoryService.createConsumptionCategory(data),
        onSuccess() {
            queryClient.invalidateQueries({queryKey: ['consumption category']})
        }
    })

    return createConsumptionCategory
}