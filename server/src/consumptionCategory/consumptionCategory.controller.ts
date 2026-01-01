import { Body, Controller,  Delete, Get, HttpCode, Param, Post, Put, UsePipes, ValidationPipe } from "@nestjs/common";
import { ConsumptionCategoryService } from "./consumptionCategory.service";
import { Auth } from "src/auth/decorators/auth.decorator";
import { ConsumptionCategoryDto } from "./consumptionCategory.dto";

@Controller('categories')
export class ConsumptionCategoryController {
    constructor(private readonly categoriesService: ConsumptionCategoryService) {}

    @Get()
    @Auth()
    async getAll() {
        return this.categoriesService.getAllCategories()
    }

    @UsePipes(new ValidationPipe())
    @HttpCode(200)
    @Post()
    @Auth()
    async create(@Body() dto: ConsumptionCategoryDto) {
        return this.categoriesService.createCategory(dto)
    }

    @UsePipes(new ValidationPipe())
    @HttpCode(200)
    @Put(':id')
    @Auth()
    async update(
        @Body() dto: ConsumptionCategoryDto,
        @Param('id') id: string
    ) {
        return this.categoriesService.updateCategory(id, dto)
    }

    @HttpCode(200)
    @Delete(':id')
    @Auth()
    async delete(@Param('id') id: string) {
        return this.categoriesService.deleteCategory(id)
    }
}
