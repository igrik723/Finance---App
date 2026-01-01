import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma.service";
import { ConsumptionDto } from "./consumption.dto";
import { startOfDay, subMonths, subWeeks } from "date-fns";

@Injectable()

export class ConsumptionService {
    constructor(private prisma: PrismaService) { }
    
    async getAll(userId: string) {
        return this.prisma.consumption.findMany({
            where: {
                userId
            },
            include: {
                category: true
            }
        })
    }

    async create(dto: ConsumptionDto, userId: string) {
        return this.prisma.consumption.create({
            data: {
                name: dto.name,
                price: dto.price,
                date: new Date(dto.date),
                user: { connect: { id: userId } },
                category: {connect: {id: dto.categoryId}}
            }
        })
    }

    async update(dto: Partial<ConsumptionDto>, categoryId: string ,userId: string) {
        return this.prisma.consumption.update({
            where: {
                userId,
                id: categoryId
            },
            data: dto
        })
    }

    async delete(consumptionId: string) {
        return this.prisma.consumption.delete({
            where: {
                id: consumptionId
            }
        })
    }

    async getByPeriod(userId: string) {
        const now = new Date()
        const startToDay = startOfDay(now)
        const weekAgo = subWeeks(now, 1)
        const monthAgo = subMonths(now, 1)

        const allConsumption = await this.prisma.consumption.findMany({
            where: { userId },
            select: {
                price: true,
                date: true,
                category: {select: {name: true}}
            }
        })

        function sumByCategory(filter: (c: typeof allConsumption[0]) => boolean) {
            const map = new Map<string, number>()

            allConsumption
                .filter(filter)
                .forEach((c) => {
                    const name = c.category.name
                    map.set(name, (map.get(name) || 0) + c.price)
                })
            
            return Array.from(map.entries()).map(([category, total]) => ({
                category, total
            }))
        }

        const total = allConsumption.reduce((acc, c) => acc += c.price, 0)

        const today = allConsumption
            .filter((c) => new Date(c.date) >= startToDay)
            .reduce((acc, c) => acc + c.price, 0)
        
        const week = allConsumption
            .filter((c) => new Date(c.date) >= weekAgo)
            .reduce((acc, c) => acc + c.price, 0)
        
        const month = allConsumption
            .filter((c) => new Date(c.date) >= monthAgo)
            .reduce((acc, c) => acc + c.price, 0)


        return {
            total: {
                total: total,
                byCategory: sumByCategory(() => true)
            },
            
            today: {
                total: today,
                byCategory: sumByCategory(c => new Date(c.date) >= startToDay)
            },

            week: {
                total: week,
                byCategory: sumByCategory(c => new Date(c.date) >= weekAgo)
            },

            month: {
                total: month,
                byCategory: sumByCategory(c => new Date(c.date) >= monthAgo)
            }
        }
    }
}