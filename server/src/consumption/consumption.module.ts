import { Module } from "@nestjs/common";
import { ConsumptionController } from "./consumption.controller";
import { ConsumptionService } from "./consumption.service";
import { PrismaService } from "src/prisma.service";

@Module({
    controllers: [ConsumptionController],
    providers: [ConsumptionService, PrismaService],
    exports: [ConsumptionService]
})
export class ConsumptionModule {}