import React from "react";
import { motion, AnimatePresence } from "motion/react";

interface ContactHeroProps {
  cmsData: any;
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
  setSelectedChannel: (channel: "wa" | "email") => void;
  setActiveModal: (modal: "selection" | "form-result" | null) => void;
}

/**
 * Kepala halaman Kontak.
 *
 * Berupa pita latar selebar layar (bukan kartu): tanpa sudut membulat, tanpa
 * bayangan, dan tanpa batas lebar. Tingginya dijaga sedang agar tidak
 * menyisakan ruang kosong berlebihan.
 */
export const ContactHero: React.FC<ContactHeroProps> = ({
  cmsData,
  currentIndex,
  setCurrentIndex,
  setSelectedChannel,
  setActiveModal,
}) => {
  return (
    <section className="khb-contact-hero relative w-full overflow-hidden bg-dark">
      <AnimatePresence mode="wait">
        {cmsData?.slider && cmsData.slider.length > 0 ? (
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <img
              src={cmsData.slider[currentIndex].image}
              alt="Header"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-dark/80 via-transparent to-transparent" />
          </motion.div>
        ) : (
          <div className="absolute inset-0 bg-slate-900">
            <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
          </div>
        )}
      </AnimatePresence>

      {/* Sorot merek agar latar tidak terasa datar. */}
      <div className="khb-contact-hero-glow" aria-hidden="true" />

      <div className="container-custom relative h-full flex flex-col justify-center z-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="khb-contact-hero-copy"
        >
          <p className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs mb-4">
            Contact Us
          </p>

          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-[1.12] tracking-tight">
            {cmsData?.hero?.headline || "Mari Berdiskusi."}
          </h1>

          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            {cmsData?.hero?.sub_headline ||
              "Punya pertanyaan tentang sertifikasi halal atau ingin bergabung dengan komunitas? Kami siap membantu pertumbuhan bisnis Anda."}
          </p>
        </motion.div>
      </div>

      {cmsData?.slider && cmsData.slider.length > 1 && (
        <div className="absolute bottom-6 right-6 flex gap-3 z-20">
          {cmsData.slider.map((_: any, idx: number) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                currentIndex === idx ? "w-10 bg-primary" : "w-4 bg-white/30"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
};
