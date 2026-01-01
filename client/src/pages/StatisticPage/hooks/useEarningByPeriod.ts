import { useQuery } from "@tanstack/react-query";
import { earningService } from "../../../service/earning.service";

export function useEarningByPeriod() {
    const {data: earnData} = useQuery({
        queryKey: ['earningsByPeriod'],
        queryFn: () => earningService.getEarningByPeriod()
    })

    return {earnData}
}