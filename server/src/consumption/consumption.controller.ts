import { Body, Controller, Delete, Get, HttpCode, Param, Post, UsePipes, ValidationPipe } from "@nestjs/common";
import { ConsumptionService } from "./consumption.service";
import { Auth } from "src/auth/decorators/auth.decorator";
import { CurrentUser } from "src/auth/decorators/user.decorator";
import { ConsumptionDto } from "./consumption.dto";

@Controller('user/consumptions')
export class ConsumptionController {
    constructor(private readonly consumptionService: ConsumptionService) { }
    
    @Get()
    @Auth()
    async getAll(@CurrentUser('id') userId: string) {
        return this.consumptionService.getAll(userId)
    }

    @Get('period')
    @Auth()
    async getByPeriod(@CurrentUser('id') userId: string) {
        return this.consumptionService.getByPeriod(userId)
    }

    @UsePipes(new ValidationPipe())
    @HttpCode(200)
    @Post()
    @Auth()
    async create(@Body() dto: ConsumptionDto, @CurrentUser('id') userId: string) {
        return this.consumptionService.create(dto, userId)
    }

    @HttpCode(200)
    @Delete(':id')
    @Auth()
    async delete(@Param('id') id: string) {
        return this.consumptionService.delete(id)
    }
}