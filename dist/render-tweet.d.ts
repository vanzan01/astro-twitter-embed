/**
 * Render tweet data as static HTML card
 * Styled to match astro-tweet's appearance
 */
import type { TweetData, TwitterEmbedOptions } from './types.js';
export declare function renderTweet(tweet: TweetData, tweetUrl: string, options?: TwitterEmbedOptions): string;
export declare function renderFallback(tweetUrl: string): string;
//# sourceMappingURL=render-tweet.d.ts.map