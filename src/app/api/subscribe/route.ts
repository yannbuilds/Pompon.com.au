import { NextRequest, NextResponse } from 'next/server';

// In-memory store for now — will be replaced with Supabase
const subscribers: Set<string> = new Set();

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email is required.' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    if (subscribers.has(email.toLowerCase())) {
      return NextResponse.json({ error: 'This email is already subscribed.' }, { status: 409 });
    }

    subscribers.add(email.toLowerCase());

    return NextResponse.json({ message: 'Subscribed successfully.' }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}
