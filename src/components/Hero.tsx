"use client";

import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  style: ["normal", "italic"],
});

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      bgImage: "https://themetechmount.com/wordpress/nutrico/demo6/wp-content/uploads/sites/12/2024/06/bg_img.png",
      title: (
        <>
          <span className="whitespace-nowrap inline-block">İyi Beslen,</span>
          <br />
          <span className="inline-block whitespace-nowrap">
            <span className="relative italic inline-block">
              <Image
                src="https://themetechmount.com/wordpress/nutrico/demo6/wp-content/uploads/sites/12/revslider/slider-1/shape2.png"
                alt="altı çizili"
                width={500}
                height={32}
                className="absolute left-0 -bottom-2 md:-bottom-3 w-full pointer-events-none select-none -z-10"
              />
              <span className="relative z-10">Sağlıklı</span>
            </span>
            <span> Kal</span>
          </span>
        </>
      ),
      description: "Optimal sağlık ve refah için besleyici bir diyet benimseyin. Sağlık hizmetimiz, sağlıklı yaşam yolculuğunuzda size destek olmak için burada.",
      layout: "left" // Content on left side
    },
    {
      bgImage: "https://themetechmount.com/wordpress/nutrico/demo6/wp-content/uploads/sites/12/revslider/slider-1/view-fresh-vegetables-arrangement-1.png",
      title: (
        <>
          <span className="whitespace-nowrap inline-block">Canlı Yaşam</span>
          <br />
          <span className="inline-block whitespace-nowrap">
            <span>İçin </span>
            <span className="relative italic inline-block">
              <Image
                src="https://themetechmount.com/wordpress/nutrico/demo6/wp-content/uploads/sites/12/revslider/slider-1/shape2.png"
                alt="altı çizili"
                width={500}
                height={32}
                className="absolute left-0 -bottom-2 md:-bottom-3 w-full pointer-events-none select-none -z-10"
              />
              <span className="relative z-10">Beslenme</span>
            </span>
          </span>
        </>
      ),
      description: "Yaşam tarzınızı dönüştürmek ve refahınızı artırmak için canlı beslenmenin gücünü keşfedin.",
      layout: "center" // Content centered
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <section id="home" className="relative pt-[96px] md:pt-[108px] overflow-hidden min-h-[50vh]">
      <div className="absolute inset-0 -z-10">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={currentSlideData.bgImage}
              alt="Ana sayfa arka planı"
              fill
              className="object-cover object-center"
              priority
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <motion.button
        onClick={prevSlide}
        className="group absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 h-12 w-12 md:h-14 md:w-14 rounded-full bg-black/15 hover:bg-black/25 border border-white/30 shadow-[0_8px_24px_rgba(0,0,0,0.15)] backdrop-blur-sm flex items-center justify-center transition-all duration-200 focus:outline-none"
        aria-label="Önceki slayt"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
        </svg>
      </motion.button>

      <motion.button
        onClick={nextSlide}
        className="group absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 h-12 w-12 md:h-14 md:w-14 rounded-full bg-black/15 hover:bg-black/25 border border-white/30 shadow-[0_8px_24px_rgba(0,0,0,0.15)] backdrop-blur-sm flex items-center justify-center transition-all duration-200 focus:outline-none"
        aria-label="Sonraki slayt"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
        </svg>
      </motion.button>

      {currentSlideData.layout === "left" ? (
        // First slide layout - content on left
        <div className="mx-auto max-w-[1280px] px-4 md:px-2 grid grid-cols-1 md:grid-cols-2 items-center gap-8 relative min-h-[calc(50vh-96px)]">
          <motion.div
            key={`content-${currentSlide}`}
            className="py-4 md:py-6 text-center md:text-left"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <motion.h1
              className={`${playfair.className} font-bold text-black tracking-[-0.01em] leading-[1.14] md:leading-[1.10] text-[48px] md:text-[140px] mb-2 md:mb-3`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 0.61, 0.36, 1] }}
            >
              {currentSlideData.title}
            </motion.h1>
            <motion.p
              className="hidden md:block mt-4 md:mt-6 max-w-xl text-[14px] md:text-[16px] leading-6 md:leading-7 text-[#434343]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 0.61, 0.36, 1] }}
            >
              {currentSlideData.description}
            </motion.p>
            <motion.div
              className="mt-6 md:mt-8"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <a
                href="#services"
                className="inline-flex items-center rounded-full bg-[#9b59f6] text-white px-5 py-2.5 md:px-6 md:py-3 text-xs md:text-sm font-medium hover:opacity-90"
              >
                Hizmetlerimizi Keşfet
              </a>
            </motion.div>
          </motion.div>
          <div className="hidden md:block h-[680px]" />
        </div>
      ) : (
        // Second slide layout - content pinned to top center
        <div className="mx-auto max-w-[1280px] px-4 md:px-2 relative min-h-[calc(50vh-96px)] md:min-h-[680px]">
          <motion.div
            key={`content-${currentSlide}`}
            className="absolute top-0 md:top-0 left-1/2 -translate-x-1/2 w-full px-4 md:px-2 flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <motion.h1
              className={`${playfair.className} font-bold text-black tracking-[-0.01em] leading-[1.14] md:leading-[1.10] text-[44px] md:text-[120px] mb-2 md:mb-3`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 0.61, 0.36, 1] }}
            >
              {currentSlideData.title}
            </motion.h1>
            <motion.div
              className="mt-6 md:mt-8 flex flex-col sm:flex-row items-center gap-4 md:gap-6"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <a href="#services" className="inline-flex items-center rounded-full bg-[#9b59f6] text-white px-5 py-2.5 md:px-6 md:py-3 text-xs md:text-sm font-medium hover:opacity-90">
                Hizmetlerimizi Keşfet
              </a>
              <a href="#" className="text-[14px] md:text-[16px] underline underline-offset-2 text-black hover:opacity-80">
                Ekstra potansiyel ile başlayın
              </a>
            </motion.div>
          </motion.div>
        </div>
      )}

    </section>
  );
}


