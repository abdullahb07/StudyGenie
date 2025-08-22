'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { localStorage } from '@/lib/utils';

// App State Types
interface User {
  id: string;
  name: string;
  email: string;
  level: number;
  xp: number;
  avatar?: string;
  studyStreak: number;
}

interface StudySession {
  id: string;
  subject: string;
  duration: number; // in minutes
  date: Date;
  type: 'reading' | 'quiz' | 'practice' | 'review';
}

interface AppState {
  user: User | null;
  studySessions: StudySession[];
  theme: 'light' | 'dark';
  isOnline: boolean;
  lastSyncedAt: Date | null;
}

// Action Types
type AppAction = 
  | { type: 'SET_USER'; payload: User }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'ADD_STUDY_SESSION'; payload: StudySession }
  | { type: 'SET_THEME'; payload: 'light' | 'dark' }
  | { type: 'SET_ONLINE_STATUS'; payload: boolean }
  | { type: 'SET_LAST_SYNCED'; payload: Date }
  | { type: 'RESET_APP' };

// Initial State
const initialState: AppState = {
  user: null,
  studySessions: [],
  theme: 'light',
  isOnline: true,
  lastSyncedAt: null,
};

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'UPDATE_USER':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      };
    
    case 'ADD_STUDY_SESSION':
      return {
        ...state,
        studySessions: [...state.studySessions, action.payload],
      };
    
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    
    case 'SET_ONLINE_STATUS':
      return { ...state, isOnline: action.payload };
    
    case 'SET_LAST_SYNCED':
      return { ...state, lastSyncedAt: action.payload };
    
    case 'RESET_APP':
      return initialState;
    
    default:
      return state;
  }
}

// Context
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  actions: {
    setUser: (user: User) => void;
    updateUser: (updates: Partial<User>) => void;
    addStudySession: (session: Omit<StudySession, 'id'>) => void;
    setTheme: (theme: 'light' | 'dark') => void;
    signOut: () => void;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

// Provider Component
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.get<User | null>('user', null);
    const savedSessions = localStorage.get<StudySession[]>('studySessions', []);
    const savedTheme = localStorage.get<'light' | 'dark'>('theme', 'light');

    if (savedUser) {
      dispatch({ type: 'SET_USER', payload: savedUser });
    }
    
    if (savedSessions.length > 0) {
      savedSessions.forEach(session => {
        dispatch({ type: 'ADD_STUDY_SESSION', payload: { ...session, date: new Date(session.date) } });
      });
    }
    
    dispatch({ type: 'SET_THEME', payload: savedTheme });
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    if (state.user) {
      localStorage.set('user', state.user);
    }
  }, [state.user]);

  useEffect(() => {
    localStorage.set('studySessions', state.studySessions);
  }, [state.studySessions]);

  useEffect(() => {
    localStorage.set('theme', state.theme);
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  // Monitor online status
  useEffect(() => {
    const updateOnlineStatus = () => {
      dispatch({ type: 'SET_ONLINE_STATUS', payload: navigator.onLine });
    };

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    updateOnlineStatus();

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);

  // Action creators
  const actions = {
    setUser: (user: User) => dispatch({ type: 'SET_USER', payload: user }),
    updateUser: (updates: Partial<User>) => dispatch({ type: 'UPDATE_USER', payload: updates }),
    addStudySession: (session: Omit<StudySession, 'id'>) => {
      const fullSession: StudySession = {
        ...session,
        id: Math.random().toString(36).substring(2, 9),
      };
      dispatch({ type: 'ADD_STUDY_SESSION', payload: fullSession });
    },
    setTheme: (theme: 'light' | 'dark') => dispatch({ type: 'SET_THEME', payload: theme }),
    signOut: () => {
      localStorage.remove('user');
      localStorage.remove('studySessions');
      dispatch({ type: 'RESET_APP' });
    },
  };

  return (
    <AppContext.Provider value={{ state, dispatch, actions }}>
      {children}
    </AppContext.Provider>
  );
};
