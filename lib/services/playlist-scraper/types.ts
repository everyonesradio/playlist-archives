/**
 * Scraped playlist metadata
 */
export interface ScrapedPlaylistData {
  title: string | null;
  curator: string | null;
  coverImage: string | null;
  gradient: string; // Always generated, never null
}

/**
 * Open Graph metadata extracted from HTML
 */
export interface OpenGraphData {
  title: string | null;
  image: string | null;
  description: string | null;
}

/**
 * Fields read from a JSON-LD block. Shapes come from third-party HTML, so
 * every field is optional.
 */
export interface JsonLdNode {
  byArtist?: { name?: string };
  creator?: { name?: string };
  author?: { name?: string };
  publisher?: { name?: string };
}

/**
 * Fields read while searching embedded state JSON for a playlist owner
 */
export interface OwnerNode {
  owner?: { display_name?: string };
  creator?: { display_name?: string };
  author?: { display_name?: string };
  displayName?: string;
  [key: string]: unknown;
}
