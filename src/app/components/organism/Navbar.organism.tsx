"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: "ABOUT REC", href: "/about-rec" },
    { name: "TRADE INFORMATION", href: "/trade" },
    { name: "HOW TO APPLY", href: "/how-to-apply" },
    { name: "MY ACCOUNT", href: "/account" },
  ];

  return (
    <>
      {/* Desktop + Mobile Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Backdrop blur glass effect */}
        <div className="bg-white/10 backdrop-blur-lg border-b border-white/20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex justify-between items-center h-20">
              {/* Logo */}
              <Link href="/" className="flex items-center space-x-2 group">
                <div className="text-2xl font-black text-white tracking-tight">
                  RE<span className="text-cyan-300">C</span>
                </div>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse group-hover:animate-ping" />
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center space-x-10">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-white/90 font-medium text-sm tracking-wide hover:text-cyan-200 transition relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-300 group-hover:w-full transition-all duration-300" />
                  </Link>
                ))}

                {/* Sign In / Dashboard Button */}
                <Link
                  href="/login"
                  className="ml-6 px-6 py-2.5 bg-cyan-500/20 border border-cyan-300/50 text-white font-semibold rounded-full hover:bg-cyan-500/40 hover:border-cyan-200 transition backdrop-blur-sm"
                >
                  Sign In
                </Link>
              </nav>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden text-white p-2"
              >
                {/* {mobileOpen ? <X size={28} /> : <Menu size={28} />} */}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu - Slides down */}
        <div
          className={`lg:hidden fixed inset-x-0 top-20 bg-sky-600/95 backdrop-blur-xl border-b border-white/20 transition-transform duration-500 ${
            mobileOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <nav className="px-6 py-8 space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-white/90 text-lg font-medium hover:text-cyan-200 transition"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-6 border-t border-white/20">
              <Link
                href="/login"
                className="block w-full text-center py-4 bg-white text-sky-600 font-bold rounded-full shadow-lg hover:bg-cyan-50 transition"
              >
                Sign In
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Optional spacer so content isn't hidden under fixed navbar */}
      <div className="h-20" />
    </>
  );
}
