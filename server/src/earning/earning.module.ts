import { Module } from "@nestjs/common";
import { PrismaService } from "src/prisma.service";
import { EarningController } from "./earning.controller";
import { EarningService } from "./earning.service";

@Module({
    controllers: [EarningController],
    providers: [EarningService,PrismaService],
    exports: [EarningService]
})

export class EarningModule {}