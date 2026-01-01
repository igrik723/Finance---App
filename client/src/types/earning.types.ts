import { IBase } from "./root.types"

export interface IEarningResponse extends IBase{
    name: string,
    price: number,
    date: string
}

export type TypeEarningFormState = Partial<Omit<IEarningResponse,"id"|"updatedAt">>