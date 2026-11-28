// Footer.jsx
// WHY: Footer was missing key navigation links. Added Tools, About, Contact,
//      and Privacy Policy for better user navigation and SEO.
// HOW: Used react-router-dom <Link> components for SPA navigation.
// WHEN: Rendered by Layout on every route.

import React from "react";
import { Link } from "react-router-dom";
import Logo from "../../assets/SleekWolfPixelPDFLogo.png";

const toolLinks = [
  { name: "Merge PDF", href: "/merge-pdf" },
  { name: "Split PDF", href: "/split-pdf" },
  { name: "Image to PDF", href: "/image-to-pdf" },
  { name: "PDF to Image", href: "/pdf-to-image" },
  { name: "Rotate PDF", href: "/rotate-pdf" },
  { name: "Delete Pages", href: "/delete-pages" },
  { name: "Reorder Pages", href: "/reorder-pages" },
  { name: "Add Page Numbers", href: "/page-numbers" },
];

const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Tools", href: "/tools" },
  { name: "Privacy Policy", href: "/privacy-policy" },
];

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-[#f9f6f1]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <img src={Logo} alt="PixelPDF" className="h-12" />
          <p className="mt-3 max-w-xs text-sm text-gray-600">
            Free PDF tools that run in your browser. Your files never leave your
            device.
          </p>
        </div>

        <div>
          <h3 className="text-base font-semibold text-gray-900">Tools</h3>
          <ul className="mt-4 space-y-2">
            {toolLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  className="text-sm text-gray-600 hover:text-blue-600"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-semibold text-gray-900">Company</h3>
          <ul className="mt-4 space-y-2">
            {companyLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  className="text-sm text-gray-600 hover:text-blue-600"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-200">
        <p className="mx-auto max-w-6xl px-6 py-5 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} PixelPDF. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;