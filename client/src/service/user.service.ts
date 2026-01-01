import { axiosWithAuth } from "../api/interceptors"
import { IUser, TypeUserForm } from "../types/auth.types"

interface IProfileResposne {
    user: IUser
}

class UserService {
    private BASE_URL = 'user/profile'

    async getProfile() {
        const response = await axiosWithAuth.get<IProfileResposne>(this.BASE_URL)
        return response.data
    }

    async updateProfile(data: TypeUserForm) {
        const response = await axiosWithAuth.put(this.BASE_URL, data)
        return response.data
    }

}

export const userService = new UserService()