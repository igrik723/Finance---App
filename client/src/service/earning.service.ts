import { axiosWithAuth } from "../api/interceptors"
import { IEarningResponse, TypeEarningFormState } from "../types/earning.types"

class EarningService {
    private BASE_URL = 'user/earnings'

    async getEarnings() {
        const response = await axiosWithAuth.get<IEarningResponse[]>(this.BASE_URL)
        return response
    }

    async getEarningByPeriod() {
        const response = await axiosWithAuth.get(`${this.BASE_URL}/period`).then(res => res.data)
        return response
    }

    async createEarning(data: TypeEarningFormState) {
        const response = await axiosWithAuth.post(this.BASE_URL, data)
        return response
    }

    async deleteEarning(id: string) {
        const response = await axiosWithAuth.delete(`${this.BASE_URL}:${id}`)
    }
}

export const earningService = new EarningService()
