import mongoose, { Schema, Document } from 'mongoose';

export interface IShopSettings extends Document {
  shopName: string;
  shopPhone: string;
  shopEmail: string;
  shopAddress: string;
  shopLatitude: number;
  shopLongitude: number;
  maxDeliveryDistance: number;
  handlingFee: number;
  freeDeliveryAbove: number;
  manualUpiId?: string;
  manualUpiQrImage?: string;
  isCODAvailable: boolean;
  isRazorpayAvailable: boolean;
  isManualUpiAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ShopSettingsSchema = new Schema<IShopSettings>({
  shopName: { type: String, required: true },
  shopPhone: { type: String, required: true },
  shopEmail: { type: String, required: true },
  shopAddress: { type: String, required: true },
  shopLatitude: { type: Number, required: true },
  shopLongitude: { type: Number, required: true },
  maxDeliveryDistance: { type: Number, required: true, default: 10 },
  handlingFee: { type: Number, default: 0 },
  freeDeliveryAbove: { type: Number, required: true, default: 500 },
  manualUpiId: { type: String },
  manualUpiQrImage: { type: String },
  isCODAvailable: { type: Boolean, default: true },
  isRazorpayAvailable: { type: Boolean, default: false },
  isManualUpiAvailable: { type: Boolean, default: false }
}, {
  timestamps: true
});

export default mongoose.models.ShopSettings || mongoose.model<IShopSettings>('ShopSettings', ShopSettingsSchema);
