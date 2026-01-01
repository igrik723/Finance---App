export interface IAuthForm {
    accessToken: any
    email: string
    password: string
}

export interface IUser {
    id: number
    name?: string
    email: string
    
}

export interface IAuthResposne {
    accessToken: string
    user: IUser
}               

export type TypeUserForm = Omit<IUser, 'id'> & {password?: string}