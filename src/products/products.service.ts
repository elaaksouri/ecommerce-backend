import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './schemas/product.schema';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) {}

  create(dto: CreateProductDto) {
    return this.productModel.create(dto);
  }

  findAll() {
    return this.productModel.find().exec();
  }

  async findOne(id: string) {
    this.checkId(id);
    const product = await this.productModel.findById(id).exec();
    if (!product) throw new NotFoundException('Produit introuvable');
    return product;
  }

  async update(id: string, dto: UpdateProductDto) {
    this.checkId(id);
    const product = await this.productModel
      .findByIdAndUpdate(id, dto, { returnDocument: 'after', runValidators: true })
      .exec();
    if (!product) throw new NotFoundException('Produit introuvable');
    return product;
  }

  async remove(id: string) {
    this.checkId(id);
    const product = await this.productModel.findByIdAndDelete(id).exec();
    if (!product) throw new NotFoundException('Produit introuvable');
    return { message: 'Produit supprimé' };
  }

  // vérifie que l'id a la forme d'un id MongoDB
  private checkId(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('Id invalide');
  }
}
