"use client";

import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import { motion } from "framer-motion";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

export default function NutritionSection() {
  return (
    <section id="nutrition" className="relative bg-[#24351f] py-12 md:py-20 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-4 grid grid-cols-1 md:grid-cols-10 gap-6 md:gap-8 items-center">
        {/* Image side with rounded arch mask */}
        <motion.div 
          className="relative order-1 md:order-1 md:col-span-4 py-4 md:py-6"
          initial={{ opacity: 0, x: -80, rotateY: -15 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 0.61, 0.36, 1] }}
        >
          {/* Arch-shaped container */}
          <div className="relative w-full max-w-none mx-auto bg-[#24351f] p-0">
            <motion.div 
              className="relative aspect-[4/5] overflow-hidden rounded-t-[260px] md:rounded-t-[300px]"
              initial={{ scale: 0.8, opacity: 0, rotateX: 20, rotateY: -90 }}
              whileInView={{ scale: 1, opacity: 1, rotateX: 0, rotateY: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <motion.div
                initial={{ scale: 1.1, opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ scale: 1, opacity: 1, clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.8, delay: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
                className="w-full h-full"
              >
                <Image
                  src="https://themetechmount.com/wordpress/nutrico/demo6/wp-content/uploads/sites/12/2024/05/img-01.jpg"
                  alt="Renkli sağlıklı kase"
                  fill
                  sizes="(min-width: 768px) 48vw, 100vw"
                  className="object-cover object-center"
                  priority
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Corner badge */}
          <motion.div 
            className="absolute top-4 left-16 md:top-8 md:left-24"
            initial={{ scale: 0, rotate: -360, opacity: 0 }}
            whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ 
              duration: 0.8, 
              delay: 0.8, 
              ease: [0.68, -0.55, 0.265, 1.55],
              type: "spring",
              stiffness: 200,
              damping: 15
            }}
          >
            <Image
              src="https://themetechmount.com/wordpress/nutrico/demo6/wp-content/uploads/sites/12/2024/05/icon.png"
              alt="rozet"
              width={84}
              height={84}
            />
          </motion.div>
        </motion.div>

        {/* Text content */}
        <motion.div 
          className="order-2 md:order-2 md:col-span-6 text-white md:pl-8 lg:pl-10 w-full max-w-none pt-3 md:pt-6 pb-6 md:pb-10"
          initial={{ opacity: 0, x: 80, rotateY: 15 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <h2 className={`${playfair.className} text-[42px] md:text-[60px] lg:text-[76px] leading-[1.15] font-bold`}>
            <span className="block">
              Çeşitli,
            </span>
            <span className="block mt-2 md:mt-3">
              besleyici gıdalar
            </span>
            <span className="block mt-2 md:mt-3">
              tüket, <span className="italic relative inline-block" style={{ position: 'relative', zIndex: 10 }}>
                susuz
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
              </span> kalma.
            </span>
          </h2>
          <motion.p 
            className="mt-4 md:mt-6 max-w-[820px] text-[16px] md:text-[16px] text-[#d7e0d0] leading-6 md:leading-7"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
          >
            Optimal sağlık için çeşitli besleyici gıdalar tüketmek ve yeterli su alımını sağlamak
            gereklidir. Sağlık hizmetimizde, bireysel ihtiyaçlarınıza özel olarak hazırlanmış beslenme
            ve hidrasyon rehberliği sunarak refahınızı öncelikli tutuyoruz. Sağlık hedeflerinize ulaşmanızda
            ve canlılığınızı korumanızda size destek olalım.
          </motion.p>
          <motion.div 
            className="mt-6 md:mt-8"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <motion.a 
              href="#contact" 
              className="inline-flex items-center rounded-full bg-gradient-to-r from-[#9b59f6] to-[#8e44ad] text-white px-6 py-3 md:px-8 md:py-4 text-sm md:text-sm font-medium shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 20px 40px rgba(155, 89, 246, 0.4)",
                y: -2
              }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 1, ease: [0.22, 0.61, 0.36, 1] }}
            >
              Daha Fazla Bilgi
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      
    </section>
  );
}


