'use client';

import React, { useState } from 'react';
import { useUser, useClerk } from '@clerk/nextjs';
import { FiUser, FiLogOut, FiSettings, FiChevronDown } from 'react-icons/fi';

export default function UserProfileHeader() {
  const { user, isSignedIn } = useUser();
  const { signOut } = useClerk();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  if (!isSignedIn) {
    return null; // Don't show anything if user is not signed in
  }

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <div className="relative">
      {/* User Profile Button */}
      <button
        onClick={toggleDropdown}
        className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-[#b7a4f9]/20 rounded-lg px-4 py-2 hover:bg-white transition-all duration-200 shadow-sm"
      >
        <div className="w-8 h-8 bg-[#b7a4f9] rounded-full flex items-center justify-center">
          <FiUser className="w-4 h-4 text-white" />
        </div>
        <div className="text-left">
          <div className="text-sm font-semibold text-[#7a6edc]">
            {user?.firstName || user?.emailAddresses[0]?.emailAddress?.split('@')[0] || 'User'}
          </div>
          <div className="text-xs text-gray-500 truncate max-w-[150px]">
            {user?.emailAddresses[0]?.emailAddress || 'No email'}
          </div>
        </div>
        <FiChevronDown className={`w-4 h-4 text-[#7a6edc] transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isDropdownOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
          {/* User Info */}
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="text-sm font-semibold text-[#7a6edc]">
              {user?.firstName} {user?.lastName}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {user?.emailAddresses[0]?.emailAddress}
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-1">
            <button
              onClick={() => {
                // Handle account settings - could redirect to Clerk's user profile
                window.open('https://accounts.clerk.dev/', '_blank');
              }}
              className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors"
            >
              <FiSettings className="w-4 h-4" />
              Account Settings
            </button>
            
            <button
              onClick={handleSignOut}
              className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors"
            >
              <FiLogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Backdrop to close dropdown when clicking outside */}
      {isDropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsDropdownOpen(false)}
        />
      )}
    </div>
  );
} 