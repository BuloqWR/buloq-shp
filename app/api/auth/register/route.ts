import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { connectDB } from '../../../../lib/db';
import User from '../../../../models/User';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
	try {
		const { email, password, name } = await req.json();

		// Ma'lumotlarni tekshirish
		if (!email || !password) {
			return NextResponse.json(
				{ message: 'Email va parol kiritilishi shart' },
				{ status: 400 }
			);
		}

		// Email formatini tekshirish
		if (!emailRegex.test(email)) {
			return NextResponse.json(
				{ message: "Noto'g'ri email formati" },
				{ status: 400 }
			);
		}

		// Bazaga ulanish
		await connectDB();

		// Email allaqachon mavjudligini tekshirish
		const existing = await User.findOne({ email });
		if (existing) {
			return NextResponse.json(
				{
					message:
						'Bu email bilan ro‘yxatdan o‘tgan foydalanuvchi mavjud',
				},
				{ status: 400 }
			);
		}

		// Parolni hash qilish
		const hashedPassword = await bcrypt.hash(password, 10);

		// Foydalanuvchini yaratish
		const user = await User.create({
			email,
			password: hashedPassword,
			name,
		});

		return NextResponse.json({
			id: user._id,
			email: user.email,
			name: user.name,
			role: 'customer',
			message: "Ro'yxatdan o'tish muvaffaqiyatli amalga oshirildi",
		});
	} catch (error) {
		console.error("Ro'yxatdan o'tishda xatolik:", error);
		return NextResponse.json(
			{ message: 'Serverda xatolik yuz berdi' },
			{ status: 500 }
		);
	}
}
