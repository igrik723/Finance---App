import { useQueries, useQuery } from "@tanstack/react-query";
import { consumptionCategoryService } from "../../../service/consumptionCategory.service";

export function useConsumptionCategories() {
    const {data} = useQuery({
        queryKey: ['consumption category'],
        queryFn: () => consumptionCategoryService.getCategories()
    })

    return data
}