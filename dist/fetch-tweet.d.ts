/**
 * Fetch tweet data from Twitter's syndication API
 * Uses the same approach as astro-tweet - no API key required
 */
import type { FetchTweetResult } from './types.js';
/**
 * Extract tweet ID from a Twitter/X URL
 */
export declare function extractTweetId(url: string): string | null;
/**
 * Fetch tweet data from Twitter's syndication API
 */
export declare function fetchTweet(tweetId: string): Promise<FetchTweetResult>;
/**
 * Clear the tweet cache (useful for testing)
 */
export declare function clearTweetCache(): void;
//# sourceMappingURL=fetch-tweet.d.ts.map