import mongoose, { Schema, Document } from 'mongoose';
import { IAddress } from './User';
import { ICartItem } from './Cart';

export interface IOrder extends Document {
  orderNumber: string;
  userId: mongoose.Types.ObjectId;
  customerDetails: {
    name: string;
    email: string;
    phone: string;
  };
  items: ICartItem[];
  subtotal: number;
  couponCode?: string;
  couponDiscount: number;
  deliveryCharge: number;
  handlingFee: number;
  finalAmount: number;
  paymentMethod: 'razorpay' | 'cod' | 'manual_upi';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  manualUpiTransactionId?: string;
  manualUpiScreenshot?: string;
  orderStatus: 'placed' | 'confirmed' | 'packed' | 'out_for_delivery' | 'delivered' | 'cancelled';
  deliveryAddress: IAddress;
  distanceFromShop?: number;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>({
  orderNumber: { type: String, required: true, unique: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  customerDetails: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true }
  },
  items: [{
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    variantId: { type: Schema.Types.ObjectId },
    quantity: { type: Number, required: true },
    priceAtTime: { type: Number, required: true }
  }],
  subtotal: { type: Number, required: true },
  couponCode: { type: String },
  couponDiscount: { type: Number, default: 0 },
  deliveryCharge: { type: Number, required: true },
  handlingFee: { type: Number, default: 0 },
  finalAmount: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['razorpay', 'cod', 'manual_upi'], required: true },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
  razorpayOrderId: { type: String },
  razorpayPaymentId: { type: String },
  manualUpiTransactionId: { type: String },
  manualUpiScreenshot: { type: String },
  orderStatus: { 
    type: String, 
    enum: ['placed', 'confirmed', 'packed', 'out_for_delivery', 'delivered', 'cancelled'], 
    default: 'placed' 
  },
  deliveryAddress: { type: Schema.Types.Mixed, required: true },
  distanceFromShop: { type: Number }
}, {
  timestamps: true
});

export default mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
