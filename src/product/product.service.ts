import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ProductService {
  constructor(private readonly prisma: PrismaService) {}

  async createProduct(data: {
    slug: string;
    price: number;
    translations: {
      locale: 'fa' | 'en';
      title: string;
      description: string;
    }[];
  }) {
    return this.prisma.product.create({
      data: {
        slug: data.slug,
        price: data.price,
        translations: {
          create: data.translations,
        },
      },
      include: {
        translations: true,
      },
    });
  }

  async findAll() {
    return this.prisma.product.findMany({
      include: { translations: true },
    });
  }
}
