"use client"
import clsx from 'clsx'
import React,{ReactElement, useState,useEffect} from 'react';
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import Link from 'next/link';
import Editor from "@monaco-editor/react";
import { AppDataSource } from '@/lib/data-source';

AppDataSource.initialize().then(()=>{
  console.log("Data Source Has been intialized!")
}).catch((err)=>{
  console.error("X Error During Data Source initalization",err);
})

const SideBar=({isOpen,onClose}:{isOpen:boolean,onClose:()=>void}):ReactElement=>{
  return(
    <>
    {/* Overlay */}
      <div className={`fixed inset-0 bg-black/10 backdrop-blur-sm z-40 transition-opacity duration-300 ease-in-out ${isOpen ? 'opacity-100 pointer-events-auto z-20' : 'z-0 opacity-0 pointer-events-none'}`} onClick={() => onClose()} />
      <div className={clsx(`bg-black h-full fixed left-0 top-0 p-2 w-full flex flex-col justify-between transform transition-transform duration-300 ease-in-out text-white ${isOpen ? 'transition-x-0 opacity-100 pointer-events-auto z-40' : '-transition-x-full z-0 opacity-0 pointer-events-none'}`)}>
        <div className='flex flex-row justify-between'>
          <h3>
            Viser
          </h3>
          <h3 onClick={onClose} className='text-xl font-bold'>
            X
          </h3>
        </div> 

        <div className='flex flex-col justify-between gap-y-2'>
          <h3>Calendar</h3>
          <h3>Questions</h3>
          <h3>The Table</h3>
        </div>
        <div className=''>
          <h3>Login</h3>

        </div>
      </div>

    </>
  )
}
const Leetcode = () => {
  const [sideBar,setSideBar]=useState(false);
  const [code, setCode] = useState("// Start coding");

    useEffect(() => {
      const mediaQuery = window.matchMedia('(min-width: 768px)');
      const handleMediaChange = (e: MediaQueryListEvent) => {
        if (e.matches) setSideBar(false);
      };
  
      if (mediaQuery.matches) setSideBar(false);
      mediaQuery.addEventListener('change', handleMediaChange);
      return () => mediaQuery.removeEventListener('change', handleMediaChange);
    }, []);
  
  return (
    <div className="font-mono w-screen h-screen bg-black text-white flex flex-col justify-between">
       
        {/* SideBar */}
        <SideBar isOpen={sideBar} onClose={()=>{
          setSideBar(false);
        }}/>
        

        {/* Navbar */}
        <div className='z-10 w-full flex flex-row justify-around items-center'>
          
          <div className="w-[80%] flex flex-row justify-between h-12 items-center">
            {/* Logo */}
          <div  className='text-xl font-bold hover:bg-white/25 py-1 px-2 rounded-md'>
            Viser
          </div>

            {/* Center */}
          <div className='flex flex-row gap-x-4'>
            <h3>Calendar</h3>
            <h3>Questions</h3>
            <h3>The Table</h3>
          </div>

          {/* RIght */}
          <div className=''>
            <h3 className='hidden md:flex'>Login</h3>
            <img onClick={()=>{setSideBar(true)}} className='flex md:hidden invert h-4 w-4' src="/more.png"/>
          </div>
          
          </div>
        </div>
        {/* Body */}
           <PanelGroup direction="horizontal" className='text-black'>
      <Panel defaultSize={30}>
        <div className="p-2 bg-gray-100 h-full">
          {/* THIS WILL CONTAIN A TABBED DESKTOP */}
          {/* Navbar */}
          <div className='min-w-full flex flex-row justify-around'>
            QUESTIONS
          </div>
          {/* Body */}
        <div className='flex flex-col w-full h-full overflow-scroll'>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-300">
                <th className="px-2 py-1 text-left">Sl.</th>
                <th className="px-2 py-1 text-left">Link</th>
                <th className="px-2 py-1 text-left">Question</th>
                <th className="px-2 py-1 text-left">Last Solved</th>
                <th className="px-2 py-1 text-left">Next Revision Date</th>
                <th className="px-2 py-1 text-left">Topics</th>
                <th className="px-2 py-1 text-left">Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-gray-100">
                <td className="px-2 py-1">1</td>
                <td className="px-2 py-1"><Link href="https://leetcode.com/problems/two-sum/" className="text-blue-600 underline">Two Sum</Link></td>
                <td className="px-2 py-1">Find indices of two numbers that add up to a target</td>
                <td className="px-2 py-1">2025-10-30</td>
                <td className="px-2 py-1">2025-11-05</td>
                <td className="px-2 py-1">Array, Hash Table</td>
                <td className="px-2 py-1">Classic starter</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-2 py-1">2</td>
                <td className="px-2 py-1"><Link href="https://leetcode.com/problems/longest-substring-without-repeating-characters/" className="text-blue-600 underline">Longest Substring</Link></td>
                <td className="px-2 py-1">Longest substring without repeating characters</td>
                <td className="px-2 py-1">2025-10-28</td>
                <td className="px-2 py-1">2025-11-04</td>
                <td className="px-2 py-1">String, Sliding Window</td>
                <td className="px-2 py-1">Use set for window</td>
              </tr>
              <tr className="bg-gray-100">
                <td className="px-2 py-1">3</td>
                <td className="px-2 py-1"><Link href="https://leetcode.com/problems/merge-intervals/" className="text-blue-600 underline">Merge Intervals</Link></td>
                <td className="px-2 py-1">Merge overlapping intervals</td>
                <td className="px-2 py-1">2025-10-25</td>
                <td className="px-2 py-1">2025-11-03</td>
                <td className="px-2 py-1">Array, Sorting</td>
                <td className="px-2 py-1">Sort first</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-2 py-1">4</td>
                <td className="px-2 py-1"><Link href="https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" className="text-blue-600 underline">Buy/Sell Stock</Link></td>
                <td className="px-2 py-1">Max profit from stock prices</td>
                <td className="px-2 py-1">2025-10-20</td>
                <td className="px-2 py-1">2025-11-02</td>
                <td className="px-2 py-1">Array, DP</td>
                <td className="px-2 py-1">Track min price</td>
              </tr>
            </tbody>
          </table>
        </div>
          
        </div>
      </Panel>
      <PanelResizeHandle className="bg-gray-300 w-1 cursor-col-resize" />
      <Panel defaultSize={70}>

          <div className=" bg-gray-50 h-full text-black flex flex-col">
            {/* Navbar */}
            <div className='h-fit py-1 flex flex-row w-full justify-between px-4 border-b-[1px] border-b-gray-950 items-center'>
              <div className='w-fit flex gap-x-4'>
                <h3>Previous</h3>
                <h3>Next</h3>
              </div>
              <div>Solution Display For Future</div>

              <h3>Solutions</h3>
            </div>

            {/* Body */}
             <div style={{ height: "90vh", width: "100%" }}>
      <Editor
        height="100%"
        defaultLanguage="javascript"
        defaultValue="// Write your code here"
        theme="vs-dark"
      />
    </div>
          </div>
      </Panel>

    </PanelGroup>


        {/* Footer */}
    </div>
  )
}

export default Leetcode