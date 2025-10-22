export enum ArtStyle {
  VIBRANT_FUTURISM = 'VIBRANT_FUTURISM',
  DREAMY_WATERCOLOR = 'DREAMY_WATERCOLOR',
  NEO_MINIMALISM = 'NEO_MINIMALISM',
  CYBERPUNK_GLOW = 'CYBERPUNK_GLOW',
  ETHEREAL_FANTASY = 'ETHEREAL_FANTASY',
  SURREAL_ABSTRACTION = 'SURREAL_ABSTRACTION',
}

export enum ColorPalette {
  SUNSET_VIBES = 'SUNSET_VIBES',
  OCEANIC_BLUES = 'OCEANIC_BLUES',
  FOREST_GREENS = 'FOREST_GREENS',
  NEON_NIGHTS = 'NEON_NIGHTS',
  PASTEL_DREAMS = 'PASTEL_DREAMS',
  MONOCHROME_ELEGANCE = 'MONOCHROME_ELEGANCE',
}

export interface NftData {
  id: string;
  imageUrl: string;
  prompt: string;
  moodId: string;
  moodName: string;
  tokenId: string;
  createdAt: string;
  creatorAddress: string;
}

export interface MarketplaceNftData extends NftData {
  price: number;
  sellerAddress: string;
}

export type Page = 'HOME' | 'CHAT' | 'GALLERY' | 'MARKETPLACE' | 'PROFILE' | 'FUSION';