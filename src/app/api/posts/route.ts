import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { posts } from '@/lib/dummy-data';
import { Post } from '@/types';

function isAuthenticated(cookieStore: Awaited<ReturnType<typeof cookies>>): boolean {
  return cookieStore.get('admin_session')?.value === 'authenticated';
}

export async function GET() {
  const cookieStore = await cookies();
  const authed = isAuthenticated(cookieStore);

  const result = authed
    ? posts
    : posts.filter(p => p.published);

  return NextResponse.json(
    result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  );
}

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  if (!isAuthenticated(cookieStore)) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const data = await request.json();
    const newPost: Post = {
      id: String(Date.now()),
      title: data.title,
      slug: data.slug,
      date: data.date,
      category: data.category,
      excerpt: data.excerpt,
      content: data.content,
      published: data.published ?? true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    posts.push(newPost);
    return NextResponse.json(newPost, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid data.' }, { status: 400 });
  }
}
