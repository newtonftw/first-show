export type ScreenId =
  | 'start'
  | 'login'
  | 'signup'
  | 'home'
  | 'location'
  | 'movies'
  | 'reservation'
  | 'choose-seats'
  | 'mobile-ticket'
  | 'tickets'
  | 'profile'
  | 'notifications'
  | 'privacy';

export type HomeTab = 'now-showing' | 'coming-soon' | 'imax';
export type TicketTab = 'upcoming' | 'past' | 'cancelled';

export interface Movie {
  id: string;
  title: string;
  genres: string[];
  formats: string[];
  synopsis: string;
  posterUrl: string;
  ticketPosterUrl: string;
  badge: string;
  badgeVariant: 'purple' | 'warm' | 'silver';
  releaseDate?: string;
  status: 'now-showing' | 'coming-soon';
  isImax: boolean;
  pricePerSeat: number;
}

export interface Cinema {
  id: string;
  name: string;
  address: string;
  features: string[];
  distance: string;
}

export interface GenreItem {
  id: string;
  name: string;
  imageUrl: string;
}

export interface TicketBooking {
  id: string;
  movieId: string;
  movieTitle: string;
  genresLabel: string;
  format: string;
  dateLabel: string;
  timeLabel: string;
  seats: string[];
  cinemaName: string;
  totalPrice: number;
  status: 'upcoming' | 'past' | 'cancelled';
  posterUrl: string;
  cardImageUrl?: string;
  rating?: number;
  barcodeUrl: string;
}
