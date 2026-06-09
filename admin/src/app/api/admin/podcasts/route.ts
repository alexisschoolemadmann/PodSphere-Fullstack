import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    // Export raw podcasts and episodes to Editor System
    const podcasts = await prisma.rawPodcast.findMany({
      include: {
        episodes: true
      }
    });
    return NextResponse.json({ podcasts });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
