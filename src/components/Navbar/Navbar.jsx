// Navbar.jsx — Fully responsive with hamburger menu
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../../assets/SleekWolfPixelPDFLogo.png";
import imagetopdf from "../../assets/image-to-pdf-visual.svg";
import pdftoimage from "../../assets/pdf-to-image-visual.svg";
import pdftoword from "../../assets/pdf-to-word-visual.svg";
import wordtopdf from "../../assets/word-to-pdf-visual.svg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toolLinks = [
    { name: "Merge", href: "/merge-pdf", img: pdftoword },
    { name: "Split", href: "/split-pdf", img: wordtopdf },
    { name: "Img2PDF", href: "/image-to-pdf", img: pdftoimage },
    { name: "PDF2Img", href: "/pdf-to-image", img: imagetopdf },
  ];

  return (
    <nav className="border-b bg-white">
      {/* Main Bar */}
      <div className="flex w-full justify-between items-center px-4 py-3 md:px-10">
        <Link to="/">
          <img width={200} src={Logo} alt="Logo" />
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-lg font-medium">
          <Link to="/" className="hover:text-[#4D64FF]">Home</Link>
          <Link to="/tools" className="hover:text-[#4D64FF]">Tools</Link>
          <Link to="/about" className="hover:text-[#4D64FF]">About</Link>
          <Link to="/contact" className="hover:text-[#4D64FF]">Contact</Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button className="md:hidden p-2 text-2xl" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden flex flex-col p-4 border-b space-y-3 bg-gray-50">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/tools" onClick={() => setIsOpen(false)}>Tools</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
      )}

      {/* Quick Tool Pills */}
      <div className="flex flex-wrap justify-center items-center gap-2 px-2 py-3 bg-gray-50 border-b">
        {toolLinks.map((link) => (
          <Link
            key={link.name}
            to={link.href}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs md:text-sm border transition ${
              location.pathname === link.href 
                ? "bg-[#4D64FF] text-white border-[#4D64FF]" 
                : "bg-white text-gray-700 border-gray-200 hover:bg-gray-100"
            }`}
          >
            <img src={link.img} alt={link.name} className="w-4 h-4" />
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
};
export default Navbar;