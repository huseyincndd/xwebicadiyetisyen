"use client";

import { Playfair_Display } from "next/font/google";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

const packages = [
  {
    title: "Yaşam Tarzınıza Uyarlanmış Beslenme Rehberliği",
    price: "$79.00"
  },
  {
    title: "Sürdürülebilir Sağlık Hedefleri İçin Kişisel Diyetler",
    price: "$69.00"
  },
  {
    title: "Yaşam Tarzınız İçin Özel Diyet Paketleri",
    price: "$59.00"
  },
  {
    title: "Özelleştirilmiş Diyetlerle Sağlığınızı Dönüştürün",
    price: "$89.00"
  },
  {
    title: "Refahı Artırmak İçin Bireysel Beslenme Programları",
    price: "$29.00"
  },
  {
    title: "Sağlığı Güçlendirmek İçin Tasarlanmış Beslenme Programları",
    price: "$19.00"
  }
];

export default function PricingSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="bg-white py-12 md:py-20 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <h2 className={`${playfair.className} text-[40px] md:text-[60px] lg:text-[76px] leading-[1.15] font-bold text-black`}>
            <span className="block">
              Doğru beslenme
            </span>
            <span className="block mt-2 md:mt-3">
              ve diyet <span className="relative inline-block italic" style={{ position: 'relative', zIndex: 10, fontStyle: 'italic' }}>
                paketi
                <div style={{ 
                  position: 'absolute', 
                  left: 0, 
                  bottom: '-8px', 
                  width: '100%', 
                  height: '12px', 
                  backgroundImage: 'url(https://themetechmount.com/wordpress/nutrico/demo6/wp-content/uploads/sites/12/revslider/slider-1/shape2.png)',
                  backgroundSize: '100% 100%',
                  backgroundRepeat: 'no-repeat',
                  zIndex: -1,
                  pointerEvents: 'none'
                }}></div>
              </span> seç
            </span>
          </h2>
        </motion.div>

        {/* Packages Grid */}
         <motion.div
           className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16 max-w-none mx-auto px-2 md:px-8"
           initial={{ opacity: 0, y: 40 }}
           animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
           transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
         >
          {packages.map((pkg, index) => (
              <motion.div
                key={index}
                className="pb-6 md:pb-8 border-b border-gray-300"
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                transition={{ 
                  duration: 0.5, 
                  delay: 1 + (index * 0.1),
                  ease: [0.22, 0.61, 0.36, 1]
                }}
              >
               <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-3 md:space-y-0">
                 <h3 className={`${playfair.className} text-lg md:text-2xl font-bold text-black leading-relaxed md:pr-8 flex-1 md:max-w-sm`}>
                   {pkg.title}
                 </h3>
                 <span className={`${playfair.className} text-xl md:text-2xl font-bold text-black md:flex-shrink-0`}>
                   {pkg.price}
                 </span>
               </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action Banner */}
        <motion.div
          className="relative rounded-[40px] md:rounded-[200px] overflow-hidden max-w-7xl mx-auto"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 0.61, 0.36, 1] }}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('https://themetechmount.com/wordpress/nutrico/demo6/wp-content/uploads/sites/12/2024/05/col-01.jpg')"
              }}
            ></div>
            <div className="absolute inset-0 bg-black opacity-50"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20"></div>
          </div>
          
          {/* Content */}
          <div className="relative z-10 px-6 md:px-12 lg:px-20 py-12 md:py-18 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-center">
              {/* Left side - Title */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
                transition={{ duration: 0.6, delay: 1.4, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <h3 className={`${playfair.className} text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight`}>
                  <span className="block">Sağlığını</span>
                  <span className="block mt-2">
                    Keşfet ve{" "}
                    <span className="relative inline-block italic" style={{ position: 'relative', zIndex: 10, fontStyle: 'italic' }}>
                      Dönüştür
                      <div style={{ 
                        position: 'absolute', 
                        left: 0, 
                        bottom: '-8px', 
                        width: '100%', 
                        height: '12px', 
                        backgroundImage: 'url(https://themetechmount.com/wordpress/nutrico/demo6/wp-content/uploads/sites/12/revslider/slider-1/shape2.png)',
                        backgroundSize: '100% 100%',
                        backgroundRepeat: 'no-repeat',
                        zIndex: -1,
                        pointerEvents: 'none'
                      }}></div>
                    </span>
                  </span>
                </h3>
              </motion.div>

              {/* Right side - Description and Button */}
              <motion.div
                className="space-y-4 md:space-y-6"
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
                transition={{ duration: 0.6, delay: 1.6, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <p className="text-white text-base md:text-lg leading-relaxed">
                  Size özel olarak hazırlanmış kapsamlı sağlık hizmetlerimizle kendini keşfetme ve sağlıklı yaşam yolculuğuna başla.
                </p>
                <motion.button 
                  className="px-6 md:px-8 py-3 md:py-4 bg-purple-400 hover:bg-purple-500 text-white font-semibold text-sm md:text-base rounded-lg transition-colors duration-300"
                  whileHover={{ 
                    scale: 1.05,
                    y: -2,
                    transition: { duration: 0.2, ease: "easeOut" }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Randevu Al
                </motion.button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
