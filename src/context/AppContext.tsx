import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { INITIAL_CLASS_SCHEDULE, type GymClass } from '../data/siteData';

interface BookingRecord {
  classId: string;
  title: string;
  day: string;
  time: string;
  name: string;
  email: string;
}

interface AppContextValue {
  classes: GymClass[];
  bookedClassIds: string[];
  bookings: BookingRecord[];
  bookClass: (classId: string, name: string, email: string) => { ok: boolean; error?: string };
  favoritePosts: string[];
  toggleFavoritePost: (slug: string) => void;
  favoriteWorkouts: string[];
  toggleFavoriteWorkout: (id: string) => void;
  cookieChoice: 'accepted' | 'declined' | null;
  setCookieChoice: (choice: 'accepted' | 'declined') => void;
  freePassOpen: boolean;
  openFreePass: () => void;
  closeFreePass: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [classes, setClasses] = useState<GymClass[]>(INITIAL_CLASS_SCHEDULE);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [favoritePosts, setFavoritePosts] = useState<string[]>([]);
  const [favoriteWorkouts, setFavoriteWorkouts] = useState<string[]>([]);
  const [cookieChoice, setCookieChoice] = useState<'accepted' | 'declined' | null>(null);
  const [freePassOpen, setFreePassOpen] = useState(false);
  const [hasAutoShownFreePass, setHasAutoShownFreePass] = useState(false);

  const bookClass = useCallback(
    (classId: string, name: string, email: string) => {
      const target = classes.find((c) => c.id === classId);
      if (!target) return { ok: false, error: 'Class not found.' };
      if (target.spotsLeft <= 0) return { ok: false, error: 'This class is currently full.' };
      if (bookings.some((b) => b.classId === classId)) {
        return { ok: false, error: 'You already reserved a spot in this session.' };
      }

      setClasses((prev) =>
        prev.map((c) => (c.id === classId ? { ...c, spotsLeft: Math.max(0, c.spotsLeft - 1) } : c))
      );
      setBookings((prev) => [
        ...prev,
        { classId, title: target.title, day: target.day, time: target.time, name, email },
      ]);
      return { ok: true };
    },
    [classes, bookings]
  );

  const toggleFavoritePost = useCallback((slug: string) => {
    setFavoritePosts((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  }, []);

  const toggleFavoriteWorkout = useCallback((id: string) => {
    setFavoriteWorkouts((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const openFreePass = useCallback(() => {
    setHasAutoShownFreePass(true);
    setFreePassOpen(true);
  }, []);

  const closeFreePass = useCallback(() => {
    setFreePassOpen(false);
  }, []);

  // Trigger free 7-day trial modal once per session after 20s or ~40% scroll
  useEffect(() => {
    if (hasAutoShownFreePass) return;

    const blockedPaths = ['/schedule', '/free-trial', '/tools', '/contact', '/legal'];
    const isBlockedContext = () =>
      Boolean(document.querySelector('[role="dialog"]')) ||
      blockedPaths.some((p) => window.location.pathname.startsWith(p));

    const timer = window.setTimeout(() => {
      if (isBlockedContext()) return;
      setHasAutoShownFreePass(true);
      setFreePassOpen(true);
    }, 20000);

    const handleScroll = () => {
      if (isBlockedContext()) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const ratio = window.scrollY / docHeight;
      if (ratio >= 0.4) {
        setHasAutoShownFreePass(true);
        setFreePassOpen(true);
        window.removeEventListener('scroll', handleScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasAutoShownFreePass]);

  return (
    <AppContext.Provider
      value={{
        classes,
        bookedClassIds: bookings.map((b) => b.classId),
        bookings,
        bookClass,
        favoritePosts,
        toggleFavoritePost,
        favoriteWorkouts,
        toggleFavoriteWorkout,
        cookieChoice,
        setCookieChoice,
        freePassOpen,
        openFreePass,
        closeFreePass,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used inside AppProvider');
  return ctx;
}
