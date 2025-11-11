"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Link from "next/link";

const MENU_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Impact", href: "#impact" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Handler for scroll event
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    // Add scroll event listener
    window.addEventListener("scroll", handleScroll);

    // Initial check in case the user loads the page scrolled down
    handleScroll();

    // Clean up
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`padding-x fixed z-50 w-full py-2 lg:py-3 ${
        scrolled
          ? "bg-primary border-b-brown-primary border-b-2"
          : "border-b-0 bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between">
        <Image
          src={"/images/KinPath_Logo.svg"}
          alt="logo"
          width={126}
          height={120}
          className="w-28 lg:w-30"
        />

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 sm:flex">
          {MENU_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-brown-primary hover:text-secondary text-base font-semibold transition"
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <div className="relative z-99 sm:hidden">
          <button
            onClick={toggleMenu}
            className="flex h-8 w-8 cursor-pointer flex-col justify-center gap-1.5"
            aria-label="Toggle menu"
          >
            <span
              className={`bg-brown-primary block h-0.5 transition-all duration-300 ${
                isMenuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            ></span>
            <span
              className={`bg-brown-primary block h-0.5 transition-all duration-300 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`bg-brown-primary block h-0.5 transition-all duration-300 ${
                isMenuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            ></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="bg-primary fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 transition sm:hidden">
          {MENU_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-brown-primary hover:text-secondary text-2xl font-bold transition"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
