import { Cinema, GenreItem, Movie, TicketBooking } from '../types';

export const MOVIES: Movie[] = [
  {
    id: 'avengers-doomsday',
    title: 'Avengers: Doomsday',
    genres: ['Action', 'Adventure'],
    formats: ['2D', 'IMAX'],
    synopsis:
      "Heroes from three different worlds must unite when they're thrust together to confront a catastrophic danger that could destroy everything they know.",
    posterUrl: '/assets/07608a5850466540.png',
    ticketPosterUrl: '/assets/71bcd4ed0eb6f9eb.png',
    badge: 'IN THE SPOTLIGHT',
    badgeVariant: 'purple',
    status: 'now-showing',
    isImax: true,
    pricePerSeat: 300,
  },
  {
    id: 'narnia-magicians-nephew',
    title: "Narnia: The Magician’s Nephew",
    genres: ['Fantasy', 'Adventure'],
    formats: ['2D', 'IMAX', '3D'],
    synopsis:
      'A young boy and girl stumble upon a magical world in the making, unlocking an ancient secret that will shape the fate of Narnia forever.',
    posterUrl: '/assets/5ff5bfce7650943b.png',
    ticketPosterUrl: '/assets/5ff5bfce7650943b.png',
    badge: 'ON THE WAY',
    badgeVariant: 'warm',
    releaseDate: '12th Feb, 2027',
    status: 'coming-soon',
    isImax: true,
    pricePerSeat: 320,
  },
  {
    id: 'thomas-crown-affair',
    title: 'The Thomas Crown Affair',
    genres: ['Crime', 'Thriller'],
    formats: ['2D', 'IMAX'],
    synopsis:
      'A charismatic billionaire mastermind orchestrates a daring heist, drawing a brilliant investigator into a high-stakes game of cat and mouse.',
    posterUrl: '/assets/522d03c40d665ddc.png',
    ticketPosterUrl: '/assets/522d03c40d665ddc.png',
    badge: 'ON THE WAY',
    badgeVariant: 'silver',
    releaseDate: '12th Feb, 2027',
    status: 'coming-soon',
    isImax: true,
    pricePerSeat: 300,
  },
];

export const CINEMAS: Cinema[] = [
  {
    id: 'west-end',
    name: 'West End Cinema',
    address: 'Leicester Square, London',
    features: ['IMAX', 'Dolby Atmos'],
    distance: '0.8 km',
  },
  {
    id: 'soho',
    name: 'Soho Cinema',
    address: 'Shaftesbury Avenue, London',
    features: ['Recliner seats', '3D'],
    distance: '1.2 km',
  },
  {
    id: 'riverside',
    name: 'Riverside Cinema',
    address: 'South Bank, London',
    features: ['Dolby Atmos', '2D'],
    distance: '2.4 km',
  },
];

export const GENRES: GenreItem[] = [
  { id: 'action', name: 'Action', imageUrl: '/assets/ac5b083d2d6b0ad9.png' },
  { id: 'comedy', name: 'Comedy', imageUrl: '/assets/0159336b4b4c23c3.png' },
  { id: 'sci-fi', name: 'Sci-fi', imageUrl: '/assets/8d5f29f9c52dd52d.png' },
  { id: 'horror', name: 'Horror', imageUrl: '/assets/2d136c0202e49586.png' },
  { id: 'romance', name: 'Romance', imageUrl: '/assets/9548d76787a3b4bd.png' },
  { id: 'animation', name: 'Animation', imageUrl: '/assets/3b1cb7d4743aa0a0.png' },
  { id: 'drama', name: 'Drama', imageUrl: '/assets/f8b2a359cd136cb4.png' },
  { id: 'thriller', name: 'Thriller', imageUrl: '/assets/1a03a5eaf5e18732.png' },
];

export const INITIAL_BOOKINGS: TicketBooking[] = [
  {
    id: 'bk-101',
    movieId: 'avengers-doomsday',
    movieTitle: 'Avengers: Doomsday',
    genresLabel: 'Action • Adventure',
    format: '2D',
    dateLabel: 'Wed 23',
    timeLabel: '20:55',
    seats: ['F5', 'F6'],
    cinemaName: 'West End Cinema',
    totalPrice: 600,
    status: 'upcoming',
    posterUrl: '/assets/71bcd4ed0eb6f9eb.png',
    cardImageUrl: '/assets/07608a5850466540.png',
    barcodeUrl: '/assets/843f82347da72458.png',
  },
  {
    id: 'bk-102',
    movieId: 'dhurandhar-the-revenge',
    movieTitle: 'Dhurandhar The Revenge',
    genresLabel: 'Action • Thriller',
    format: '2D',
    dateLabel: 'Wed 7',
    timeLabel: '14:55',
    seats: ['H5', 'H6'],
    cinemaName: 'West End Cinema',
    totalPrice: 600,
    status: 'past',
    posterUrl: '/assets/past-ticket-banner.png',
    cardImageUrl: '/assets/past-ticket-banner.png',
    rating: 5,
    barcodeUrl: '/assets/843f82347da72458.png',
  },
  {
    id: 'bk-103',
    movieId: 'f1-the-movie',
    movieTitle: 'F1 The Movie',
    genresLabel: 'Action • Racing',
    format: '2D',
    dateLabel: 'Mon 3',
    timeLabel: '16:55',
    seats: ['I15', 'I16'],
    cinemaName: 'West End Cinema',
    totalPrice: 600,
    status: 'cancelled',
    posterUrl: '/assets/cancelled-ticket-banner.png',
    cardImageUrl: '/assets/cancelled-ticket-banner.png',
    barcodeUrl: '/assets/843f82347da72458.png',
  },
];

export const DATES = [
  { id: 'mon-21', day: 'Mon', num: '21' },
  { id: 'tue-22', day: 'Tue', num: '22' },
  { id: 'wed-23', day: 'Wed', num: '23' },
  { id: 'thu-24', day: 'Thu', num: '24' },
  { id: 'fri-25', day: 'Fri', num: '25' },
];

export const SHOWTIMES = ['16:45', '18:35', '20:55', '22:55', '00:30'];

// Seat map rows matching the Figma Choose Seats screen
export const SEAT_ROWS = [
  {
    row: 'A',
    left: ['A1', 'A2', 'A3', 'A4'],
    right: ['A5', 'A6', 'A7'],
    taken: ['A3', 'A7'],
  },
  {
    row: 'B',
    left: ['B1', 'B2', 'B3', 'B4'],
    right: ['B5', 'B6', 'B7'],
    taken: ['B1', 'B3', 'B4', 'B5', 'B6'],
  },
  {
    row: 'C',
    left: ['C1', 'C2', 'C3', 'C4'],
    right: ['C5', 'C6', 'C7'],
    taken: ['C1', 'C2', 'C3', 'C5', 'C7'],
  },
  {
    row: 'D',
    left: ['D1', 'D2', 'D3', 'D4'],
    right: ['D5', 'D6', 'D7'],
    taken: ['D3'],
  },
  {
    row: 'E',
    left: ['E1', 'E2', 'E3', 'E4'],
    right: ['E5', 'E6', 'E7'],
    taken: ['E2', 'E7'],
  },
];

export const BACK_ROW_SEATS = {
  row: 'F',
  seats: ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9'],
  taken: ['F1', 'F2', 'F4', 'F7', 'F8', 'F9'],
};
