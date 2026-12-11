import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  service: any;
  idx: number;
  setShowModal: (show: boolean) => void;
}

/**
 * Kartu satu program pendampingan.
 *
 * Kartu pertama (indeks 0) dibuat menonjol: melebar penuh di desktop dan
 * memakai latar hijau sangat muda.
 */
export const ServiceCard: React.FC<ServiceCardProps> = ({ service, idx, setShowModal }) => {
  const isFeature = idx === 0;
  // Nomor urut dua digit, mis. "01".
  const number = String(idx + 1).padStart(2, "0");

  // Program inti tidak menampilkan tombol konsultasi (sudah ada CTA di bawah),
  // mengikuti perilaku sebelumnya.
  const showConsult =
    service.title !== "Sertifikasi Halal" &&
    service.title !== "Legalitas Bisnis" &&
    service.title !== "Halal Branding";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: Math.min(idx * 0.08, 0.3), duration: 0.4 }}
      className={`khb-svc-card${isFeature ? " is-feature" : ""}`}
    >
      <div className="khb-svc-top">
        <div className={`khb-svc-ico ${service.color}`}>
          {React.cloneElement(service.icon as React.ReactElement<{ size?: number }>, {
            size: isFeature ? 28 : 24,
          })}
        </div>
        <span className="khb-svc-num" aria-hidden="true">
          {number}
        </span>
      </div>

      <div className="khb-svc-body">
        <h3>{service.title}</h3>
        <p>{service.desc}</p>

        {service.features && service.features.length > 0 && (
          <ul className="khb-svc-feats">
            {service.features.map((f: string) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        )}

        {showConsult && (
          <button type="button" onClick={() => setShowModal(true)} className="khb-svc-cta">
            Konsultasi {service.title}
            <ArrowRight size={15} />
          </button>
        )}
      </div>
    </motion.div>
  );
};
