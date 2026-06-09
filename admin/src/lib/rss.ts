import Parser from 'rss-parser';

type CustomFeed = { title: string, description: string, image: { url: string }, author: string };
type CustomItem = { title: string, enclosure: { url: string }, pubDate: string };

const parser = new Parser<CustomFeed, CustomItem>({
  customFields: {
    feed: ['author'],
    item: ['author']
  }
});

export async function ingestRSSFeed(url: string) {
  try {
    const feed = await parser.parseURL(url);
    
    // We would normally save this to MySQL via Prisma here.
    // For now, we will structure the output to match our schema contract.
    const podcast = {
      title: feed.title || 'Unknown Title',
      description: feed.description || '',
      coverUrl: feed.image?.url || feed.itunes?.image || '',
      author: feed.author || feed.itunes?.author || 'Unknown Author',
      episodes: feed.items.map(item => ({
        title: item.title || 'Untitled Episode',
        audioUrl: item.enclosure?.url || '',
        publishedDate: item.pubDate ? new Date(item.pubDate) : new Date(),
      }))
    };

    return { success: true, podcast };
  } catch (error: any) {
    console.error("RSS Parsing Error:", error);
    return { success: false, error: error.message };
  }
}
