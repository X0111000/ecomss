import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../users/schema/user.schema';
import { Product } from './schema/product.schema';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) {}

  async create(userId: string, dto: CreateProductDto, filepath?: string) {
    try {
      const user = await this.userModel.findById(userId);

      const product = new this.productModel({
        ...dto,
        creatorName: user?.name,
        image: filepath,
      });
      return product.save();
    } catch (e) {
      console.log('something was wrong', e);
    }
  }

  async findAll() {
    return this.productModel.find().exec();
  }

  async findOne(id: string) {
    return this.productModel.findById(id).exec();
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    try {
      const updatedProduct = await this.productModel.findByIdAndUpdate(
        id,
        { $set: updateProductDto },
        { new: true, runValidators: true },
      );
      return updatedProduct;
    } catch (e) {
      console.log('there is error on updating products', e);
    }
  }

  async remove(id: string) {
    try {
      return await this.productModel.findByIdAndDelete(id).exec();
    } catch (e) {
      console.log('error removing product', e);
    }
  }
}
