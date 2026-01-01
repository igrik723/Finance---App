import { IBase } from "./root.types";

export interface IConsumptionResponse extends IBase {
    name: string
    price: number
    date: string
    categoryId: string,
    category: {
        id: string,
        name: string,
        createdAt: string;
        updatedAt: string
    }
}

export type TypeConsumptionFormState = Partial<Omit<IConsumptionResponse,'id'|'updatedAt'>>