"use client";

import { Playfair_Display } from "next/font/google";
import { useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

const categories = [
  {
    id: "personalized-nutrition",
    title: "Kişisel beslenme",
    description: "Benzersiz ihtiyaçlarınız ve yaşam tarzınıza özenle uyarlanmış kişisel beslenme planlarının dönüştürücü etkisini deneyimleyin. Uzman ekibimiz, yolculuğunuzun her aşamasında optimal sağlık ve refaha yönlendirecek.",
    subtitle: "Genel diyetlere veda edin ve sadece sizin için hazırlanmış kişisel beslenme yolculuğuna başlayın. Beslenme oyununuzu nutrico ile yükseltin."
  },
  {
    id: "workout-routines",
    title: "Egzersiz rutinleri",
    description: "Fitness hedefleriniz için özel olarak tasarlanmış etkili egzersiz rutinlerini keşfedin. Uzman antrenörlerimiz, programınıza uygun ve optimal sonuçlar elde etmenize yardımcı olan kişisel egzersiz planları oluşturur.",
    subtitle: "Yaşam tarzınıza uyum sağlayan ve sağlık hedeflerinize ulaşmanıza yardımcı olan özelleştirilmiş egzersiz rutinleri ile fitness yolculuğunuzu dönüştürün."
  },
  {
    id: "promote-relaxation",
    title: "Rahatlama teşvik",
    description: "Güçlü rahatlama teknikleri ve stres yönetimi stratejileri öğrenin. Wellness uzmanlarımız, günlük yaşamınızda denge ve iç huzur bulmayı öğretecek.",
    subtitle: "Modern yaşam için tasarlanmış kapsamlı rahatlama programlarımızla huzuru benimseyin ve stresi azaltın."
  },
  {
    id: "sports-nutritionist",
    title: "Spor beslenme uzmanı",
    description: "Özel spor beslenme rehberliği ile atletik performansınızı optimize edin. Sertifikalı spor beslenme uzmanlarımız, antrenmanınızı besleyen ve iyileşmenizi artıran yemek planları oluşturur.",
    subtitle: "Zirve performans için hazırlanmış bilim tabanlı beslenme stratejileri ile atletik potansiyelinizi maksimize edin."
  },
  {
    id: "weight-loss-programs",
    title: "Kilo verme programları",
    description: "Kapsamlı programlarımızla sürdürülebilir kilo kaybı elde edin. Hızlı çözümler yerine sağlıklı yaşam tarzı değişikliklerine odaklanarak uzun vadeli başarı sağlıyoruz.",
    subtitle: "Kanıta dayalı yaklaşımımızla yemekle olan ilişkinizi dönüştürün ve kalıcı kilo kaybı elde edin."
  },
  {
    id: "individual-coaching",
    title: "Bireysel koçluk",
    description: "Spesifik ihtiyaçlarınız ve hedeflerinize uyarlanmış bire bir koçluk alın. Deneyimli koçlarımız, sağlık yolculuğunuz boyunca kişisel rehberlik ve destek sağlar.",
    subtitle: "Başarınız için tasarlanmış bireysel koçluk programlarımızla özel destek ve kişisel ilgi alın."
  }
];

export default function NewSection() {
  const [activeCategory, setActiveCategory] = useState("personalized-nutrition");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const currentCategory = categories.find(cat => cat.id === activeCategory);
  return (
    <section ref={ref} className="bg-[#f1efe0] pt-16 md:pt-24 pb-16 md:pb-20 px-6 md:pl-28 md:pr-24">
      <div className="max-w-none">
        <div className="space-y-10 md:space-y-16">
          {/* Main heading */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <h2 className={`${playfair.className} text-[48px] md:text-[75px] leading-[1.1] md:leading-[85px] font-bold text-black`}>
              <span className="block">
                Sağlık koçluğu
              </span>
              <span className="block mt-2 md:mt-3">
                programları ve <span className="relative inline-block italic" style={{ position: 'relative', zIndex: 10, fontStyle: 'italic' }}>
                  hizmetleri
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
            </h2>
          </motion.div>

          {/* Service buttons */}
          <motion.div 
            className="flex flex-col md:flex-row md:flex-wrap gap-3 md:gap-6"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
          >
            {categories.map((category, index) => (
              <div key={category.id} className="w-full md:w-auto">
                <motion.button
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full md:w-auto px-4 md:px-7 py-2.5 md:py-3.5 rounded-full font-bold text-lg md:text-base transition-colors cursor-pointer flex items-center justify-center ${
                    activeCategory === category.id
                      ? "bg-purple-200 text-black hover:bg-purple-300"
                      : "border-[1px] md:border-[1.5px] border-black text-black"
                  }`}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.9 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 1 + (index * 0.1),
                    ease: [0.22, 0.61, 0.36, 1]
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.2, ease: "easeOut" }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category.title}
                </motion.button>
                
                {/* Mobile content - shows directly under the button */}
                {activeCategory === category.id && (
                  <motion.div 
                    className="md:hidden mt-8 space-y-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <motion.h3 
                      className={`${playfair.className} text-5xl font-bold text-black`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      {category.title}
                    </motion.h3>
                    <motion.p 
                      className="text-black leading-8 text-lg"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.2 }}
                    >
                      {category.description}
                    </motion.p>
                    <motion.p 
                      className="text-black leading-8 text-lg"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.3 }}
                    >
                      {category.subtitle}
                    </motion.p>
                    <motion.button 
                      className="px-6 py-3 border-2 border-black text-black rounded-full font-bold text-base hover:bg-black hover:text-white transition-colors"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.4 }}
                      whileHover={{ 
                        scale: 1.05,
                        y: -2,
                        transition: { duration: 0.2, ease: "easeOut" }
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Daha fazla detay öğren
                    </motion.button>
                    <motion.div 
                      className="relative h-64 w-full overflow-hidden rounded-[20px]"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 }}
                    >
                      <Image
                        src="https://themetechmount.com/wordpress/nutrico/demo6/wp-content/uploads/sites/12/elementor/thumbs/01_2-qp3l58u8mst4mqo30hawts8frtblr8pdr7a87gjp3o.jpg"
                        alt={category.title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                      />
                    </motion.div>
                  </motion.div>
                )}
              </div>
            ))}
          </motion.div>

          {/* Dynamic content section - Desktop only */}
          <motion.div 
            className={`hidden md:grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch mt-8 md:mt-16 min-h-[350px] md:min-h-[450px] ${
              categories.findIndex(cat => cat.id === activeCategory) % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
            }`}
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 0.61, 0.36, 1] }}
          >
            {/* Content */}
            <motion.div 
              className={`flex flex-col justify-center space-y-4 md:space-y-6 ${
                categories.findIndex(cat => cat.id === activeCategory) % 2 === 1 ? 'lg:col-start-2' : ''
              }`}
              key={`content-${activeCategory}`}
              initial={{ opacity: 0, x: -40, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: 40, y: -20 }}
              transition={{ 
                duration: 0.5, 
                ease: [0.25, 0.46, 0.45, 0.94],
                type: "spring",
                stiffness: 100,
                damping: 15
              }}
            >
              <motion.h3 
                className={`${playfair.className} text-2xl md:text-5xl font-bold text-black`}
                key={`title-${activeCategory}`}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.4, 
                  delay: 0.1, 
                  ease: [0.25, 0.46, 0.45, 0.94],
                  type: "spring",
                  stiffness: 120,
                  damping: 12
                }}
              >
                {currentCategory?.title}
              </motion.h3>
              <motion.p 
                className="text-black leading-6 md:leading-7 text-sm md:text-lg"
                key={`desc-${activeCategory}`}
                initial={{ opacity: 0, y: 20, x: -10 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ 
                  duration: 0.4, 
                  delay: 0.2, 
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
              >
                {currentCategory?.description}
              </motion.p>
              <motion.p 
                className="text-black leading-6 md:leading-7 text-sm md:text-lg"
                key={`subtitle-${activeCategory}`}
                initial={{ opacity: 0, y: 20, x: -10 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ 
                  duration: 0.4, 
                  delay: 0.3, 
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
              >
                {currentCategory?.subtitle}
              </motion.p>
              <motion.button 
                className="px-6 md:px-8 py-3 md:py-4 border-2 border-black text-black rounded-full font-bold text-sm md:text-base hover:bg-black hover:text-white transition-colors self-start"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ 
                  duration: 0.4, 
                  delay: 0.4, 
                  ease: [0.25, 0.46, 0.45, 0.94],
                  type: "spring",
                  stiffness: 150,
                  damping: 10
                }}
                whileHover={{ 
                  scale: 1.05,
                  y: -2,
                  transition: { duration: 0.2, ease: "easeOut" }
                }}
                whileTap={{ scale: 0.95 }}
              >
                Daha fazla detay öğren
              </motion.button>
            </motion.div>

            {/* Image */}
            <motion.div 
              className={`relative ${
                categories.findIndex(cat => cat.id === activeCategory) % 2 === 1 ? 'lg:col-start-1' : ''
              }`}
              key={`image-${activeCategory}`}
              initial={{ opacity: 0, x: 40, y: 20, scale: 0.9, rotateY: 15 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, x: -40, y: -20, scale: 0.9, rotateY: -15 }}
              transition={{ 
                duration: 0.5, 
                ease: [0.25, 0.46, 0.45, 0.94],
                type: "spring",
                stiffness: 100,
                damping: 15
              }}
            >
              <motion.div 
                className="h-full w-full relative overflow-hidden rounded-[40px]"
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
              >
                <Image
                  src="https://themetechmount.com/wordpress/nutrico/demo6/wp-content/uploads/sites/12/elementor/thumbs/01_2-qp3l58u8mst4mqo30hawts8frtblr8pdr7a87gjp3o.jpg"
                  alt={currentCategory?.title || "Sağlık koçluğu"}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
