import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import "../styles/sections.css";

/**
 * Ajakan bertindak penutup beranda.
 *
 * Kartu gelap dengan kisi halus dan dua sorot merek; tombol utama bergradien.
 */
export default function CTA() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="khb-cta"
        >
          <span className="khb-cta-eyebrow">
            <i aria-hidden="true" /> Gabung Sekarang
          </span>

          <h2>Siap Kembangkan Bisnis Halal Anda?</h2>
          <p>
            Bergabunglah bersama ribuan pengusaha lainnya di Bandung dalam ekosistem ekonomi halal
            yang suportif dan profesional.
          </p>

          <div className="khb-cta-actions">
            <Link to="/layanan" className="khb-cta-primary">
              Lihat Detail Layanan
              <ArrowRight size={17} />
            </Link>
            <Link to="/kontak" className="khb-cta-ghost">
              <MessageCircle size={17} />
              Hubungi Komunitas
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
