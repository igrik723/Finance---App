import { axiosClassic, axiosWithAuth } from "../api/interceptors"
import { IConsumptionCategoryResponse, TypeConsumptionCategoryFormState } from "../types/consumptionCategories.types"

class ConsumptionCategoryService {
    private BASE_URL = 'categories'

    async getCategories() {
        const response = await axiosWithAuth.get<IConsumptionCategoryResponse[]>(this.BASE_URL)
        return response 
    }

    async createConsumptionCategory(data: TypeConsumptionCategoryFormState) {
        const response = await axiosWithAuth.post(this.BASE_URL, data)
        return response
    }

    async updateConsumptionCategory(id: string, data: TypeConsumptionCategoryFormState) {
        const response = await axiosWithAuth.put(`${this.BASE_URL}/${id}`, data)
        return response
    }

    async deleteConsumptionCategory(id: string) {
        const response = await axiosWithAuth.delete(`${this.BASE_URL}/${id}`)
    }
}

export const consumptionCategoryService = new ConsumptionCategoryService()