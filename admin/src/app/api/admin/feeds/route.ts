import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ingestRSSFeed } from '@/lib/rss';

export async function GET() {
  try {
    const feeds = await prisma.rssFeed.findMany({
      include: {
        _count: {
          select: { podcasts: true, syncJobs: true }
        }
      }
    });
    return NextResponse.json({ feeds });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { url } = body;
    
    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Insert or find the feed
    const feed = await prisma.rssFeed.upsert({
      where: { url },
      update: {},
      create: { url, status: 'active' }
    });

    // Create a sync job log
    const syncJob = await prisma.syncJob.create({
      data: {
        feedId: feed.id,
        status: 'running',
      }
    });

    // Trigger Ingestion
    const result = await ingestRSSFeed(url);
    
    if (result.success && result.podcast) {
      // Save podcast and episodes to DB
      const podcast = await prisma.rawPodcast.create({
        data: {
          feedId: feed.id,
          title: result.podcast.title,
          description: result.podcast.description,
          coverUrl: result.podcast.coverUrl,
          author: result.podcast.author,
          episodes: {
            create: result.podcast.episodes.map((ep: any) => ({
              title: ep.title,
              audioUrl: ep.audioUrl,
              publishedDate: ep.publishedDate
            }))
          }
        }
      });

      // Update sync job
      await prisma.syncJob.update({
        where: { id: syncJob.id },
        data: { status: 'success', completedAt: new Date() }
      });
      
      await prisma.rssFeed.update({
        where: { id: feed.id },
        data: { lastSynced: new Date() }
      });

      return NextResponse.json({ success: true, podcast });
    } else {
      await prisma.syncJob.update({
        where: { id: syncJob.id },
        data: { status: 'failed', errorLog: result.error, completedAt: new Date() }
      });
      return NextResponse.json({ error: result.error }, { status: 500 });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
