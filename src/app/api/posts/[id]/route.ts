import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { posts } from '@/lib/dummy-data';

async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get('admin_session')?.value === 'authenticated';
}

interface Props {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: Props) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const { id } = await params;
  const index = posts.findIndex(p => p.id === id);
  if (index === -1) {
    return NextResponse.json({ error: 'Post not found.' }, { status: 404 });
  }

  try {
    const data = await request.json();
    posts[index] = {
      ...posts[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    return NextResponse.json(posts[index]);
  } catch {
    return NextResponse.json({ error: 'Invalid data.' }, { status: 400 });
  }
}

export async function DELETE(_request: NextRequest, { params }: Props) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const { id } = await params;
  const index = posts.findIndex(p => p.id === id);
  if (index === -1) {
    return NextResponse.json({ error: 'Post not found.' }, { status: 404 });
  }

  posts.splice(index, 1);
  return NextResponse.json({ success: true });
}
