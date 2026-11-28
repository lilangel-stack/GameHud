export type GameGenre =
  | 'Action'
  | 'RPG'
  | 'Adventure'
  | 'Strategy'
  | 'Sports'
  | 'Shooter'
  | 'Indie'
  | 'Platformer';

export type Platform = 'PC' | 'PlayStation' | 'Xbox' | 'Nintendo Switch';

export interface Game {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly coverImage: string;
  readonly bannerImage: string;
  readonly genres: readonly GameGenre[];
  readonly platforms: readonly Platform[];
  readonly releaseDate: string; // ISO 8601 (YYYY-MM-DD)
  readonly rating: number;      // 0.0 - 5.0
  readonly isPopular: boolean;
  readonly price: number;       // 0 para Free to Play
}

export type SortOption = 'popularity' | 'rating-desc' | 'title-asc' | 'release-desc';

export interface CatalogFilterState {
  search: string;
  genre: GameGenre | 'All';
  platform: Platform | 'All';
  sortBy: SortOption;
}
