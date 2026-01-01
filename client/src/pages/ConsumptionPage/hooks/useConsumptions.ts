import { useQuery } from "@tanstack/react-query";
import { consumptionService } from "../../../service/consumption.service";
import { useEffect, useState } from "react";
import { IConsumptionResponse } from "../../../types/consumption.types";

export function useConsumption() {
    const {data} = useQuery({
        queryKey: ['consumptions'],
        queryFn: () => consumptionService.getConsumptions()
    })

    const [items, setItems] = useState<IConsumptionResponse[] | undefined>(data?.data)

    useEffect(() => {
        setItems(data?.data)
    }, [data?.data])

    return {items, setItems}
}