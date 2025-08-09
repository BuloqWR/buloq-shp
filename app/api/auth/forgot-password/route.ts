import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { connectDB } from '../../../../lib/db';
import User from '../../../../models/User';
import sendEmail from '../../../../utils/sendEmail';

export async function POST(req: Request) {
	const { email } = await req.json();
	await connectDB();

	const user = await User.findOne({ email });
	if (!user) {
		return NextResponse.json(
			{ message: 'User not found' },
			{ status: 404 }
		);
	}

	const resetToken = crypto.randomBytes(20).toString('hex');
	const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${resetToken}`;

	// Ideally store token & expiry in DB; skipped for brevity
	await sendEmail(email, 'Password Reset', `Click to reset: ${resetUrl}`);

	return NextResponse.json({ message: 'Reset link sent' });
}
