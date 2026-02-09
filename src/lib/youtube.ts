export interface YouTubeStats {
    subscribers: number;
    views: number;
    videos: number;
}

export async function getYouTubeStats(apiKey: string, channelId: string): Promise<YouTubeStats | null> {
    try {
        const response = await fetch(
            `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${channelId}&key=${apiKey}`,
            { next: { revalidate: 86400 } } // Revalidate every 24 hours (86400 seconds)
        );

        if (!response.ok) {
            throw new Error(`YouTube API error: ${response.statusText}`);
        }

        const data = await response.json();

        if (!data.items || data.items.length === 0) {
            return null;
        }

        const { subscriberCount, viewCount, videoCount } = data.items[0].statistics;

        return {
            subscribers: parseInt(subscriberCount),
            views: parseInt(viewCount),
            videos: parseInt(videoCount),
        };
    } catch (error) {
        console.error("Error fetching YouTube stats:", error);
        return null;
    }
}

function formatCount(count: number): string {
    if (count >= 1000000) {
        return (count / 1000000).toFixed(1) + "M+";
    }
    if (count >= 1000) {
        return (count / 1000).toFixed(1) + "K+";
    }
    return count.toString() + "+";
}
