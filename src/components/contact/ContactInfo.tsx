import React from "react";
import { motion } from "motion/react";
import { Clock, MessageCircle, ArrowUpRight } from "lucide-react";
import "../../styles/sections.css";

interface ContactInfoProps {
  contactInfo: any[];
  workingHours: string[];
  setSelectedChannel: (channel: "wa" | "email") => void;
  setActiveModal: (modal: "selection" | "form-result" | null) => void;
}

/**
 * Kartu informasi kontak di sisi kanan halaman Kontak.
 *
 * Tiap kartu memakai gaya yang sama: ikon berwarna, judul, daftar detail, dan
 * satu tautan aksi. Kartu jam operasional dibuat versi gelap agar menonjol.
 */
export const ContactInfo: React.FC<ContactInfoProps> = ({
  contactInfo,
  workingHours,
  setSelectedChannel,
  setActiveModal,
}) => {
  const hours = [
    { day: workingHours[0], time: workingHours[1], open: true },
    { day: "Sabtu", time: "09:00 - 14:00", open: true },
    { day: "Minggu", time: "Tutup", open: false },
  ];

  return (
    <div className="khb-info-list">
      {contactInfo.map((info, idx) => (
        <motion.div
          key={info.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ delay: Math.min(idx * 0.08, 0.3), duration: 0.4 }}
          className="khb-info-card"
        >
          <div className="khb-info-head">
            <span className="khb-info-ico">{info.icon}</span>
            <h3>{info.title}</h3>
          </div>

          <div className="khb-info-details">
            {info.details.map((detail: string, i: number) => (
              <p key={i}>{detail}</p>
            ))}
          </div>

          {info.onClick ? (
            <button type="button" onClick={info.onClick} className="khb-info-link">
              {info.action}
              <ArrowUpRight size={15} />
            </button>
          ) : (
            <a
              href={info.link}
              target="_blank"
              rel="noopener noreferrer"
              className="khb-info-link"
            >
              {info.action}
              <ArrowUpRight size={15} />
            </a>
          )}
        </motion.div>
      ))}

      {/* Jam operasional: kartu gelap. */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="khb-hours"
      >
        <div className="khb-hours-head">
          <Clock size={19} />
          <h3>Jam Operasional</h3>
        </div>

        <div className="khb-hours-list">
          {hours.map((row) => (
            <div key={row.day} className="khb-hours-row">
              <span>{row.day}</span>
              <strong className={row.open ? "" : "is-closed"}>{row.time}</strong>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setSelectedChannel("wa");
            setActiveModal("selection");
          }}
          className="khb-hours-cta"
        >
          <MessageCircle size={17} />
          Chat WhatsApp
        </button>
      </motion.div>
    </div>
  );
};
