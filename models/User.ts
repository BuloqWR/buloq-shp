import { Schema, model, models } from 'mongoose';

const userSchema = new Schema(
	{
		email: { type: String, required: true, unique: true },
		password: { type: String, required: true },
		name: { type: String },
		role: {
			type: String,
			enum: ['director', 'manager', 'cashier', 'customer'],
			default: 'customer', // <-- shu yerda default qiymat qo'yildi
		},
	},
	{ timestamps: true }
);

export default models.User || model('User', userSchema);
