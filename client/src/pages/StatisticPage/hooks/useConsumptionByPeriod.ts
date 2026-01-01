import { useQuery, useQueryClient } from "@tanstack/react-query";
import { consumptionService } from "../../../service/consumption.service";

export function useConsumptionByPerion() {
    
    const {data: consData } = useQuery({
        queryKey: ['consumptionByPerion'],
        queryFn: () => consumptionService.getConsumptionByPeriod()
    })

    return {consData}
}