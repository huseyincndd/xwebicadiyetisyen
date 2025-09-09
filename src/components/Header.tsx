"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`${
        isScrolled ? "bg-[#DEE2DE] shadow-sm" : "bg-transparent"
      } fixed top-0 left-0 right-0 z-50 transition-all duration-300`}
   >
      <div className={`w-full px-6 md:px-14 ${isScrolled ? "py-3" : "py-6"} flex items-center justify-between transition-all duration-300`}>
        {/* Hamburger Menu - Sadece Mobilde Görünür */}
        <button 
          onClick={toggleMobileMenu}
          className="md:hidden flex flex-col justify-center items-center w-6 h-6 z-50"
        >
          <span className={`block w-5 h-0.5 bg-gray-700 mb-1 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
          <span className={`block w-5 h-0.5 bg-gray-700 mb-1 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
        </button>

        {/* Logo - Mobilde Ortada, Masaüstünde Solda */}
        <Link href="/" className="flex items-center md:ml-0 mx-auto md:mx-0">
          <Image
            src="https://villaqrmenu.b-cdn.net/xwebicadiyetisyen/ChatGPT%20Image%209%20Eyl%202025%2014_43_28.png"
            alt="Nutrico Logosu"
            width={isScrolled ? 140 : 170}
            height={isScrolled ? 32 : 40}
            className="transition-all duration-300"
            priority
          />
        </Link>

        {/* Masaüstü Navigasyon - Mobilde Gizli */}
        <nav className="hidden md:flex items-center gap-12 text-[16px] md:text-[18px] font-normal pr-6 md:pr-10">
          <Link href="#home" className="text-black hover:text-[#8b5cf6]">Ana Sayfa</Link>
          <Link href="#about" className="text-black hover:text-[#8b5cf6]">Hakkımızda</Link>
          <Link href="#services" className="text-black hover:text-[#8b5cf6]">Hizmetler</Link>
          <Link href="#recipe" className="text-black hover:text-[#8b5cf6]">Tarifler</Link>
          <Link href="#contact" className="text-black hover:text-[#8b5cf6]">İletişim</Link>
          <Link
            href="#appointment"
            className="ml-2 inline-flex items-center rounded-full bg-[#234120] text-white px-6 py-3 text-base font-semibold hover:opacity-90"
          >
            Randevu Al
          </Link>
        </nav>

        {/* Mobilde Sağ Taraf Boş - Görünmez Element */}
        <div className="md:hidden w-6"></div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40" onClick={closeMobileMenu}></div>
      )}

      {/* Mobile Menu */}
      <div className={`md:hidden fixed top-0 left-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <Image
              src="https://villaqrmenu.b-cdn.net/xwebicadiyetisyen/ChatGPT%20Image%209%20Eyl%202025%2014_43_28.png"
              alt="Nutrico Logosu"
              width={140}
              height={32}
              className="transition-all duration-300"
            />
            <button 
              onClick={closeMobileMenu}
              className="flex items-center justify-center w-8 h-8"
            >
              <div className="relative w-5 h-5">
                <span className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-700 transform -translate-y-1/2 rotate-45"></span>
                <span className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-700 transform -translate-y-1/2 -rotate-45"></span>
              </div>
            </button>
          </div>

          {/* Mobile Menu Navigation */}
          <nav className="flex-1 px-6 py-8">
            <div className="space-y-6">
              <Link 
                href="#home" 
                className="block text-lg font-medium text-black hover:text-[#8b5cf6] transition-colors"
                onClick={closeMobileMenu}
              >
                Ana Sayfa
              </Link>
              <Link 
                href="#about" 
                className="block text-lg font-medium text-black hover:text-[#8b5cf6] transition-colors"
                onClick={closeMobileMenu}
              >
                Hakkımızda
              </Link>
              <Link 
                href="#services" 
                className="block text-lg font-medium text-black hover:text-[#8b5cf6] transition-colors"
                onClick={closeMobileMenu}
              >
                Hizmetler
              </Link>
              <Link 
                href="#recipe" 
                className="block text-lg font-medium text-black hover:text-[#8b5cf6] transition-colors"
                onClick={closeMobileMenu}
              >
                Tarifler
              </Link>
              <Link 
                href="#contact" 
                className="block text-lg font-medium text-black hover:text-[#8b5cf6] transition-colors"
                onClick={closeMobileMenu}
              >
                İletişim
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Footer */}
          <div className="p-6 border-t border-gray-200">
            <Link
              href="#appointment"
              className="w-full inline-flex items-center justify-center rounded-full bg-[#234120] text-white px-6 py-4 text-lg font-semibold hover:opacity-90 transition-opacity"
              onClick={closeMobileMenu}
            >
              Randevu Al
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}


