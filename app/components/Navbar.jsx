"use client";

import { useState } from "react";
import Link from "next/link";
import { TbMeat } from "react-icons/tb";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 w-full px-4 sm:px-8 md:px-16 lg:px-24 py-6 z-50">
      
      <div className="flex items-center justify-between text-white">
        
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <TbMeat className="text-red-500 text-2xl" />
          <span>Mount Kenya Butchery</span>
        </Link>

        
        <ul className="hidden sm:flex items-center gap-8 font-medium">
          <li>
            <Link href="/" className="hover:text-red-400 transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-red-400 transition">
              About
            </Link>
          </li>
          <li>
            <Link href="/products" className="hover:text-red-400 transition">
              Products
            </Link>
          </li>
        </ul>

        
        <button
          className="sm:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <IoClose /> : <GiHamburgerMenu />}
        </button>
      </div>

      
      {open && (
        <div className="sm:hidden mt-4 bg-white rounded-md shadow-lg">
          <ul className="flex flex-col items-center gap-6 py-6 text-gray-800 font-medium">
            <li onClick={() => setOpen(false)}>
              <Link href="/">Home</Link>
            </li>
            <li onClick={() => setOpen(false)}>
              <Link href="/about">About</Link>
            </li>
            <li onClick={() => setOpen(false)}>
              <Link href="/products">Products</Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
