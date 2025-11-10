'use client';
import clsx from 'clsx';
import React, { useState, useEffect, ReactElement } from 'react';


const message="this is the light light!";

const Sidebar = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }): ReactElement => {
  const smoothHover: string = 'transition-colors duration-200 ease-in-out';
  const navBarMidElementStyle: string = `hover:cursor-pointer hover:bg-black/5 px-2 py-1 rounded-sm transition ${smoothHover}`;

  return (
<>
      <div className={`fixed inset-0 bg-black/10 backdrop-blur-sm z-40 transition-opacity duration-300 ease-in-out ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={() => onClose()} />
        <div className={`py-2 px-4 fixed top-0 left-0 z-50 bg-white w-[50%] h-screen flex flex-col justify-between
         transform transition-transform duration-300 ease-in-out 
         ${isOpen ? 'transition-x-0 opacity-100 z-50' : '-transition-x-full opacity-0 z-0'}`}>
        <div className={clsx("flex flex-row justify-between w-full")}>
            <h3 className={navBarMidElementStyle}>tomCode</h3>
            <h3 className={navBarMidElementStyle}
            onClick={onClose}>
              X
            </h3>
        </div>
        <div className="flex flex-col justify-between gap-x-4 ">
          <h3 className={clsx(navBarMidElementStyle)}>Products</h3>
          <h3 className={clsx(navBarMidElementStyle)}>About Us</h3>
          <h3 className={clsx(navBarMidElementStyle)}>Pricing</h3>
          <h3 className={clsx(navBarMidElementStyle)}>Demo</h3>
        </div>
        <div>
          <div className="flex flex-col justify-between gap-x-4">
            <h3 className={clsx(navBarMidElementStyle)}>Log In</h3>
            <h3 className={clsx(navBarMidElementStyle)}>Contact Us</h3>
          </div>
          
          
        </div>
    </div>
    </>
  );
};

const Page = () => {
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

  const smoothHover: string = 'transition-colors duration-200 ease-in-out';
  const navBarMidElementStyle: string = `hover:cursor-pointer hover:bg-black/5 px-2 py-1 rounded-sm transition ${smoothHover}`;
  return (
    <div className="bg-gray-50 flex flex-col justify-between w-screen h-screen text-black font-sans">
      {/* Navbar */}
      <Sidebar
        isOpen={sideBarOpen}
        onClose={() => {
          setSideBarOpen(false);
        }}
      />
      <div className={`px-4 flex flex-row justify-between items-center w-full bg-black/10 h-12 ${sideBarOpen?"opacity-0":"opacity-100"}`}>
        <div className={clsx(navBarMidElementStyle)}>tomCode</div>
        <div className="hidden md:flex flex-row justify-between gap-x-4 ">
          <h3 className={clsx(navBarMidElementStyle)}>Products</h3>
          <h3 className={clsx(navBarMidElementStyle)}>About Us</h3>
          <h3 className={clsx(navBarMidElementStyle)}>Pricing</h3>
          <h3 className={clsx(navBarMidElementStyle)}>Demo</h3>
        </div>
        <div>
          <div className="hidden md:flex flex-row justify-between gap-x-4">
            <h3 className={clsx(navBarMidElementStyle)}>Log In</h3>
            <h3 className={clsx(navBarMidElementStyle)}>Contact Us</h3>
          </div>
          <div
            onClick={()=>{setSideBarOpen(true)}}
            className="flex md:hidden"
          >
            <img className="h-6 w-6 " src="/more.png" />
          </div>
        </div>
      </div>
      {/* Body */}
      <div className='w-full flex justify-around'>
        {message}
      </div>
      {/* Footer */}
      <div>
        <h3>This is Tom Knigh!</h3>
      </div>
    </div>
  );
};

export default Page;
