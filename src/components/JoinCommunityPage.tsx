import { motion } from "motion/react";
import { Users, ArrowRight, ShieldCheck, Zap, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../styles/design-system.css";

/**
 * Halaman ajakan bergabung.
 *
 * Panel gelap di kiri berisi nilai komunitas, kartu ringkasan di kanan.
 */
export default function JoinCommunityPage() {
  const navigate = useNavigate();

  const benefits = [
    { icon: <ShieldCheck size={20} />, title: "Akses Pelatihan Eksklusif", desc: "Workshop rutin bersama para ahli industri halal." },
    { icon: <Zap size={20} />, title: "Networking Bisnis", desc: "Terhubung dengan ribuan pengusaha lokal di Bandung." },
    { icon: <Heart size={20} />, title: "Dukungan Penuh", desc: "Bantuan konsultasi untuk sertifikasi dan legalitas halal." },
  ];

  return (
    <div className="k-page">
      <section className="k-section">
        <div className="k-wrap">
          <div className="k-join-grid">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="k-eyebrow">
                <Users size={13} /> 2.000+ anggota
              </span>
              <h1 className="k-h1">
                Tumbuh bersama komunitas <span className="k-accent">halal Bandung.</span>
              </h1>
              <p className="k-lead k-join-lead">
                Dapatkan akses pelatihan, jaringan bisnis, dan sumber daya premium untuk meningkatkan
                skala bisnis Anda.
              </p>

              <div className="k-join-list">
                {benefits.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.07, duration: 0.35 }}
                    className="k-join-item"
                  >
                    <span className="k-ico">{item.icon}</span>
                    <div>
                      <h3 className="k-h3">{item.title}</h3>
                      <p className="k-body">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Kartu ajakan */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="k-card--dark k-join-card"
            >
              <span className="k-eyebrow k-eyebrow--light">
                <i aria-hidden="true" /> Gratis
              </span>
              <h2 className="k-join-card-title">Siap bergabung?</h2>
              <p className="k-join-card-sub">
                Isi data singkat, lalu Anda langsung terhubung dengan admin dan anggota KHB.
              </p>

              <ul className="k-join-perks">
                {["Pendampingan sertifikasi halal", "Akses template & dokumen", "Undangan agenda komunitas"].map((perk) => (
                  <li key={perk}>{perk}</li>
                ))}
              </ul>

              <button type="button" onClick={() => navigate("/kontak")} className="k-btn k-btn--primary k-btn--block">
                Gabung Sekarang
                <ArrowRight />
              </button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
