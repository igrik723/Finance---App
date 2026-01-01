import { Body, Controller, Delete, Get, HttpCode, Param, Post, UsePipes, ValidationPipe } from "@nestjs/common";
import { EarningService } from "./earning.service";
import { CurrentUser } from "src/auth/decorators/user.decorator";
import { Auth } from "src/auth/decorators/auth.decorator";
import { EarningDto } from "./earning.dto";

@Controller('user/earnings')

export class EarningController{
    constructor(private readonly earningsService: EarningService) { }
    
    @Get()
    @Auth()
    async getAll(@CurrentUser('id') userId: string) {
        return this.earningsService.getAll(userId)
    }

    @Get('period')
    @Auth()
    async getByPeriod(@CurrentUser('id') userId: string) {
        return this.earningsService.getByPeriod(userId)
    }

    @UsePipes(new ValidationPipe())
    @HttpCode(200)
    @Post()
    @Auth()
    async create(@Body() dto: EarningDto, @CurrentUser('id') userId: string) {
        return this.earningsService.create(dto, userId, )
    }

    @HttpCode(200)
    @Delete(':id')
    @Auth()
    async delete(@Param('id') id: string) {
        return this.earningsService.deleteEarning(id)
    }
}