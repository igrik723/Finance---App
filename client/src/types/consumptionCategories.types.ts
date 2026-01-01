import { IBase } from "./root.types";

export interface IConsumptionCategoryResponse extends IBase {
    name: string
}

export type TypeConsumptionCategoryFormState = Partial<Omit<IConsumptionCategoryResponse, 'id'|'updatedAt'>>