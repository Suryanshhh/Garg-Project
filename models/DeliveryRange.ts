import mongoose, { Schema, Document } from 'mongoose';

export interface IDeliveryRange extends Document {
  minDistanceKm: number;
  maxDistanceKm: number;
  deliveryCharge: number;
  isServiceable: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DeliveryRangeSchema = new Schema<IDeliveryRange>({
  minDistanceKm: { type: Number, required: true },
  maxDistanceKm: { type: Number, required: true },
  deliveryCharge: { type: Number, required: true },
  isServiceable: { type: Boolean, default: true },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.models.DeliveryRange || mongoose.model<IDeliveryRange>('DeliveryRange', DeliveryRangeSchema);
