import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import "../styles/design-system.css";

/** Ajakan bertindak penutup beranda: kartu gelap dengan dua tombol. */
export default function CTA() {
  return (
    <section className="k-section k-cta-section">
      <div className="k-wrap">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="k-card--dark k-cta"
        >
          <span className="k-eyebrow k-eyebrow--light">
            <i aria-hidden="true" /> Gabung Sekarang
          </span>
          <h2 className="k-cta-title">Siap Kembangkan Bisnis Halal Anda?</h2>
          <p className="k-cta-sub">
            Bergabunglah bersama ribuan pengusaha lainnya di Bandung dalam ekosistem ekonomi halal
            yang suportif dan profesional.
          </p>
          <div className="k-cta-actions">
            <Link to="/layanan" className="k-btn k-btn--primary">
              Lihat Detail Layanan
              <ArrowRight />
            </Link>
            <Link to="/kontak" className="k-btn k-btn--glass">
              <MessageCircle />
              Hubungi Komunitas
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
