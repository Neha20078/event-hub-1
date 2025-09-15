import React, { useState, createContext, useContext } from 'react';
import { Navigation } from './components/navigation';
import { Dashboard } from './components/dashboard';
import { AuthModal } from './components/auth-modal';
import { EventCreationModal } from './components/event-creation-modal';
import { EventDetailModal } from './components/event-detail-modal';
import { CalendarView } from './components/calendar-view';
import { ProfileSettings } from './components/profile-settings';
import { EventList } from './components/event-list';

// Types
export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  rsvpLimit: number;
  rsvpCount: number;
  imageUrl?: string;
  createdBy: string;
  attendees: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  communityName: string;
  notificationPreferences: {
    email: boolean;
    push: boolean;
  };
}

// Context
interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  events: Event[];
  setEvents: (events: Event[]) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  selectedEvent: Event | null;
  setSelectedEvent: (event: Event | null) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isEventCreationOpen: boolean;
  setIsEventCreationOpen: (open: boolean) => void;
  isEventDetailOpen: boolean;
  setIsEventDetailOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

// Start with no events - clean slate
const initialEvents: Event[] = [];

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isEventCreationOpen, setIsEventCreationOpen] = useState(false);
  const [isEventDetailOpen, setIsEventDetailOpen] = useState(false);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'events':
        return <EventList />;
      case 'calendar':
        return <CalendarView />;
      case 'profile':
        return <ProfileSettings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      events,
      setEvents,
      currentView,
      setCurrentView,
      selectedEvent,
      setSelectedEvent,
      isAuthModalOpen,
      setIsAuthModalOpen,
      isEventCreationOpen,
      setIsEventCreationOpen,
      isEventDetailOpen,
      setIsEventDetailOpen
    }}>
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="pt-16">
          {renderCurrentView()}
        </main>
        
        {/* Modals */}
        <AuthModal />
        <EventCreationModal />
        <EventDetailModal />
      </div>
    </AppContext.Provider>
  );
}