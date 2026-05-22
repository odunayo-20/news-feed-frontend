'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { fetchUserProfile } from '@/app/actions/users';
import { logoutAction } from '@/app/actions/auth';
import { Menu, X } from 'lucide-react';


const Header = () => {
    const pathname = usePathname();
    const [liveTime, setLiveTime] = useState('--:--:-- EST');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Close mobile menu on route changes
    useEffect(() => {
      setIsMobileMenuOpen(false);
    }, [pathname]);
    
    // Fetch user profile to handle auth state in header
    const { data: user } = useQuery({
      queryKey: ['user-profile'],
      queryFn: fetchUserProfile,
      retry: false,
    });
    
    // Live EST Clock
    useEffect(() => {
      const updateClock = () => {
        const nycTime = new Date().toLocaleTimeString('en-US', {
          timeZone: 'America/New_York',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        setLiveTime(`${nycTime} EST`);
      };
      updateClock();
      const interval = setInterval(updateClock, 1000);
      return () => clearInterval(interval);
    }, []);
  
    const handleLogout = async () => {
      await logoutAction();
      window.location.reload();
    };


  return (
    <>
    
       <header className="border-b border-gold-600/50 bg-presidential-800 sticky top-0 z-50 shadow-xl">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-gold-500 rounded-full flex items-center justify-center text-gold-500 font-serif text-lg font-bold bg-presidential-950">
                  ★
                </div>
                <div>
                  <span className="text-2xl font-serif font-bold tracking-tight text-white">
                    king<span className="text-gold-400 font-normal">news</span>
                  </span>
                </div>
              </div>
    
              <nav className="hidden lg:flex space-x-6 text-xs font-mono font-semibold uppercase tracking-wider text-slate-300">
                <Link
                  href="/"
                  className={pathname === '/' ? 'text-gold-400 border-b border-gold-500 pb-1 cursor-default' : 'hover:text-gold-400 transition-colors'}
                >
                  Home
                </Link>
                {user ? (
                  <>
                    <Link
                      href="/feed"
                      className={pathname === '/feed' ? 'text-gold-400 border-b border-gold-500 pb-1 cursor-default' : 'hover:text-gold-400 transition-colors'}
                    >
                      Feed
                    </Link>
                    <Link
                      href="/articles/saved"
                      className={pathname === '/articles/saved' ? 'text-gold-400 border-b border-gold-500 pb-1 cursor-default' : 'hover:text-gold-400 transition-colors'}
                    >
                      Saved Briefings
                    </Link>
                    <Link
                      href="/preferences"
                      className={pathname === '/preferences' ? 'text-gold-400 border-b border-gold-500 pb-1 cursor-default' : 'hover:text-gold-400 transition-colors'}
                    >
                      Preferences
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className={pathname === '/login' ? 'text-gold-400 border-b border-gold-500 pb-1 cursor-default' : 'hover:text-gold-400 transition-colors'}
                    >
                      Login
                    </Link>
                    <Link
                      href="/register"
                      className={pathname === '/register' ? 'text-gold-400 border-b border-gold-500 pb-1 cursor-default' : 'hover:text-gold-400 transition-colors'}
                    >
                      Register
                    </Link>
                  </>
                )}
              </nav>
    
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono text-slate-400 hidden sm:inline-block">
                  {liveTime}
                </span>
                {user ? (
                  <button 
                    onClick={handleLogout}
                    className="px-3 py-1.5 border border-red-500/60 text-red-400 text-xs font-mono font-bold hover:bg-red-500 hover:text-white transition-all rounded-sm"
                  >
                    LOGOUT
                  </button>
                ) : (
                  <Link
                    href="/login"
                    className="px-3 py-1.5 border border-gold-500/60 text-gold-400 text-xs font-mono font-bold hover:bg-gold-500 hover:text-presidential-950 transition-all rounded-sm"
                  >
                    LIVE TERMINAL
                  </Link>
                )}
                {/* Mobile hamburger menu toggle */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="lg:hidden p-1 text-gold-400 hover:text-white transition-colors focus:outline-none"
                  aria-label="Toggle Menu"
                >
                  {isMobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </button>
              </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            {isMobileMenuOpen && (
              <div className="lg:hidden border-t border-gold-600/30 bg-presidential-800 absolute left-0 right-0 top-20 shadow-2xl z-50 animate-in fade-in slide-in-from-top-4 duration-200">
                <nav className="flex flex-col space-y-4 px-6 py-6 text-xs font-mono font-semibold uppercase tracking-wider text-slate-300">
                  <Link
                    href="/"
                    className={pathname === '/' ? 'text-gold-400 border-l-2 border-gold-500 pl-2' : 'hover:text-gold-400 transition-colors pl-2'}
                  >
                    Home
                  </Link>
                  {user ? (
                    <>
                      <Link
                        href="/feed"
                        className={pathname === '/feed' ? 'text-gold-400 border-l-2 border-gold-500 pl-2' : 'hover:text-gold-400 transition-colors pl-2'}
                      >
                        Feed
                      </Link>
                      <Link
                        href="/articles/saved"
                        className={pathname === '/articles/saved' ? 'text-gold-400 border-l-2 border-gold-500 pl-2' : 'hover:text-gold-400 transition-colors pl-2'}
                      >
                        Saved Briefings
                      </Link>
                      <Link
                        href="/preferences"
                        className={pathname === '/preferences' ? 'text-gold-400 border-l-2 border-gold-500 pl-2' : 'hover:text-gold-400 transition-colors pl-2'}
                      >
                        Preferences
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        className={pathname === '/login' ? 'text-gold-400 border-l-2 border-gold-500 pl-2' : 'hover:text-gold-400 transition-colors pl-2'}
                      >
                        Login
                      </Link>
                      <Link
                        href="/register"
                        className={pathname === '/register' ? 'text-gold-400 border-l-2 border-gold-500 pl-2' : 'hover:text-gold-400 transition-colors pl-2'}
                      >
                        Register
                      </Link>
                    </>
                  )}
                </nav>
              </div>
            )}
          </header>
    
    
    </>
  )
}

export default Header