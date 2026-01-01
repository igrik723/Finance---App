import { axiosWithAuth } from "../api/interceptors"
import { IConsumptionResponse, TypeConsumptionFormState } from "../types/consumption.types"

class ConsumptionService {
    private BASE_URL = 'user/consumptions'

    async getConsumptions() {
        const response = await axiosWithAuth.get<IConsumptionResponse[]>(this.BASE_URL)
        return response
    }

    async getConsumptionByPeriod() {
        const response = await axiosWithAuth.get(`${this.BASE_URL}/period`).then(res => res.data)
        return response
    }

    async createConsumpion(data: TypeConsumptionFormState) {
        const response = await axiosWithAuth.post(this.BASE_URL, data)
        return response 
    }

    async updateConsumption(id: string, data: TypeConsumptionFormState) {
        const response = await axiosWithAuth.put(`${this.BASE_URL}/${id}`, data)
        return response
    }

    async deleteConsumption(id: string) {
        const response = await axiosWithAuth.delete(`${this.BASE_URL}/${id}`)
    }
}

export const consumptionService = new ConsumptionService()