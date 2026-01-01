import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma.service";
import { ConsumptionCategoryDto } from "./consumptionCategory.dto";

@Injectable()

export class ConsumptionCategoryService{
    constructor(private readonly prisma: PrismaService) { }
    
    async getAllCategories() {
        return this.prisma.consumptionCategory.findMany()
    }

    async createCategory(dto: ConsumptionCategoryDto) {
        return this.prisma.consumptionCategory.create({
            data: {
                ...dto
            }
        })
    }

    async updateCategory(id: string, dto: ConsumptionCategoryDto) {
        return this.prisma.consumptionCategory.update({
            where: {
                id
            },
            data: {
                ...dto
            }
        })
    }

    async deleteCategory(id: string) {
        return this.prisma.consumptionCategory.delete({
            where: {
                id
            }
        })
    }
}

