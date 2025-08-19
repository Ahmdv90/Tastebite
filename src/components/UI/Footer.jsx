import React, { useState } from 'react';
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
} from 'react-icons/fa';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { Link } from 'react-router'; // ✅ Твой роутер

const FooterLinkGroup = ({ title, links }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="sm:space-y-2">
      <button
        onClick={() => setOpen(!open)}
        className="sm:cursor-default flex justify-between items-center w-full text-left font-semibold sm:font-normal sm:mb-2 text-black"
      >
        {title}
        <span className="sm:hidden text-xl">
          {open ? <FiChevronUp /> : <FiChevronDown />}
        </span>
      </button>

      <ul className={`mt-2 sm:mt-0 space-y-2 sm:block ${open ? 'block' : 'hidden sm:block'}`}>
        {links.map((link) => (
          <li key={link}>
            {link === 'About us' ? (
              <Link to="/about" className="hover:underline text-sm">
                {link}
              </Link>
            ) : (
              <a href="#" className="hover:underline text-sm">
                {link}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default function Footer() {
  return (
    <footer className="bg-[#f9f9f9] text-gray-700 px-6 md:px-20 py-16">
      <div className="max-w-[1131px] mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row justify-between md:gap-12 gap-10">
          <div className="md:w-1/4 space-y-4">
            <img src="/Logo.svg" alt="Tastebite logo" className="h-10 w-auto" />
            <p className="text-sm leading-relaxed">
              "On the other hand, we denounce with righteous indignation and dislike men
              who are so beguiled and demoralized by the charms of pleasure of the moment"
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 gap-6 md:gap-12 w-full md:w-[70%] px-0 md:px-8">
            <FooterLinkGroup title="Tastebite" links={['About us', 'Careers', 'Contact Us', 'Feedback']} />
            <FooterLinkGroup title="Legal" links={['Terms', 'Conditions', 'Cookies', 'Copyright']} />
            <FooterLinkGroup title="Follow" links={['Facebook', 'Twitter', 'Instagram', 'Youtube']} />
          </div>
        </div>
      </div>

      <div className="my-10 border-t border-gray-200"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
        <p className="text-gray-500">&copy; 2025 Tastebite – All rights reserved</p>
        <div className="flex space-x-5 text-gray-600 text-lg">
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebookF className="hover:text-black" />
          </a>
          <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
            <FaTwitter className="hover:text-black" />
          </a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="hover:text-black" />
          </a>
          <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
            <FaYoutube className="hover:text-black" />
          </a>
        </div>
      </div>
    </footer>
  );
}
 