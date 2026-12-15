import React, { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import {
  CINEMAS,
  GENRES,
  INITIAL_BOOKINGS,
  MOVIES,
} from './data/mockData';
import { Cinema, Movie, ScreenId, TicketBooking, TicketTab } from './types';
import { BottomNav } from './components/BottomNav';
import { StartScreen } from './screens/StartScreen';
import { LoginScreen } from './screens/LoginScreen';
import { SignUpScreen } from './screens/SignUpScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LocationScreen } from './screens/LocationScreen';
import { MoviesScreen } from './screens/MoviesScreen';
import { ReservationScreen } from './screens/ReservationScreen';
import { ChooseSeatsScreen } from './screens/ChooseSeatsScreen';
import { MobileTicketScreen } from './screens/MobileTicketScreen';
import { TicketsDashboardScreen } from './screens/TicketsDashboardScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { PrivacySecurityScreen } from './screens/PrivacySecurityScreen';

const SCREEN_DIRECTORY: { id: ScreenId; label: string; group: string }[] = [
  { id: 'start', label: 'Start Screen', group: 'Onboarding' },
  { id: 'login', label: 'Login', group: 'Onboarding' },
  { id: 'signup', label: 'Sign Up', group: 'Onboarding' },
  { id: 'home', label: 'Home (Discover)', group: 'Main' },
  { id: 'location', label: 'Location', group: 'Main' },
  { id: 'movies', label: 'Movies (Genres)', group: 'Main' },
  { id: 'reservation', label: 'Reservation', group: 'Booking' },
  { id: 'choose-seats', label: 'Choose Seats', group: 'Booking' },
  { id: 'mobile-ticket', label: 'Mobile Ticket', group: 'Booking' },
  { id: 'tickets', label: 'My Tickets', group: 'Main' },
  { id: 'profile', label: 'Profile', group: 'Account' },
  { id: 'notifications', label: 'Notifications', group: 'Account' },
  { id: 'privacy', label: 'Privacy & Security', group: 'Account' },
];

const SCREENS_WITH_BOTTOM_NAV: ScreenId[] = [
  'home',
  'location',
  'movies',
  'tickets',
  'mobile-ticket',
  'profile',
  'notifications',
  'privacy',
];

export function App() {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [selectedCinema, setSelectedCinema] = useState<Cinema>(CINEMAS[0]);
  const [bookingMovie, setBookingMovie] = useState<Movie>(MOVIES[0]);
  const [bookingDate, setBookingDate] = useState('Wed 23');
  const [bookingTime, setBookingTime] = useState('20:55');
  const [bookings, setBookings] = useState<TicketBooking[]>(INITIAL_BOOKINGS);
  const [activeTicketBookingId, setActiveTicketBookingId] = useState(INITIAL_BOOKINGS[0].id);
  const [ticketTab, setTicketTab] = useState<TicketTab>('upcoming');
  const [userName, setUserName] = useState('Alex Morgan');
  const [userHandle, setUserHandle] = useState('alex.morgan0907');

  const handleSelectMovieForBooking = (movie: Movie) => {
    setBookingMovie(movie);
    setScreen('reservation');
  };

  const handleConfirmDateTime = (dateLabel: string, timeLabel: string) => {
    setBookingDate(dateLabel);
    setBookingTime(timeLabel);
    setScreen('choose-seats');
  };

  const handleCompletePayment = (seats: string[], total: number) => {
    const newBooking: TicketBooking = {
      id: `bk-${Date.now()}`,
      movieId: bookingMovie.id,
      movieTitle: bookingMovie.title,
      genresLabel: bookingMovie.genres.join(' • '),
      format: bookingMovie.formats[0] ?? '2D',
      dateLabel: bookingDate,
      timeLabel: bookingTime,
      seats,
      cinemaName: selectedCinema.name,
      totalPrice: total,
      status: 'upcoming',
      posterUrl: bookingMovie.ticketPosterUrl,
      barcodeUrl: '/assets/843f82347da72458.png',
    };
    setBookings((prev) => [newBooking, ...prev]);
    setActiveTicketBookingId(newBooking.id);
    setScreen('mobile-ticket');
  };

  const handleLogin = (email: string) => {
    const handle = email.split('@')[0] || 'alex.morgan0907';
    setUserHandle(handle);
    setScreen('home');
  };

  const handleSignUp = (name: string, email: string) => {
    setUserName(name);
    setUserHandle(email.split('@')[0] || 'member');
    setScreen('home');
  };

  const showBottomNav = SCREENS_WITH_BOTTOM_NAV.includes(screen);

  return (
    <div className="min-h-screen w-full bg-[#0d0e0d] text-[#f7f8f2] flex flex-col lg:flex-row items-center justify-center gap-8 p-0 sm:p-6">
      {/* Desktop Page Directory Sidebar */}
      <aside className="hidden lg:flex w-[260px] flex-col rounded-[24px] border border-white/10 bg-[#171917] p-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <h1 className="text-[18px] font-bold text-[#8dffdf]">FirstShow</h1>
            <p className="text-[11px] text-white/55">13 Interactive Pages</p>
          </div>
          <span className="rounded-full bg-[#8dffdf]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#8dffdf]">
            Web App
          </span>
        </div>

        <nav className="mt-4 space-y-1.5" aria-label="Page directory">
          {SCREEN_DIRECTORY.map((item) => {
            const active = screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScreen(item.id)}
                className={`flex w-full items-center justify-between rounded-[12px] px-3 py-2 text-left text-[13px] transition ${
                  active
                    ? 'bg-[#8dffdf] font-semibold text-[#14271f]'
                    : 'text-white/75 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`text-[10px] ${
                    active ? 'text-[#14271f]/75' : 'text-white/35'
                  }`}
                >
                  {item.group}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile-First App Viewport */}
      <main
        className="relative flex h-screen sm:h-[852px] w-full sm:w-[402px] flex-col overflow-hidden sm:rounded-[48px] sm:border sm:border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        style={{
          background:
            'radial-gradient(circle at 45% 38%, rgba(31, 69, 43, 0.45) 0%, #191816 68%)',
        }}
      >
        <MotionConfig reducedMotion="user">
          <div className="flex-1 overflow-y-auto overflow-x-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={screen}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="min-h-full w-full"
              >
                {screen === 'start' && <StartScreen onNavigate={setScreen} />}
                {screen === 'login' && (
                  <LoginScreen onNavigate={setScreen} onLogin={handleLogin} />
                )}
                {screen === 'signup' && (
                  <SignUpScreen onNavigate={setScreen} onSignUp={handleSignUp} />
                )}
                {screen === 'home' && (
                  <HomeScreen
                    movies={MOVIES}
                    selectedCinemaName={selectedCinema.name}
                    upcomingBooking={bookings.find((b) => b.status === 'upcoming')}
                    onNavigate={setScreen}
                    onSelectMovieForBooking={handleSelectMovieForBooking}
                  />
                )}
                {screen === 'location' && (
                  <LocationScreen
                    cinemas={CINEMAS}
                    selectedCinemaId={selectedCinema.id}
                    onSelectCinema={(cinema) => {
                      setSelectedCinema(cinema);
                      setScreen('home');
                    }}
                  />
                )}
                {screen === 'movies' && (
                  <MoviesScreen
                    genres={GENRES}
                    movies={MOVIES}
                    onSelectMovieForBooking={handleSelectMovieForBooking}
                  />
                )}
                {screen === 'reservation' && (
                  <ReservationScreen
                    movie={bookingMovie}
                    onBack={() => setScreen('home')}
                    onConfirmDateTime={handleConfirmDateTime}
                  />
                )}
                {screen === 'choose-seats' && (
                  <ChooseSeatsScreen
                    movie={bookingMovie}
                    dateLabel={bookingDate}
                    timeLabel={bookingTime}
                    onBack={() => setScreen('reservation')}
                    onCompletePayment={handleCompletePayment}
                  />
                )}
                {screen === 'mobile-ticket' && (
                  <MobileTicketScreen
                    bookings={bookings}
                    selectedBookingId={activeTicketBookingId}
                    onBack={() => setScreen('tickets')}
                  />
                )}
                {screen === 'tickets' && (
                  <TicketsDashboardScreen
                    bookings={bookings}
                    tab={ticketTab}
                    onTabChange={setTicketTab}
                    onViewTicket={(bookingId) => {
                      setActiveTicketBookingId(bookingId);
                      setScreen('mobile-ticket');
                    }}
                  />
                )}
                {screen === 'profile' && (
                  <ProfileScreen
                    userName={userName}
                    userHandle={userHandle}
                    onNavigate={setScreen}
                    onSignOut={() => setScreen('login')}
                  />
                )}
                {screen === 'notifications' && (
                  <NotificationsScreen onBack={() => setScreen('profile')} />
                )}
                {screen === 'privacy' && (
                  <PrivacySecurityScreen onBack={() => setScreen('profile')} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </MotionConfig>

        {showBottomNav && <BottomNav activeScreen={screen} onNavigate={setScreen} />}
      </main>
    </div>
  );
}

export default App;
