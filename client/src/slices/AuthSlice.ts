import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { authService } from "../service/auth.service"



interface AuthState {
    isAuth : boolean | null
}

const initialState: AuthState = {
    isAuth: null
}

export const AuthSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setAuth(state, action: PayloadAction<boolean>) {
            state.isAuth = action.payload
        }
    }
})

export const { setAuth } = AuthSlice.actions
export default AuthSlice.reducer



