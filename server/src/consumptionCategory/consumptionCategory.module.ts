import { Module } from "@nestjs/common";
import { PrismaService } from "src/prisma.service";
import { ConsumptionCategoryService } from "./consumptionCategory.service";
import { ConsumptionCategoryController } from "./consumptionCategory.controller";

@Module({
    controllers: [ConsumptionCategoryController],
    providers: [ConsumptionCategoryService, PrismaService],
    exports: [ConsumptionCategoryService]
})
export class ConsumptionCategoryModule {}