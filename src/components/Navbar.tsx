'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Home, PlusSquare, LogIn, LogOut, User } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUserEmail(session?.user?.email ?? null);
      setLoading(false);
    });

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <svg viewBox="0 0 32 32" className="h-8 w-8 text-rose-500 fill-rose-500 group-hover:text-rose-600 transition-colors">
              <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.96 3.396l.01.415.001.228c0 4.062-2.877 6.478-6.357 6.478-2.224 0-4.556-1.258-6.709-3.386l-.257-.26-.172-.179h-.011l-.176.185c-2.044 2.1-4.267 3.42-6.414 3.625l-.28.018-.287.007c-3.48 0-6.357-2.416-6.357-6.478l.001-.228.01-.415c.05-.924.293-1.805.96-3.396l.145-.353c.985-2.296 5.145-11.006 7.1-14.836l.533-1.025C12.537 1.963 13.992 1 16 1zm0 2c-1.239 0-2.053.539-3.048 2.321l-.521 1.006c-1.934 3.785-6.111 12.527-7.07 14.78l-.138.33c-.574 1.39-.75 2.056-.79 2.803l-.008.368-.001.224c0 2.646 1.956 4.478 4.357 4.478 1.724 0 3.747-1.172 5.713-3.281l.305-.328.345.366c1.966 2.103 4.088 3.243 5.856 3.243 2.401 0 4.357-1.832 4.357-4.478l-.001-.224-.008-.368c-.04-.747-.216-1.413-.79-2.803l-.138-.33c-.959-2.253-5.136-10.995-7.07-14.78l-.52-1.006C18.053 3.539 17.239 3 16 3z" />
            </svg>
            <span className="text-rose-500 font-bold text-xl tracking-tight">Luxurious Hotel</span>
          </Link>

          {/* Nav Links */}
          <div className="hidden sm:flex items-center gap-1">
            <Link
              href="/"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                isActive('/') ? 'text-rose-600 bg-rose-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Home className="h-4 w-4" />
              Explore
            </Link>
            <Link
              href="/host"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                isActive('/host') ? 'text-rose-600 bg-rose-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <PlusSquare className="h-4 w-4" />
              Become a Host
            </Link>
          </div>

          {/* Auth Section */}
          <div className="flex items-center gap-2">
            {loading ? (
              <div className="h-8 w-24 bg-gray-100 rounded-full animate-pulse" />
            ) : userEmail ? (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-1.5 text-sm text-gray-600">
                  <User className="h-4 w-4 text-rose-400" />
                  <span className="max-w-[140px] truncate">{userEmail}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  Log out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 border border-gray-200 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-rose-600 text-white hover:bg-rose-700 transition-colors shadow-sm"
                >
                  <LogIn className="h-4 w-4" />
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
