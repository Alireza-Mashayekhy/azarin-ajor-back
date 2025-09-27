import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  // Admin: Create category
  async createCategory(dto: CreateCategoryDto) {
    return this.prisma.blogCategory.create({
      data: {
        slug: dto.slug,
        translations: {
          create: dto.translations,
        },
      },
      include: {
        translations: true,
      },
    });
  }

  // Admin: Update category
  async updateCategory(id: number, dto: UpdateCategoryDto) {
    const category = await this.prisma.blogCategory.findUnique({
      where: { id },
    });
    if (!category) throw new NotFoundException('Category not found');

    // Delete existing translations if new ones provided
    if (dto.translations) {
      await this.prisma.blogCategoryTranslation.deleteMany({
        where: { categoryId: id },
      });
    }

    return this.prisma.blogCategory.update({
      where: { id },
      data: {
        ...(dto.slug && { slug: dto.slug }),
        ...(dto.translations && {
          translations: {
            create: dto.translations,
          },
        }),
      },
      include: {
        translations: true,
      },
    });
  }

  // Admin: Delete category
  async deleteCategory(id: number) {
    const category = await this.prisma.blogCategory.findUnique({
      where: { id },
    });
    if (!category) throw new NotFoundException('Category not found');

    await this.prisma.blogCategory.delete({ where: { id } });
    return { message: 'Category deleted successfully' };
  }

  // Admin: Get single category by ID
  async getCategoryById(id: number) {
    const category = await this.prisma.blogCategory.findUnique({
      where: { id },
      include: {
        translations: true,
      },
    });

    if (!category) throw new NotFoundException('Category not found');
    return category;
  }

  // Public: Get all categories with translations
  async getCategories(locale: string = 'fa') {
    return this.prisma.blogCategory.findMany({
      include: {
        translations: {
          where: { locale },
        },
        _count: {
          select: { posts: true },
        },
      },
      orderBy: { id: 'asc' },
    });
  }

  // Public: Get single category by slug
  async getCategoryBySlug(slug: string, locale: string = 'fa') {
    const category = await this.prisma.blogCategory.findUnique({
      where: { slug },
      include: {
        translations: {
          where: { locale },
        },
        _count: {
          select: { posts: true },
        },
      },
    });

    if (!category) throw new NotFoundException('Category not found');
    return category;
  }
}
