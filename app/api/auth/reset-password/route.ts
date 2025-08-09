import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { connectDB } from '../../../../lib/db';
import User from '../../../../models/User';

export async function POST(req: Request) {
	const { email, newPassword } = await req.json();
	await connectDB();

	const hashedPassword = await bcrypt.hash(newPassword, 10);
	await User.updateOne({ email }, { password: hashedPassword });

	return NextResponse.json({ message: 'Password updated' });
}
