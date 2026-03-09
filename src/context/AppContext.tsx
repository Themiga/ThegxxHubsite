import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Script, Executor } from '../types';

interface AppContextType {
  scripts: Script[];
  setScripts: React.Dispatch<React.SetStateAction<Script[]>>;
  executors: Executor[];
  setExecutors: React.Dispatch<React.SetStateAction<Executor[]>>;
  isAdmin: boolean;
  setIsAdmin: React.Dispatch<React.SetStateAction<boolean>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [scripts, setScripts] = useState<Script[]>(() => {
    const saved = localStorage.getItem('thegxx_scripts');
    return saved ? JSON.parse(saved) : [];
  });
  const [executors, setExecutors] = useState<Executor[]>(() => {
    const saved = localStorage.getItem('thegxx_executors');
    return saved ? JSON.parse(saved) : [];
  });
  const [isAdmin, setIsAdmin] = useState(() => {
    const saved = sessionStorage.getItem('thegxx_admin');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('thegxx_scripts', JSON.stringify(scripts));
  }, [scripts]);

  useEffect(() => {
    localStorage.setItem('thegxx_executors', JSON.stringify(executors));
  }, [executors]);

  useEffect(() => {
    sessionStorage.setItem('thegxx_admin', isAdmin.toString());
  }, [isAdmin]);

  return (
    <AppContext.Provider value={{ scripts, setScripts, executors, setExecutors, isAdmin, setIsAdmin }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
}
