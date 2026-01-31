import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

import logo from '../assets/logo.png';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Tracks', href: '#tracks' },
    { name: 'Schedule', href: '#schedule' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Venue', href: '#venue' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#fffbeb] border-b-4 border-black font-bold">
      <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
        <a href="#" className="block hover:opacity-80 transition-opacity duration-200">
          <img src={logo} alt="Sandbox Logo" className="h-12 md:h-14 w-auto" />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xl hover:text-pink-500 hover:underline decoration-4 underline-offset-4 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a href="/brochure.pdf" download="SB_Brochure_for_Sponsors_26.pdf" className="neo-button text-sm bg-blue-300">
            Brochure
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden border-2 border-black p-1 hover:bg-gray-100"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t-2 border-black bg-white absolute w-full">
          <div className="flex flex-col p-4 space-y-4 text-center">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-2xl border-b border-gray-200 pb-2 hover:bg-yellow-200"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
