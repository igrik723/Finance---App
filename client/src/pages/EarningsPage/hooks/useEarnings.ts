import { useQuery } from "@tanstack/react-query";
import { earningService } from "../../../service/earning.service";

export function useEarnings() {
    const {data} = useQuery({
        queryKey: ['earnings'],
        queryFn: () => earningService.getEarnings()
    })

    return data
}