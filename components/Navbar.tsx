'use client'; // Required for useState in Next.js App Router

import { useState } from 'react';
import Link from 'next/link';
import { Bot, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Helper to close menu when a link is clicked
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed w-full z-50 top-0 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Bot className="text-blue-600" size={32} />
            <span className="font-bold text-xl tracking-tight">
              AUTO<span className="text-blue-600">FLOW</span>
            </span>
          </div>

          {/* Desktop Menu - Hidden on mobile */}
          <div className="hidden md:flex space-x-8 font-medium text-slate-600 items-center">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/services" className="hover:text-blue-600">Services</Link>
            <Link href="/case-studies" className="hover:text-blue-600">Success Stories</Link>
            <Link href="/contact" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
              Get Audit
            </Link>
          </div>

          {/* Mobile Button - Visible only on mobile */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={toggleMenu}
              className="text-slate-600 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } md:hidden`}
      >
        <div className="flex flex-col h-full p-6">
          {/* Close Button inside Sidebar */}
          <div className="flex justify-end mb-8">
            <button onClick={toggleMenu}>
              <X size={28} className="text-slate-600" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col space-y-6 font-medium text-slate-600">
            <Link href="/" onClick={toggleMenu} className="hover:text-blue-600 text-lg">Home</Link>
            <Link href="/services" onClick={toggleMenu} className="hover:text-blue-600 text-lg">Services</Link>
            <Link href="/case-studies" onClick={toggleMenu} className="hover:text-blue-600 text-lg">Success Stories</Link>
            <Link 
              href="/contact" 
              onClick={toggleMenu} 
              className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition text-center"
            >
              Get Audit
            </Link>
          </div>
        </div>
      </div>

      {/* Dark background blur when sidebar is open */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
          onClick={toggleMenu}
        ></div>
      )}
    </nav>
  );
}