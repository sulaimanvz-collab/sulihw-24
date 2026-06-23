export interface Show {
  id: number;
  name: string;
}

export interface SearchShowItem {
  score: number;
  show: Show;
}

export interface ShowDetails {
  id: number;
  name: string;
  language: string;
  status: string;
  premiered: string;
  summary: string;

  image: {
    medium: string;
    original: string;
  } | null;

  rating: {
    average: number | null;
  };
}
