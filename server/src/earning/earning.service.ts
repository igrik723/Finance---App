import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma.service";
import { EarningDto } from "./earning.dto";
import { startOfDay, startOfWeek, subMonths, subWeeks } from "date-fns";

@Injectable()

export class EarningService {
    constructor(private prisma: PrismaService) { }
    
    async getAll(userId: string) {
        return this.prisma.earning.findMany({
            where: {
                userId
            }
        })
    }

    async create(dto: EarningDto, userId: string) {
        return this.prisma.earning.create({
            data: {
                ...dto,
                user: {connect: {id: userId}}
            }
        })
    }

    async update(dto: Partial<EarningDto>, userId: string, earningId: string) {
        return this.prisma.earning.update({
            where: {
                userId,
                id: earningId
            }, 
            data: dto
        })
    }

    async deleteEarning(earningId: string) {
        return this.prisma.earning.delete({
            where: {
                id: earningId
            }
        })
    }

    async getByPeriod(userId: string) {
        const now = new Date()
        const startToDay = startOfDay(now)
        const weekAgo = subWeeks(now, 1)
        const monthAgo = subMonths(now, 1)

        const allEarnings = await this.getAll(userId)

        const total = allEarnings.reduce((acc, e) => acc += e.price, 0)

        const today = allEarnings
            .filter((e) => new Date(e.date) >= startToDay)
            .reduce((acc, e) => acc += e.price, 0)
        
        const week = allEarnings
            .filter((e) => new Date(e.date) >= weekAgo)
            .reduce((acc, e) => acc += e.price, 0)
        
        const month = allEarnings
            .filter((e) => new Date(e.date) >= monthAgo)
            .reduce((acc, e) => acc += e.price, 0)
        
        return {
            today,
            total,
            week,
            month
        }
    }
}