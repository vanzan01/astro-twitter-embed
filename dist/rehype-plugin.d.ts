/**
 * Rehype plugin for processing {% twitter URL %} patterns
 * Runs on HTML (after markdown conversion), supports async fetching
 */
import type { Root } from 'hast';
import type { TwitterEmbedOptions } from './types.js';
/**
 * Rehype plugin that transforms {% twitter URL %} into static tweet cards
 */
export declare function rehypeTwitterEmbed(options?: TwitterEmbedOptions): (tree: Root) => Promise<Root>;
//# sourceMappingURL=rehype-plugin.d.ts.map