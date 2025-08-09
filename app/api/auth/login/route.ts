import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { connectDB } from '../../../../lib/db';
import User from '../../../../models/User';

const JWT_SECRET = process.env.JWT_SECRET as string;

export async function POST(req: Request) {
	const { email, password } = await req.json();
	await connectDB();

	const user = await User.findOne({ email });
	if (!user) {
		return NextResponse.json(
			{ message: 'Invalid credentials' },
			{ status: 401 }
		);
	}

	const isMatch = await bcrypt.compare(password, user.password);
	if (!isMatch) {
		return NextResponse.json(
			{ message: 'Invalid credentials' },
			{ status: 401 }
		);
	}

	const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
		expiresIn: '1d',
	});

	const res = NextResponse.json({
		id: user._id,
		email: user.email,
		role: user.role,
	});
	res.cookies.set('token', token, {
		httpOnly: true,
		sameSite: 'strict',
		secure: true,
		path: '/',
	});

	return res;
}
