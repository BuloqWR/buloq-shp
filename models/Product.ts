import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
	sku: string;
	name: string;
	barcode?: string;
	price: number;
	cost?: number;
	quantity: number;
	category?: string;
	storeId?: string;
}

const ProductSchema = new Schema<IProduct>({
	sku: { type: String, required: true },
	name: { type: String, required: true },
	barcode: { type: String },
	price: { type: Number, required: true },
	cost: { type: Number, default: 0 },
	quantity: { type: Number, default: 0 },
	category: { type: String },
	storeId: { type: String },
});

export default mongoose.models.Product ||
	mongoose.model<IProduct>('Product', ProductSchema);
