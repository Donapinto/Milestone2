import './globals.css';
import { AppProvider } from '@/context/AppContext';
import Nav from '@/components/Nav';
export const metadata = { title: 'AgriLink — Rural Pune Agriculture Network', description: 'Aggregate demand and connect farmers with agricultural service providers' };
export default function RootLayout({ children }) { return <html lang="en"><body><AppProvider><Nav /><main className="mx-auto min-h-[calc(100vh-72px)] max-w-6xl px-4 py-6 md:px-6">{children}</main></AppProvider></body></html>; }
