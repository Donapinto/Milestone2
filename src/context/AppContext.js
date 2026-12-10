'use client';
import { createContext, useContext, useState } from 'react';
const AppContext = createContext(null);
export function AppProvider({ children }) { const [role, setRole] = useState('farmer'); const [taluka, setTaluka] = useState('All'); const [service, setService] = useState('All'); return <AppContext.Provider value={{ role, setRole, taluka, setTaluka, service, setService }}>{children}</AppContext.Provider>; }
export function useApp() { const c = useContext(AppContext); if (!c)
    throw new Error('useApp must be used inside AppProvider'); return c; }
