import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true }) // Adds createdAt and updatedAt automatically
export class Product {
  @Prop({ required: true })
  creator: string;

  @Prop({ required: true, trim: true }) // 👈 Renamed from productName to match DTO
  name: string;

  @Prop({ trim: true })
  description?: string; // 👈 Renamed from productDescription to match DTO

  @Prop({ required: true, min: 0 })
  price: number;

  @Prop({ required: true, trim: true, index: true }) // 👈 Added index for faster category filtering
  category: string;

  @Prop({ default: 0, min: 0 }) // 👈 Default stock to 0 if not provided
  stock: number;

  @Prop({ unique: true, sparse: true, trim: true }) // 👈 Prevents duplicate SKUs while allowing null/optional
  sku?: string;

  @Prop({ type: [String], default: [] }) // 👈 Renamed from tag to tags (plural) to match DTO
  tags: string[];

  @Prop()
  image?: string; // 👈 Stores the Cloudinary URL string

  @Prop({ default: true }) // 👈 Defaults isActive to true
  isActive: boolean;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
