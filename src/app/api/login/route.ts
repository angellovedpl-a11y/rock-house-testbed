import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  const user = { id: '123', email };
  const token = jwt.sign({ userId: user.id }, 'mysecretkey');

  const response = NextResponse.json({ token });
  response.cookies.set('session', token, {
    path: '/',
  });

  return response;
}
