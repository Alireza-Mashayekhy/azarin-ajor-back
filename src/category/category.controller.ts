import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  // Admin: Create category
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Post('admin')
  createCategory(@Body() dto: CreateCategoryDto) {
    return this.categoryService.createCategory(dto);
  }

  // Admin: Update category
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Put('admin/:id')
  updateCategory(@Param('id') id: string, @Body() dto: UpdateCategoryDto) {
    return this.categoryService.updateCategory(parseInt(id), dto);
  }

  // Admin: Delete category
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Delete('admin/:id')
  deleteCategory(@Param('id') id: string) {
    return this.categoryService.deleteCategory(parseInt(id));
  }

  // Admin: Get category by ID
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Get('admin/:id')
  getCategoryById(@Param('id') id: string) {
    return this.categoryService.getCategoryById(parseInt(id));
  }

  // Public: Get all categories
  @Get()
  getCategories(@Query('locale') locale?: string) {
    return this.categoryService.getCategories(locale);
  }

  // Public: Get single category by slug
  @Get(':slug')
  getCategoryBySlug(
    @Param('slug') slug: string,
    @Query('locale') locale?: string,
  ) {
    return this.categoryService.getCategoryBySlug(slug, locale);
  }
}
