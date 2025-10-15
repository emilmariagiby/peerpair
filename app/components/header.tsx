"use client";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";

export default function Header() {
  const { data: session, status } = useSession();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Show loading state while session is being determined
  if (status === "loading") {
    return (
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-6 z-50 bg-transparent">
        <div
          className="text-2xl font-bold text-white tracking-wide"
          style={{ fontFamily: "'Bitter', serif" }}
        >
          🌷StudyBloom
        </div>
        <div className="flex gap-6 font-semibold text-white font-sans">
          <div className="opacity-0">Loading...</div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-6 z-50 bg-transparent">
      {/* Logo */}
      <Link 
        href="/"
        className="text-2xl font-bold text-white tracking-wide hover:text-purple-300 transition"
        style={{ fontFamily: "'Bitter', serif" }}
      >
        🌷StudyBloom
      </Link>

      {/* Navigation Links */}
      <div className="flex gap-6 font-semibold text-white font-sans">
        {!session ? (
          <>
            <Link href="/signup" className="hover:text-purple-400 transition">
              Sign Up
            </Link>
            <Link href="/login" className="hover:text-purple-400 transition">
              Login
            </Link>
          </>
        ) : (
          <>
            {/* Dashboard Link */}
            <Link 
              href="/dashboard" 
              className="hover:text-purple-400 transition"
            >
              Dashboard
            </Link>
            
            {/* User Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 hover:text-purple-400 transition"
              >
                <span>👋 {session.user?.name}</span>
                <svg 
                  className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white/95 backdrop-blur-md border border-white/20 rounded-xl shadow-lg overflow-hidden z-50">
                  <div className="p-3 border-b border-gray-200">
                    <p className="text-sm font-medium text-gray-900">
                      {session.user?.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {session.user?.email}
                    </p>
                  </div>
                  
                  <Link
                    href="/profile"
                    className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-purple-50 transition border-b border-gray-100"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    <span>👤</span>
                    View Profile
                  </Link>
                  
                  <Link
                    href="/profile/edit"
                    className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-purple-50 transition border-b border-gray-100"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    <span>✏️</span>
                    Edit Profile
                  </Link>

                  <button
                    onClick={() => {
                      setIsDropdownOpen(false);
                      signOut();
                    }}
                    className="flex items-center gap-2 w-full px-4 py-3 text-left text-gray-700 hover:bg-red-50 hover:text-red-600 transition"
                  >
                    <span>🚪</span>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </nav>
  );
}