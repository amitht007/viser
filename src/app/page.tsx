'use client';
import { useState, useEffect } from 'react';

// Sidebar function with animation
const Sidebar = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <>
      {/* Backdrop */}
      <div className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 ease-in-out ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={() => onClose()} />

      {/* Sidebar panel */}
      <div
        className={`fixed top-0 left-0 z-50 w-64 h-screen bg-amber-900 flex flex-col justify-between p-4 
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex flex-row justify-between text-white">
          <div className="hover:cursor-pointer flex">Logo</div>
          <div onClick={() => onClose()} className="hover:cursor-pointer hover:bg-white/20 rounded-xl px-4 font-bold">
            X
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-4 text-white">
          <div className="hover:cursor-pointer">Products</div>
          <div className="hover:cursor-pointer">About Us</div>
          <div className="hover:cursor-pointer">Contact Me</div>
        </div>

        {/* Footer */}
        <div className="text-white hover:cursor-pointer flex justify-end">Sign Up</div>
      </div>
    </>
  );
};

export default function Home() {
  const [sideBarOpen, setSideBarOpen] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) setSideBarOpen(false);
    };

    if (mediaQuery.matches) setSideBarOpen(false);
    mediaQuery.addEventListener('change', handleMediaChange);
    return () => mediaQuery.removeEventListener('change', handleMediaChange);
  }, []);

  return (
    <div className="w-screen h-screen bg-amber-800 justify-items-center overflow-hidden">
      {/* Sidebar (always mounted, animation handled via transform) */}
      <Sidebar
        isOpen={sideBarOpen}
        onClose={() => {
          setSideBarOpen(false);
        }}
      />

      {/* main box */}
      <div className="md:w-[80%] w-full bg-amber-800 border-x-[1px] border-amber-900 border-dotted h-full flex flex-col">
        {/* Navbar */}
        <div className="text-amber-100 px-4 md:px-16 bg-amber-800 border-b-2 border-amber-600 h-16 grid grid-cols-[1fr_1fr] md:grid-cols-[1fr_2fr_1fr] items-center">
          {/* Left logo */}
          <div className="hover:cursor-pointer flex w-full justify-start">Logo</div>

          {/* Center links (desktop only) */}
          <div className="hidden md:flex w-full justify-center gap-x-4 lg:gap-x-4">
            <div className="hover:cursor-pointer">Products</div>
            <div className="hover:cursor-pointer">About Us</div>
            <div className="hover:cursor-pointer">Contact Me</div>
          </div>

          {/* Right icons / mobile toggle */}
          <div>
            <div className="hover:cursor-pointer hidden md:flex w-full justify-end">Logo</div>
            <div onClick={() => setSideBarOpen(true)} className="hover:cursor-pointer h-4 w-full invert flex justify-end md:hidden">
              <img className="hover:bg-blue-200" src="/more.png" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
