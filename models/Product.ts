import mongoose, { Schema, Document } from 'mongoose';

export interface IVariant {
  variantName: string;
  unit: string;
  price: number;
  discountPrice?: number;
  stock: number;
  sku?: string;
  isAvailable: boolean;
}

export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  brand: mongoose.Types.ObjectId;
  category: mongoose.Types.ObjectId;
  images: string[];
  variants: IVariant[];
  price: number;
  discountPrice?: number;
  stock: number;
  unit: string;
  isAvailable: boolean;
  isFeatured: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const VariantSchema = new Schema<IVariant>({
  variantName: { type: String, required: true },
  unit: { type: String, required: true },
  price: { type: Number, required: true },
  discountPrice: { type: Number },
  stock: { type: Number, required: true, default: 0 },
  sku: { type: String },
  isAvailable: { type: Boolean, default: true }
});

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  brand: { type: Schema.Types.ObjectId, ref: 'Brand' },
  category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  images: [{ type: String }],
  variants: [VariantSchema],
  price: { type: Number, required: true },
  discountPrice: { type: Number },
  stock: { type: Number, required: true, default: 0 },
  unit: { type: String, required: true },
  isAvailable: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  tags: [{ type: String }]
}, {
  timestamps: true
});

export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
