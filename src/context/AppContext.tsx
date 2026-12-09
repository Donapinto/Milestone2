'use client';
import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Role } from '@/lib/types';

type AppContextValue={role:Role;setRole:(r:Role)=>void;taluka:string;setTaluka:(v:string)=>void;service:string;setService:(v:string)=>void};
const AppContext=createContext<AppContextValue|null>(null);
export function AppProvider({children}:{children:ReactNode}){const [role,setRole]=useState<Role>('farmer');const [taluka,setTaluka]=useState('All');const [service,setService]=useState('All');return <AppContext.Provider value={{role,setRole,taluka,setTaluka,service,setService}}>{children}</AppContext.Provider>}
export function useApp(){const c=useContext(AppContext);if(!c)throw new Error('useApp must be used inside AppProvider');return c}
